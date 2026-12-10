// Máy chủ của Shime (Cloudflare Worker). Trang tĩnh nằm ở public/, worker chỉ lo /api và lịch nhắc.
//   GET  /api/config              → khoá công khai VAPID
//   POST /api/login               → { name, pin, create? } → { id, state } | 401 sai mã | 404 chưa có tên | 423 tạm khoá
//   GET  /api/state/{mã}          → tiến độ đã lưu
//   PUT  /api/state/{mã}          → lưu tiến độ (máy tự gộp trước khi gửi)
//   POST /api/push/{mã}           → lưu địa chỉ nhận thông báo của một máy
//   DELETE /api/push/{mã}         → gỡ địa chỉ nhận
//   POST /api/push/{mã}/test      → gửi thử một thông báo
//   GET  /api/push/{mã}           → các máy đang nhận và kết quả lần gửi gần nhất của từng máy
//   POST /api/admin/{mã thầy}     → quản lý học sinh (chỉ tài khoản có cờ teacher trong danh sách)
//   /api/bridge…, /api/img/…, /api/deck/… → "Bài trên lớp" và cầu nối MathBoard, xem worker/lop.js
// Danh sách học sinh (khoá "roster"): { tên đã chuẩn hoá: { name, subjects: [mã môn], teacher? } }.
// Chỉ tên có trong danh sách mới tạo được tài khoản mới (học sinh tự đặt mã bí mật lần đầu);
// mỗi bạn chỉ thấy các môn thầy giao. Tài khoản tạo trước khi có danh sách vẫn dùng được, thấy mọi môn.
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
import { json, fold, getRoster, lopApi, bridgeAdmin, knownCard, topicName, LOP, getIndex, deckId } from './lop.js';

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

// Khoá bí mật (secret VAPID_JWK) phải khớp khoá công khai VAPID_PUBLIC, nếu không Apple/Google từ chối mọi thông báo.
let keyCheck = null;
function keyOk(env) {
  if (keyCheck !== null) return keyCheck;
  try {
    const j = JSON.parse(env.VAPID_JWK), pub = unb64u(env.VAPID_PUBLIC);
    keyCheck = !!j.d && pub.length === 65 && b64u(pub.slice(1, 33)) === j.x && b64u(pub.slice(33, 65)) === j.y;
  } catch (e) { keyCheck = false; }
  return keyCheck;
}

// Gửi tới mọi máy của một người; địa chỉ đã hết hạn thì xoá. Ghi lại kết quả lần gửi của từng máy để xem lỗi.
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
      if (res.status === 404 || res.status === 410) { delete subs[k]; changed = true; continue; }
      sub.last = { at: Date.now(), status: res.status, why: res.ok ? '' : (await res.text()).slice(0, 160) };
      changed = true;
      if (!res.ok) console.log('push lỗi', id, res.status, sub.last.why);
    } catch (e) { sub.last = { at: Date.now(), status: 0, why: String(e && e.message || e).slice(0, 160) }; changed = true; }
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
  return knownCard(id) && (!subs || subs.includes(id.split(':')[0]));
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
  const topics = [...new Set(due.map((x) => topicName(x.id)))];
  const name = state.name || 'em';
  const mins = Math.max(2, Math.round(due.length * 0.4));
  return {
    title: 'Đến thời điểm vàng rồi, ' + name + ' ơi',
    body: due.length + ' câu em sắp quên: ' + topics.slice(0, 2).join(', ') + (topics.length > 2 ? '…' : '') + '. Ôn khoảng ' + mins + ' phút là nhớ lâu.',
    url: '/#/mon/' + due[0].id.split(':')[0] + '/hoc/on-tap',
    tag: 'shime-nhac',
  };
}

