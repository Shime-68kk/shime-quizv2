// Máy chủ của Shime (Cloudflare Worker). Trang tĩnh nằm ở public/, worker chỉ lo /api và lịch nhắc.
//   GET  /api/config              → khoá công khai VAPID
//   POST /api/login               → { name, pin, create? } → { id, state } | 401 sai mã | 404 chưa có tên | 423 tạm khoá
//   GET  /api/state/{mã}          → tiến độ đã lưu
//   PUT  /api/state/{mã}          → lưu tiến độ (máy tự gộp trước khi gửi)
//   POST /api/push/{mã}           → lưu địa chỉ nhận thông báo của một máy
//   DELETE /api/push/{mã}         → gỡ địa chỉ nhận
//   POST /api/push/{mã}/test      → gửi thử một thông báo
// Nhắc ôn "thời điểm vàng" theo FSRS: mỗi 5 phút (cron) worker xem câu chưa chắc nào của ai đã đến hạn.
// Lúc lưu tiến độ, worker ghi vào metadata của khoá u:{mã} hạn sớm nhất của các câu CHƯA CHẮC
// (câu đã chắc không tự gửi thông báo), nên mỗi lần cron chỉ cần một lệnh list.
// Không dồn nén: học xong được nghỉ ít nhất 2 tiếng; gom đủ 3 câu mới nhắc (hoặc 1–2 câu đã quá hạn 6 tiếng);
// hai lần nhắc cách nhau ít nhất 3 tiếng, tối đa 3 lần một ngày; chỉ báo trong khung giờ vàng (WINDOWS):
// T2–T7 tối 19:30–21:30 (tối bận học thêm thì 17:30–18:30); Chủ nhật 8:30–11:00, 15:00–17:30, 19:30–21:30.
// Giờ ngủ 22:00–7:00 không báo.
// KV: u:{mã} = tiến độ (+metadata), p:{mã} = danh sách máy nhận, m:{mã} = lần nhắc gần nhất,
//     n:{tên đã chuẩn hoá} = mã tài khoản của tên đó (mỗi tên một tài khoản), f:{tên} = số lần nhập sai mã.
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

// Khung giờ được nhắc (phút trong ngày, giờ địa phương), giống WINDOWS trong public/app.js.
// T2–T7 đi học (cấp 2 học cả thứ Bảy): chỉ nhắc nhẹ buổi tối, xong 21:30 để thư giãn trước khi ngủ.
// busy = các thứ (0 = CN … 6 = T7) tối bận học thêm: hôm đó nhắc sớm, 17:30–18:30.
const HM = (h, m) => h * 60 + (m || 0);
const WINDOWS = {
  school: [[HM(19, 30), HM(21, 30)]],
  busy: [[HM(17, 30), HM(18, 30)]],
  sunday: [[HM(8, 30), HM(11)], [HM(15), HM(17, 30)], [HM(19, 30), HM(21, 30)]],
};
// local: Date đã cộng múi giờ (đọc bằng getUTC*).
const inWindow = (local, busy) => {
  const dow = local.getUTCDay(), mins = local.getUTCHours() * 60 + local.getUTCMinutes();
  const w = dow === 0 ? WINDOWS.sunday : Array.isArray(busy) && busy.includes(dow) ? WINDOWS.busy : WINDOWS.school;
  return w.some(([a, b]) => mins >= a && mins < b);
};
const GAP = 3 * 3600000, MAX_PER_DAY = 3, REST = 2 * 3600000, AHEAD = 3600000, BATCH = 3, OVERDUE = 6 * 3600000;
// Câu đã chắc (giống FSRS.mastered trong public/fsrs.js): nhớ bền ≥ 7 ngày, lần gần nhất đúng không gợi ý.
const mastered = (c) => !!(c && c.reps && c.s >= 7 && c.g >= 3);
const inSubjects = (state, id) => {
  const subs = state.settings && Array.isArray(state.settings.subjects) ? state.settings.subjects : null;
  return !!TOPIC_OF[id] && (!subs || subs.includes(id.split(':')[0]));
};
// Các câu chưa chắc đã (hoặc sắp, trong 1 tiếng) đến hạn.
const weakDue = (state, now) => Object.entries(state.cards || {})
  .filter(([id, c]) => c && c.reps && c.due && c.due <= now + AHEAD && !mastered(c) && inSubjects(state, id))
  .map(([id, c]) => ({ id, due: c.due }));

// Hạn sớm nhất của các câu chưa chắc (chỉ các môn đang học) để ghi vào metadata.
function earliestDue(state) {
  let d = 0;
  for (const [id, c] of Object.entries(state.cards || {})) {
    if (!c || !c.reps || !c.due || mastered(c) || !inSubjects(state, id)) continue;
    if (!d || c.due < d) d = c.due;
  }
  return d;
}

// Soạn lời nhắc từ các câu chưa chắc đã đến hạn.
function compose(state, due) {
  const topics = [...new Set(due.map((x) => TOPIC_OF[x.id]))];
  const name = state.name || 'em';
  const mins = Math.max(2, Math.round(due.length * 0.4));
  return {
    title: 'Đến thời điểm vàng rồi, ' + name + ' ơi',
    body: due.length + ' câu em sắp quên: ' + topics.slice(0, 2).join(', ') + (topics.length > 2 ? '…' : '') + '. Ôn khoảng ' + mins + ' phút là nhớ lâu.',
    url: '/#/mon/' + due[0].id.split(':')[0] + '/hoc/on-tap',
    tag: 'shime-nhac',
  };
}

