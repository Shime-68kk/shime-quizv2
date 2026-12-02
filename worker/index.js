// Máy chủ của Shime (Cloudflare Worker). Trang tĩnh nằm ở public/, worker chỉ lo /api và lịch nhắc.
//   GET  /api/config              → khoá công khai VAPID
//   GET  /api/state/{mã}          → tiến độ đã lưu
//   PUT  /api/state/{mã}          → lưu tiến độ (máy tự gộp trước khi gửi)
//   POST /api/push/{mã}           → lưu địa chỉ nhận thông báo của một máy
//   DELETE /api/push/{mã}         → gỡ địa chỉ nhận
//   POST /api/push/{mã}/test      → gửi thử một thông báo
// Nhắc ôn theo FSRS: mỗi 5 phút (cron) worker xem câu nào của ai vừa đến hạn ôn lại thì báo ngay,
// không theo giờ cố định. Lúc lưu tiến độ, worker ghi kèm vào metadata của khoá u:{mã} thời điểm câu
// sớm nhất đến hạn, nên mỗi lần cron chỉ cần một lệnh list là biết ai cần nhắc.
// Không làm phiền: không báo 22:00–6:30 (giờ của máy học sinh), không báo khi đang mở app,
// một đợt câu đến hạn chỉ báo một lần, bỏ qua thì 3 tiếng sau nhắc lại, tối đa 6 lần một ngày.
// KV: u:{mã} = tiến độ (+metadata), p:{mã} = danh sách máy nhận, m:{mã} = lần nhắc gần nhất.
// Khoá bí mật VAPID là secret VAPID_JWK (xem README.md).
import { TOPIC_OF } from './topics.js';

const ID = /^[a-z0-9]{6,16}$/;
const MAX_STATE = 400 * 1024;
const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const concat = (...parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let i = 0;
  for (const p of parts) { out.set(p, i); i += p.length; }
  return out;
};
async function hmac(key, data) {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, data));
}
// Chữ ký VAPID (JWT ES256) cho dịch vụ đẩy của máy nhận (Apple, Google, Mozilla).
async function vapidHeader(endpoint, env) {
  const key = await crypto.subtle.importKey('jwk', JSON.parse(env.VAPID_JWK), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const head = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const body = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: env.SUBJECT })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(head + '.' + body));
  return 'vapid t=' + head + '.' + body + '.' + b64u(sig) + ', k=' + env.VAPID_PUBLIC;
}
// Mã hoá nội dung theo RFC 8291 (aes128gcm).
async function encrypt(sub, text) {
  const uaPublic = unb64u(sub.keys.p256dh);
  const auth = unb64u(sub.keys.auth);
  const pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPublic = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPublic, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, pair.privateKey, 256));
  const ikm = await hmac(await hmac(auth, shared), concat(enc.encode('WebPush: info\0'), uaPublic, asPublic, [1]));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, enc.encode('Content-Encoding: aes128gcm\0\x01'))).slice(0, 16);
  const nonce = (await hmac(prk, enc.encode('Content-Encoding: nonce\0\x01'))).slice(0, 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, concat(enc.encode(text), [2])));
  return concat(salt, [0, 0, 16, 0], [asPublic.length], asPublic, body);
}
const hash = (s) => { let h = 0x811c9dc5; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); };

// Gửi tới mọi máy của một người; địa chỉ đã hết hạn thì xoá.
async function sendAll(env, id, msg) {
  const subs = JSON.parse((await env.DB.get('p:' + id)) || '{}');
  let sent = 0, changed = false;
  for (const [k, sub] of Object.entries(subs)) {
    try {
      const res = await fetch(sub.endpoint, {
        method: 'POST',
        headers: {
          Authorization: await vapidHeader(sub.endpoint, env),
          'Content-Encoding': 'aes128gcm',
          'Content-Type': 'application/octet-stream',
          TTL: String(6 * 3600),
          Urgency: 'normal',
        },
        body: await encrypt(sub, JSON.stringify(msg)),
      });
      if (res.ok) sent++;
      if (res.status === 404 || res.status === 410) { delete subs[k]; changed = true; }
    } catch (e) { /* máy này lỗi thì thử máy khác */ }
  }
  if (changed) {
    if (Object.keys(subs).length) await env.DB.put('p:' + id, JSON.stringify(subs));
    else await env.DB.delete('p:' + id);
  }
  return sent;
}

const QUIET_FROM = 22 * 60, QUIET_TO = 6 * 60 + 30; // phút trong ngày
const REPEAT = 3 * 3600000, MAX_PER_DAY = 6, ACTIVE = 4 * 60000;

// Câu sớm nhất đến hạn (chỉ các môn đang học) để ghi vào metadata.
function earliestDue(state) {
  const subs = state.settings && Array.isArray(state.settings.subjects) ? state.settings.subjects : null;
  let d = 0;
  for (const [id, c] of Object.entries(state.cards || {})) {
    if (!c || !c.reps || !c.due || !TOPIC_OF[id] || (subs && !subs.includes(id.split(':')[0]))) continue;
    if (!d || c.due < d) d = c.due;
  }
  return d;
}