// Xét một người lúc `now`: có nên nhắc không, nếu không thì vì sao. Cron và trang thầy dùng chung,
// nên thầy thấy đúng lý do máy chủ chưa nhắc (không tốn lượt ghi KV).
const WHY = {
  off: 'em chưa bật Nhắc ôn', nodue: 'chưa có câu nào đến hạn', rest: 'em vừa học, cho nghỉ 2 tiếng',
  nodev: 'máy chủ chưa có máy nào nhận', window: 'ngoài giờ nhắc', max: 'hôm nay đã nhắc đủ 3 lần',
  gap: 'vừa nhắc, chờ đủ 3 tiếng', fail: 'lần gửi trước lỗi, chờ 30 phút thử lại', few: 'mới có 1–2 câu, chờ gom thêm',
};
async function remindCheck(env, id, m, now, state) {
  if (!m || !m.on) return { why: 'off' };
  if (!m.d || m.d > now + AHEAD) return { why: 'nodue' };
  if (now - (m.a || 0) < REST) return { why: 'rest' };
  if (!(await env.DB.get('p:' + id))) return { why: 'nodev' };
  const local = new Date(now + (Number.isFinite(m.tz) ? m.tz : 420) * 60000);
  if (!inWindow(local, m.b)) return { why: 'window' };
  const day = local.toISOString().slice(0, 10);
  const last = JSON.parse((await env.DB.get('m:' + id)) || '{}');
  const count = last.day === day ? last.n || 0 : 0;
  if (count >= MAX_PER_DAY) return { why: 'max', last };
  if (now - (last.at || 0) < GAP) return { why: 'gap', last };
  if (now - (last.fail || 0) < 30 * 60000) return { why: 'fail', last };
  state = state || JSON.parse((await env.DB.get('u:' + id)) || 'null');
  if (!state) return { why: 'nodue' };
  const due = weakDue(state, now).sort((a, b) => a.due - b.due);
  if (!due.length) return { why: 'nodue', last };
  // Gom đủ vài câu mới nhắc; ít câu thì chỉ nhắc khi đã quá hạn lâu.
  if (due.length < BATCH && now - due[0].due < OVERDUE) return { why: 'few', last };
  return { ok: true, state, due, day, count, last };
}

async function remindAll(env) {
  const now = Date.now(), tally = {};
  let cursor;
  do {
    const page = await env.DB.list({ prefix: 'u:', cursor });
    for (const { name: key, metadata: m } of page.keys) {
      const id = key.slice(2);
      try {
        const c = await remindCheck(env, id, m, now);
        if (!c.ok) { tally[c.why] = (tally[c.why] || 0) + 1; continue; }
        const sent = await sendAll(env, id, compose(c.state, c.due));
        // Chỉ tính "đã nhắc" khi tới được ít nhất một máy; lỗi thì 30 phút sau thử lại.
        const mark = sent ? { d: m.d, at: now, day: c.day, n: c.count + 1 } : Object.assign({}, c.last, { fail: now });
        await env.DB.put('m:' + id, JSON.stringify(mark), { expirationTtl: 3 * 86400 });
        tally[sent ? 'sent' : 'failed'] = (tally[sent ? 'sent' : 'failed'] || 0) + 1;
        if (!sent) console.log('nhắc lỗi', id);
      } catch (e) { tally.error = (tally.error || 0) + 1; console.log('nhắc lỗi', id, String(e && e.message || e)); }
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  if (tally.sent || tally.failed || tally.error) console.log('nhắc ôn', JSON.stringify(tally));
}

// Thầy bấm "Nhắc ngay": câu mẫu từ các câu đến hạn, hoặc lời thầy tự gõ.
function nudgeMsg(state, now, text) {
  const due = weakDue(state || {}, now).sort((a, b) => a.due - b.due);
  const topics = [...new Set(due.map((x) => topicName(x.id)))];
  const body = text || (due.length
    ? 'Em còn ' + due.length + ' câu phần ' + topics.slice(0, 2).join(', ') + (topics.length > 2 ? '…' : '') + ' chưa ôn, làm nốt nhé.'
    : 'Hôm nay em vào Shime ôn bài một chút nhé.');
  return { title: 'Thầy nhắc ' + ((state && state.name) || 'em'), body, url: due.length ? '/#/mon/' + due[0].id.split(':')[0] + '/hoc/on-tap' : '/', tag: 'shime-thay' };
}

// ---------- đăng nhập: mỗi tên một tài khoản ----------
// Tên chuẩn hoá: bỏ dấu, chữ thường, gộp khoảng trắng (giống fold() trong public/app.js), nên "An", "an", "Ân" là một.
// Mã tài khoản = băm (tên, mã bí mật), giống makeId() trong public/app.js.
async function makeId(key, pin) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode('shime|' + key + '|' + pin)));
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from(h.slice(0, 12), (x) => a[x % 36]).join('');
}
const MAX_FAIL = 8, LOCK = 15 * 60;
// ---------- danh sách học sinh thầy cấp ----------
// Môn được học: 'all' (thầy, hoặc tài khoản cũ không có trong danh sách) hoặc danh sách mã môn.
const access = (r, key) => {
  const e = r && r[key];
  if (!e) return { subjects: 'all', teacher: false };
  return { subjects: e.teacher ? 'all' : (Array.isArray(e.subjects) ? e.subjects : []), teacher: !!e.teacher, display: e.name || '' };
};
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
    return json({ id, state: await read(), ...access(await getRoster(env), key) });
  }
  // Tài khoản tạo trước khi có danh sách tên: ai đăng nhập đúng đầu tiên thì nhận tên đó.
  const old = await read();
  const roster = await getRoster(env);
  if (old) { await env.DB.put('n:' + key, id); return json({ id, state: old, ...access(roster, key) }); }
  // Tên chưa có trong danh sách nhưng có thể là tài khoản cũ đăng nhập bằng mã khác: dò lại
  // các tài khoản cũ theo tên đã lưu, để không ai "chiếm" mất tên của người khác.
  const taken = await findOldOwner(env, key);
  if (taken) {
    await env.DB.put('n:' + key, taken);
    await env.DB.put('f:' + key, String(fails + 1), { expirationTtl: LOCK });
    return json({ error: 'wrong-pin', left: MAX_FAIL - fails - 1 }, 401);
  }
  // Đã có danh sách thì chỉ tên thầy cấp mới tạo được tài khoản.
  if (roster && !roster[key]) return json({ error: 'not-allowed' }, 403);
  if (!b.create) return json({ error: 'not-found', invited: !!roster }, 404);
  await env.DB.put('n:' + key, id);
  return json({ id, state: null, created: true, ...access(roster, key) });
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