async function remindAll(env) {
  const now = Date.now();
  let cursor;
  do {
    const page = await env.DB.list({ prefix: 'u:', cursor });
    for (const { name: key, metadata: m } of page.keys) {
      if (!m || !m.on || !m.d || m.d > now + AHEAD) continue; // chưa bật nhắc hoặc chưa có câu chưa chắc đến hạn
      if (now - (m.a || 0) < REST) continue; // vừa học xong: cho não nghỉ ít nhất 2 tiếng
      const id = key.slice(2);
      try {
        const local = new Date(now + (Number.isFinite(m.tz) ? m.tz : 420) * 60000);
        if (!inWindow(local, m.b)) continue; // ngoài khung giờ vàng: đang ngủ, đang ở trường, đang nghỉ
        const day = local.toISOString().slice(0, 10);
        const last = JSON.parse((await env.DB.get('m:' + id)) || '{}');
        const count = last.day === day ? last.n || 0 : 0;
        if (count >= MAX_PER_DAY) continue;
        if (now - (last.at || 0) < GAP) continue; // hai lần nhắc cách nhau ít nhất 3 tiếng
        const state = JSON.parse((await env.DB.get('u:' + id)) || 'null');
        if (!state) continue;
        const due = weakDue(state, now).sort((a, b) => a.due - b.due);
        // Gom đủ vài câu mới nhắc; ít câu thì chỉ nhắc khi đã quá hạn lâu.
        if (!due.length || (due.length < BATCH && now - due[0].due < OVERDUE)) continue;
        const msg = compose(state, due);
        await env.DB.put('m:' + id, JSON.stringify({ d: m.d, at: now, day, n: count + 1 }), { expirationTtl: 3 * 86400 });
        await sendAll(env, id, msg);
      } catch (e) { /* người này lỗi thì làm người khác */ }
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
}

// ---------- đăng nhập: mỗi tên một tài khoản ----------
// Tên chuẩn hoá: bỏ dấu, chữ thường, gộp khoảng trắng (giống fold() trong public/app.js), nên "Vy", "vy", "Vỹ" là một.
const fold = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim().replace(/\s+/g, ' ');
// Mã tài khoản = băm (tên, mã bí mật), giống makeId() trong public/app.js.
async function makeId(key, pin) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode('shime|' + key + '|' + pin)));
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from(h.slice(0, 12), (x) => a[x % 36]).join('');
}
const MAX_FAIL = 8, LOCK = 15 * 60;
async function login(req, env) {
  let b;
  try { b = await req.json(); } catch (e) { return json({ error: 'sai định dạng' }, 400); }
  const key = fold(b && b.name || '');
  const pin = String(b && b.pin || '');
  if (!key || key.length > 40 || !/^[0-9]{4}$/.test(pin)) return json({ error: 'sai định dạng' }, 400);
  const fails = Number(await env.DB.get('f:' + key)) || 0;
  if (fails >= MAX_FAIL) return json({ error: 'locked' }, 423);
  const id = await makeId(key, pin);
  const owner = await env.DB.get('n:' + key);
  const read = async () => JSON.parse((await env.DB.get('u:' + id)) || 'null');
  if (owner) {
    if (owner !== id) {
      await env.DB.put('f:' + key, String(fails + 1), { expirationTtl: LOCK });
      return json({ error: 'wrong-pin', left: MAX_FAIL - fails - 1 }, 401);
    }
    if (fails) await env.DB.delete('f:' + key);
    return json({ id, state: await read() });
  }
  // Tài khoản tạo trước khi có danh sách tên: ai đăng nhập đúng đầu tiên thì nhận tên đó.
  const old = await read();
  if (old) { await env.DB.put('n:' + key, id); return json({ id, state: old }); }
  // Tên chưa có trong danh sách nhưng có thể là tài khoản cũ đăng nhập bằng mã khác: dò lại
  // các tài khoản cũ theo tên đã lưu, để không ai "chiếm" mất tên của người khác.
  const taken = await findOldOwner(env, key);
  if (taken) {
    await env.DB.put('n:' + key, taken);
    await env.DB.put('f:' + key, String(fails + 1), { expirationTtl: LOCK });
    return json({ error: 'wrong-pin', left: MAX_FAIL - fails - 1 }, 401);
  }
  if (!b.create) return json({ error: 'not-found' }, 404);
  await env.DB.put('n:' + key, id);
  return json({ id, state: null, created: true });
}

async function findOldOwner(env, key) {
  let cursor;
  do {
    const page = await env.DB.list({ prefix: 'u:', cursor });
    for (const k of page.keys) {
      const st = JSON.parse((await env.DB.get(k.name)) || 'null');
      if (st && st.name && fold(st.name) === key) return k.name.slice(2);
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return null;
}

const json = (data, status) => new Response(JSON.stringify(data), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

async function api(req, env, url) {
  const parts = url.pathname.split('/').filter(Boolean); // ['api', ...]
  const [, what, id, extra] = parts;
  if (what === 'config' && req.method === 'GET') return json({ vapid: env.VAPID_PUBLIC });
  if (what === 'login' && req.method === 'POST') return login(req, env);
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
      const busy = data.settings && Array.isArray(data.settings.busy) ? data.settings.busy.filter((x) => Number.isInteger(x) && x >= 0 && x <= 6).slice(0, 7) : [];
      const metadata = { d: earliestDue(data), on: data.settings && data.settings.remindOn ? 1 : 0, a: data.savedAt, tz: Number.isFinite(data.tz) ? data.tz : 420, b: busy };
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