// Soạn lời nhắc từ các câu đến hạn (gộp cả những câu sắp đến hạn trong 15 phút tới).
function compose(state, now) {
  // Chỉ tính các môn em đang học (bỏ môn ra thì thôi nhắc).
  const subs = state.settings && Array.isArray(state.settings.subjects) ? state.settings.subjects : null;
  const due = Object.entries(state.cards || {})
    .filter(([id, c]) => c && c.reps && c.due <= now + 15 * 60000 && TOPIC_OF[id] && (!subs || subs.includes(id.split(':')[0])))
    .map(([id]) => id);
  if (!due.length) return null;
  const topics = [...new Set(due.map((id) => TOPIC_OF[id]))];
  const name = state.name || 'Vy';
  const mins = Math.max(2, Math.round(due.length * 0.4));
  return {
    title: name + ' ơi, đến lúc ôn lại rồi',
    body: due.length + ' câu đang chờ: ' + topics.slice(0, 2).join(', ') + (topics.length > 2 ? '…' : '') + '. Chỉ mất khoảng ' + mins + ' phút thôi.',
    url: '/#/mon/' + due[0].split(':')[0] + '/hoc/on-tap',
    tag: 'shime-nhac',
  };
}

async function remindAll(env) {
  const now = Date.now();
  let cursor;
  do {
    const page = await env.DB.list({ prefix: 'u:', cursor });
    for (const { name: key, metadata: m } of page.keys) {
      if (!m || !m.on || !m.d || m.d > now) continue; // chưa bật nhắc hoặc chưa có câu đến hạn
      if (now - (m.a || 0) < ACTIVE) continue; // đang học trong app
      const id = key.slice(2);
      try {
        const local = new Date(now + (Number.isFinite(m.tz) ? m.tz : 420) * 60000);
        const mins = local.getUTCHours() * 60 + local.getUTCMinutes();
        if (mins >= QUIET_FROM || mins < QUIET_TO) continue; // giờ ngủ
        const day = local.toISOString().slice(0, 10);
        const last = JSON.parse((await env.DB.get('m:' + id)) || '{}');
        const count = last.day === day ? last.n || 0 : 0;
        if (count >= MAX_PER_DAY) continue;
        if (last.d === m.d && now - (last.at || 0) < REPEAT) continue; // đợt này báo rồi
        const state = JSON.parse((await env.DB.get('u:' + id)) || 'null');
        const msg = state && compose(state, now);
        if (!msg) continue;
        await env.DB.put('m:' + id, JSON.stringify({ d: m.d, at: now, day, n: count + 1 }), { expirationTtl: 3 * 86400 });
        await sendAll(env, id, msg);
      } catch (e) { /* người này lỗi thì làm người khác */ }
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
}

const json = (data, status) => new Response(JSON.stringify(data), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

async function api(req, env, url) {
  const parts = url.pathname.split('/').filter(Boolean); // ['api', ...]
  const [, what, id, extra] = parts;
  if (what === 'config' && req.method === 'GET') return json({ vapid: env.VAPID_PUBLIC });
  if (!id || !ID.test(id)) return json({ error: 'mã không hợp lệ' }, 400);

  if (what === 'state') {
    if (req.method === 'GET') {
      const v = await env.DB.get('u:' + id);
      return v ? new Response(v, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }) : json({ error: 'không có' }, 404);
    }
    if (req.method === 'PUT') {
      const text = await req.text();
      if (text.length > MAX_STATE) return json({ error: 'quá lớn' }, 413);
      let data;
      try { data = JSON.parse(text); } catch (e) { return json({ error: 'sai định dạng' }, 400); }
      if (!data || typeof data !== 'object' || typeof data.cards !== 'object') return json({ error: 'sai định dạng' }, 400);
      data.savedAt = Date.now();
      const metadata = { d: earliestDue(data), on: data.settings && data.settings.remindOn ? 1 : 0, a: data.savedAt, tz: Number.isFinite(data.tz) ? data.tz : 420 };
      await env.DB.put('u:' + id, JSON.stringify(data), { metadata });
      return json({ ok: true, savedAt: data.savedAt });
    }
  }

  if (what === 'push') {
    if (extra === 'test' && req.method === 'POST') {
      const state = JSON.parse((await env.DB.get('u:' + id)) || '{}');
      const sent = await sendAll(env, id, { title: 'Shime đây!', body: 'Thông báo đã bật. Câu nào sắp quên, Shime sẽ báo ' + (state.name || 'em') + ' đúng lúc cần ôn lại.', url: '/', tag: 'shime-thu' });
      return json({ sent }, sent ? 200 : 404);
    }
    let body;
    try { body = await req.json(); } catch (e) { return json({ error: 'sai định dạng' }, 400); }
    const subs = JSON.parse((await env.DB.get('p:' + id)) || '{}');
    if (req.method === 'POST') {
      const s = body && body.sub;
      if (!s || typeof s.endpoint !== 'string' || !/^https:\/\//.test(s.endpoint) || !s.keys || !s.keys.p256dh || !s.keys.auth) return json({ error: 'sai định dạng' }, 400);
      subs[hash(s.endpoint)] = { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth }, at: Date.now() };
      const keep = Object.entries(subs).sort((a, b) => b[1].at - a[1].at).slice(0, 6); // tối đa 6 máy
      await env.DB.put('p:' + id, JSON.stringify(Object.fromEntries(keep)));
      return json({ ok: true });
    }
    if (req.method === 'DELETE') {
      if (body && body.endpoint) delete subs[hash(body.endpoint)];
      if (Object.keys(subs).length) await env.DB.put('p:' + id, JSON.stringify(subs));
      else await env.DB.delete('p:' + id);
      return json({ ok: true });
    }
  }
  return json({ error: 'không có gì ở đây' }, 404);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      try { return await api(req, env, url); } catch (e) { return json({ error: e.message }, 500); }
    }
    return env.ASSETS.fetch(req);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(remindAll(env));
  },
};