// ---------- trang quản lý của thầy ----------
// Mã cũ sau khi thầy đổi mã hoặc xoá tài khoản: máy cũ còn giữ mã này sẽ bị báo 410 để đăng nhập lại,
// không âm thầm tạo lại tài khoản mồ côi.
const GONE_TTL = 180 * 86400;
async function admin(req, env, id) {
  let b;
  try { b = await req.json(); } catch (e) { return json({ error: 'sai định dạng' }, 400); }
  const me = JSON.parse((await env.DB.get('u:' + id)) || 'null');
  const myKey = me && me.name ? fold(me.name) : '';
  const r = (await getRoster(env)) || {};
  if (!myKey || !r[myKey] || !r[myKey].teacher || (await env.DB.get('n:' + myKey)) !== id) return json({ error: 'không có quyền' }, 403);
  const save = () => env.DB.put('roster', JSON.stringify(r));
  const br = await bridgeAdmin(env, b, myKey); // khoá cầu nối MathBoard, báo cáo, xoá buổi "Bài trên lớp"
  if (br) return br;
  const key = b.key ? fold(String(b.key)) : b.name ? fold(b.name) : '';
  const SID = /^[a-z0-9-]{1,24}$/;
  const idx = await getIndex(env);
  const now = Date.now();
  if (b.action === 'list') {
    const names = new Set(Object.keys(r));
    let cursor;
    do { const page = await env.DB.list({ prefix: 'n:', cursor }); for (const k of page.keys) names.add(k.name.slice(2)); cursor = page.list_complete ? null : page.cursor; } while (cursor);
    const people = [];
    for (const k of names) {
      const uid = await env.DB.get('n:' + k);
      const st = uid ? JSON.parse((await env.DB.get('u:' + uid)) || 'null') : null;
      const devs = uid ? Object.values(JSON.parse((await env.DB.get('p:' + uid)) || '{}')) : [];
      const cards = Object.entries((st && st.cards) || {}).filter(([, c]) => c && c.reps);
      const last = devs.map((d) => d.last).filter(Boolean).sort((x, y) => y.at - x.at)[0] || null;
      const meta = uid ? (await env.DB.getWithMetadata('u:' + uid)).metadata : null;
      const chk = uid && st ? await remindCheck(env, uid, meta, now, st) : null;
      const mk = chk && chk.last ? chk.last : uid ? JSON.parse((await env.DB.get('m:' + uid)) || '{}') : {};
      people.push({
        key: k, name: (r[k] && r[k].name) || (st && st.name) || k, listed: !!r[k], teacher: !!(r[k] && r[k].teacher),
        subjects: r[k] ? (r[k].subjects || []) : null, active: !!uid, savedAt: st ? st.savedAt || 0 : 0,
        studied: cards.length, sure: cards.filter(([, c]) => mastered(c)).length, due: st ? weakDue(st, now).length : 0,
        remindOn: !!(st && st.settings && st.settings.remindOn), devices: devs.length, lastPush: last,
        remindAt: mk.at || 0, remindBy: mk.by || '', remindFail: mk.fail || 0,
        why: chk ? (chk.ok ? 'sẽ nhắc trong vài phút tới' : WHY[chk.why]) : '', hint: st ? nudgeMsg(st, now).body : '',
        lop: await (async () => { const sid = await deckId(k); return idx[sid] ? Object.assign({ sid }, idx[sid]) : null; })(),
      });
    }
    people.sort((x, y) => (y.teacher - x.teacher) || x.name.localeCompare(y.name, 'vi'));
    return json({ people, keyOk: keyOk(env) });
  }
  if (!key || key.length > 40) return json({ error: 'thiếu tên' }, 400);
  if (b.action === 'save') {
    // Bộ "Bài trên lớp" do máy chủ tự giao khi có buổi mới, nút chọn môn không đụng tới.
    const lop = ((r[key] && r[key].subjects) || []).filter((x) => x.startsWith(LOP));
    const subjects = (Array.isArray(b.subjects) ? b.subjects.filter((x) => SID.test(x) && !x.startsWith(LOP)).slice(0, 40) : []).concat(lop);
    r[key] = Object.assign({}, r[key], { name: String(b.name || (r[key] && r[key].name) || key).trim().slice(0, 30), subjects, at: now });
    await save();
    return json({ ok: true });
  }
  if (b.action === 'nudge') {
    const uid = key === myKey ? id : await env.DB.get('n:' + key);
    if (!uid) return json({ error: 'bạn này chưa vào app lần nào' }, 404);
    const devices = Object.keys(JSON.parse((await env.DB.get('p:' + uid)) || '{}')).length;
    if (!devices) return json({ error: 'máy chủ chưa có máy nào của bạn này. Bạn ấy cần mở Shime trên điện thoại và bật Nhắc ôn' }, 409);
    const st = JSON.parse((await env.DB.get('u:' + uid)) || '{}');
    const local = new Date(now + (Number.isFinite(st.tz) ? st.tz : 420) * 60000);
    const mins = local.getUTCHours() * 60 + local.getUTCMinutes();
    if (mins >= HM(22) || mins < HM(7)) return json({ error: 'đang giờ ngủ (22:00–7:00), sáng mai gửi nhé' }, 409);
    const last = JSON.parse((await env.DB.get('m:' + uid)) || '{}');
    if (last.by === 'thay' && now - (last.at || 0) < 10 * 60000) return json({ error: 'vừa nhắc bạn này rồi, đợi 10 phút nhé' }, 429);
    const sent = await sendAll(env, uid, nudgeMsg(st, now, String(b.text || '').trim().slice(0, 180)));
    if (sent) { // tính vào số lần nhắc trong ngày, để nhắc tự động không dồn ngay sau
      const day = local.toISOString().slice(0, 10);
      await env.DB.put('m:' + uid, JSON.stringify({ d: last.d, at: now, day, n: (last.day === day ? last.n || 0 : 0) + 1, by: 'thay' }), { expirationTtl: 3 * 86400 });
    }
    return json({ sent, devices });
  }
  if (key === myKey) return json({ error: 'không tự sửa tài khoản thầy ở đây' }, 400);
  const uid = await env.DB.get('n:' + key);
  if (b.action === 'remove') { delete r[key]; await save(); return json({ ok: true }); }
  if (b.action === 'delete') {
    if (uid) { await env.DB.put('g:' + uid, 'deleted', { expirationTtl: GONE_TTL }); for (const p of ['u:', 'p:', 'm:']) await env.DB.delete(p + uid); }
    await env.DB.delete('n:' + key); await env.DB.delete('f:' + key);
    const sid = await deckId(key);
    if (idx[sid]) { await env.DB.delete('d:' + sid); delete idx[sid]; await env.DB.put('decks', JSON.stringify(idx)); }
    delete r[key]; await save();
    return json({ ok: true });
  }
  if (b.action === 'pin') { // học sinh quên mã: thầy đặt mã mới, tiến độ chuyển sang mã mới
    const pin = String(b.pin || '');
    if (!/^[0-9]{4}$/.test(pin)) return json({ error: 'mã gồm 4 số' }, 400);
    const nid = await makeId(key, pin);
    if (uid && uid !== nid) {
      const { value, metadata } = await env.DB.getWithMetadata('u:' + uid);
      if (value) await env.DB.put('u:' + nid, value, metadata ? { metadata } : undefined);
      const subs = await env.DB.get('p:' + uid);
      if (subs) await env.DB.put('p:' + nid, subs);
      for (const p of ['u:', 'p:', 'm:']) await env.DB.delete(p + uid);
      await env.DB.put('g:' + uid, 'moved', { expirationTtl: GONE_TTL });
    }
    await env.DB.delete('g:' + nid);
    await env.DB.put('n:' + key, nid); await env.DB.delete('f:' + key);
    return json({ ok: true });
  }
  return json({ error: 'không hiểu yêu cầu' }, 400);
}


async function api(req, env, url) {
  const parts = url.pathname.split('/').filter(Boolean); // ['api', ...]
  const [, what, id, extra] = parts;
  if (what === 'config' && req.method === 'GET') return json({ vapid: env.VAPID_PUBLIC, keyOk: keyOk(env) });
  if (what === 'login' && req.method === 'POST') return login(req, env);
  const lop = await lopApi(req, env, url, parts, sendAll);
  if (lop) return lop;
  if (!id || !ID.test(id)) return json({ error: 'mã không hợp lệ' }, 400);

  if (what === 'state') {
    if (req.method === 'GET') {
      const v = await env.DB.get('u:' + id);
      if (!v) return (await env.DB.get('g:' + id)) ? json({ error: 'gone' }, 410) : json({ error: 'không có' }, 404);
      // Kèm quyền: các môn thầy giao (X-Shime-Subjects) và có phải thầy không.
      let name = '';
      try { name = JSON.parse(v).name || ''; } catch (e) { /* bỏ qua */ }
      const roster = await getRoster(env);
      const a = access(roster, fold(name));
      // Các bộ "Bài trên lớp" em được xem và lần sửa gần nhất, để máy chỉ tải lại bộ nào vừa đổi.
      // Thầy (đúng tài khoản thầy trong danh sách) thấy hết để xem trước bài đã gửi.
      const idx = await getIndex(env);
      const isT = a.teacher && (await env.DB.get('n:' + fold(name))) === id;
      const decks = Object.fromEntries(Object.entries(idx).filter(([sid]) => isT || (Array.isArray(a.subjects) && a.subjects.includes(sid))).map(([sid, e]) => [sid, e.at]));
      return new Response(v, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
        'X-Shime-Subjects': JSON.stringify(a.subjects), 'X-Shime-Teacher': a.teacher ? '1' : '0', 'X-Shime-Decks': JSON.stringify(decks) } });
    }
    if (req.method === 'PUT') {
      const text = await req.text();
      if (text.length > MAX_STATE) return json({ error: 'quá lớn' }, 413);
      let data;
      try { data = JSON.parse(text); } catch (e) { return json({ error: 'sai định dạng' }, 400); }
      if (!data || typeof data !== 'object' || typeof data.cards !== 'object') return json({ error: 'sai định dạng' }, 400);
      if (await env.DB.get('g:' + id)) return json({ error: 'gone' }, 410);
      data.savedAt = Date.now();
      const busy = data.settings && Array.isArray(data.settings.busy) ? data.settings.busy.filter((x) => Number.isInteger(x) && x >= 0 && x <= 6).slice(0, 7) : [];
      const metadata = { d: earliestDue(data), on: data.settings && data.settings.remindOn ? 1 : 0, a: data.savedAt, tz: Number.isFinite(data.tz) ? data.tz : 420, b: busy };
      await env.DB.put('u:' + id, JSON.stringify(data), { metadata });
      return json({ ok: true, savedAt: data.savedAt });
    }
  }

  if (what === 'admin' && req.method === 'POST') return admin(req, env, id);

  if (what === 'push') {
    if (!extra && req.method === 'GET') {
      const subs = JSON.parse((await env.DB.get('p:' + id)) || '{}');
      return json({ keyOk: keyOk(env), devices: Object.entries(subs).map(([k, d]) => ({ k, at: d.at, last: d.last || null })) });
    }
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
      const h = hash(s.endpoint);
      subs[h] = { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth }, at: Date.now(), last: subs[h] && subs[h].endpoint === s.endpoint ? subs[h].last : undefined };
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
