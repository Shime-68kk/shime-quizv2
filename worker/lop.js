// "Bài trên lớp" và cầu nối MathBoard → Shime.
//
// Mỗi học sinh có một bộ ôn riêng (môn ẩn, mã "lop-xxxxxxxx") lưu trên máy chủ, KHÔNG nằm trong repo
// (repo công khai, còn câu ôn có ảnh bài giảng). Mỗi buổi học là một phần (topic) của bộ ôn đó.
// MathBoard (hoặc công cụ nào có khoá cầu nối của thầy) gửi câu lên; học sinh mở Shime là thấy, có FSRS và nhắc ôn
// như mọi môn khác. Không có MathBoard thì Shime vẫn chạy bình thường; không có Shime thì MathBoard vẫn dạy được.
//
// Đặc tả đầy đủ cho bên gửi: docs/CAU-NOI-MATHBOARD.md. Thư viện mẫu (Python, không cần cài gì): tools/shime_bridge.py.
//
//   GET    /api/bridge                     → thầy, danh sách học sinh và các buổi đã gửi
//   POST   /api/bridge/img                 → thân là ảnh PNG/JPEG/WebP (≤ 1 MB) → { img: "/api/img/<băm>" }
//   PUT    /api/bridge/lesson              → { student, lesson: { id, title, date?, tips?, questions }, notify? }
//   DELETE /api/bridge/lesson              → { student, id }
//   GET    /api/bridge/report?student=&days= → báo cáo học tập (cho phụ huynh, cho đầu buổi sau)
//   (mọi lệnh trên cần  Authorization: Bearer <khoá cầu nối>, thầy tạo khoá ở trang Quản lý học sinh)
//   GET    /api/img/{băm}                  → ảnh (công khai nhưng không đoán được tên, lưu đệm lâu dài)
//   GET    /api/deck/{mã người}/{mã bộ}     → bộ ôn riêng (chỉ chính học sinh đó và thầy)
//
// KV: d:{mã bộ} = bộ ôn (đúng định dạng một file public/mon/*.js), "decks" = mục lục { mã bộ: { owner, at, n } },
//     i:{băm} = ảnh, b:{sha256(khoá)} = khoá cầu nối { by: tên thầy đã chuẩn hoá, label, at, used }.
import { TOPIC_OF } from './topics.js';

export const LOP = 'lop-';
const enc = new TextEncoder();
export const json = (data, status, extra) => new Response(JSON.stringify(data), { status: status || 200, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, extra || {}) });
export const fold = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim().replace(/\s+/g, ' ');
export const getRoster = async (env) => JSON.parse((await env.DB.get('roster')) || 'null');
export const sha256hex = async (data) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', typeof data === 'string' ? enc.encode(data) : data))].map((x) => x.toString(16).padStart(2, '0')).join('');
// Mã bộ ôn của một học sinh: không chứa tên (tên học sinh không lộ ra URL).
export const deckId = async (key) => LOP + (await sha256hex('lop|' + key)).slice(0, 8);
export const getIndex = async (env) => JSON.parse((await env.DB.get('decks')) || '{}');
// Tên phần của một câu (để ghi vào lời nhắc): câu môn thường tra TOPIC_OF, câu "Bài trên lớp" thì ghi chung.
export const topicName = (id) => TOPIC_OF[id] || (id.startsWith(LOP) ? 'Bài trên lớp' : '');
export const knownCard = (id) => !!TOPIC_OF[id] || id.startsWith(LOP);

// ---------- kiểm tra câu hỏi gửi lên ----------
// Mọi chữ được app hiện qua esc() (không chèn HTML). Bộ ôn riêng không có lesson/ctx (hai trường đó là HTML thô).
const LIMIT = { lessons: 80, questions: 30, text: 2000, opt: 400, img: 1024 * 1024, deck: 450 * 1024 };
const PART = /^[a-z0-9][a-z0-9-]{0,39}$/;
const QID = /^[a-z0-9][a-z0-9-]{0,15}$/;
const IMG = /^\/api\/img\/[0-9a-f]{32}$/;
const ICONS = ['ruler', 'divide', 'book', 'flask', 'cell', 'wind', 'cube', 'lens', 'bulb', 'spark', 'globe', 'map', 'clock', 'sprout', 'apple', 'parts'];
class Bad extends Error {}
const str = (v, max, what, opt) => {
  if (v === undefined || v === null || v === '') { if (opt) return undefined; throw new Bad('thiếu ' + what); }
  if (typeof v === 'number') v = String(v);
  if (typeof v !== 'string') throw new Bad(what + ' phải là chữ');
  v = v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim();
  if (v.length > max) throw new Bad(what + ' dài quá ' + max + ' kí tự');
  if (!v && !opt) throw new Bad('thiếu ' + what);
  return v || undefined;
};
const intIn = (v, n, what) => { if (!Number.isInteger(v) || v < 0 || v >= n) throw new Bad(what + ' phải là số thứ tự 0…' + (n - 1)); return v; };
// Một câu → định dạng câu của Shime (xem chú thích "các dạng câu" trong public/app.js).
export function cleanQuestion(raw, i, lessonId, tid) {
  const w = 'câu ' + (i + 1);
  if (!raw || typeof raw !== 'object') throw new Bad(w + ': sai định dạng');
  const qid = String(raw.id === undefined ? i + 1 : raw.id).toLowerCase();
  if (!QID.test(qid)) throw new Bad(w + ': id chỉ gồm a-z, 0-9, "-" (tối đa 16 kí tự)');
  const img = raw.img === undefined || raw.img === null || raw.img === '' ? undefined : String(raw.img);
  if (img && !IMG.test(img)) throw new Bad(w + ': img phải là đường dẫn /api/img/… do /api/bridge/img trả về');
  const q = { id: lessonId + '.' + qid, t: tid, n: i + 1 };
  const whyImg = raw.whyImg === undefined || raw.whyImg === null || raw.whyImg === '' ? undefined : String(raw.whyImg);
  if (whyImg && !IMG.test(whyImg)) throw new Bad(w + ': whyImg phải là đường dẫn /api/img/… do /api/bridge/img trả về');
  if (whyImg) q.whyImg = whyImg;
  q.q = str(raw.q, LIMIT.text, w + ': đề (q)', !!img) || 'Làm bài trong hình.';
  if (img) q.img = img;
  const hint = str(raw.hint, LIMIT.text, w + ': gợi ý', true); if (hint) q.hint = hint;
  const why = str(raw.why, LIMIT.text, w + ': lời giải', true); if (why) q.why = why;
  const kind = raw.kind || (raw.tf ? 'tf' : raw.ans !== undefined ? 'short' : Array.isArray(raw.a) ? 'multi' : 'one');
  if (kind === 'one' || kind === 'multi') {
    if (!Array.isArray(raw.o) || raw.o.length < 2 || raw.o.length > 8) throw new Bad(w + ': cần 2–8 lựa chọn (o)');
    q.o = raw.o.map((x, k) => str(x, LIMIT.opt, w + ': lựa chọn ' + (k + 1)));
    if (kind === 'one') q.a = intIn(raw.a, q.o.length, w + ': đáp án (a)');
    else {
      if (!Array.isArray(raw.a) || !raw.a.length) throw new Bad(w + ': câu nhiều đáp án cần a là mảng');
      q.a = [...new Set(raw.a.map((x) => intIn(x, q.o.length, w + ': đáp án (a)')))].sort((x, y) => x - y);
    }
    // Lựa chọn chỉ là nhãn A, B, C, D (đề nằm trong ảnh) thì giữ nguyên thứ tự, không xáo.
    if (q.o.every((x) => /^[A-H]$/.test(x))) { q.fixed = true; q.o = q.o.map((x) => 'Phương án ' + x); }
    else if (raw.fixed === true) q.fixed = true;
  } else if (kind === 'short') {
    const ans = [].concat(raw.ans);
    if (!ans.length || ans.length > 6) throw new Bad(w + ': ans cần 1–6 đáp án');
    q.ans = ans.map((x) => str(x, 60, w + ': đáp án (ans)'));
    if (q.ans.length === 1) q.ans = q.ans[0];
    if (raw.tol !== undefined) { if (typeof raw.tol !== 'number' || !(raw.tol >= 0) || raw.tol > 1e6) throw new Bad(w + ': tol phải là số ≥ 0'); q.tol = raw.tol; }
    const unit = str(raw.unit, 20, w + ': đơn vị', true); if (unit) q.unit = unit;
  } else if (kind === 'tf') {
    if (!Array.isArray(raw.tf) || raw.tf.length < 1 || raw.tf.length > 6) throw new Bad(w + ': tf cần 1–6 ý');
    q.tf = raw.tf.map((x, k) => {
      if (!Array.isArray(x) || x.length !== 2 || typeof x[1] !== 'boolean') throw new Bad(w + ': ý ' + (k + 1) + ' phải là ["nội dung", true/false]');
      return [str(x[0], LIMIT.opt, w + ': ý ' + (k + 1)), x[1]];
    });
  } else throw new Bad(w + ': kind phải là one, multi, short hoặc tf');
  return q;
}
export function cleanLesson(raw) {
  if (!raw || typeof raw !== 'object') throw new Bad('thiếu lesson');
  const id = String(raw.id || '').toLowerCase();
  if (!PART.test(id)) throw new Bad('lesson.id chỉ gồm a-z, 0-9, "-" (tối đa 40 kí tự), ví dụ "2026-12-08-ham-so"');
  const date = raw.date === undefined ? '' : String(raw.date);
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Bad('lesson.date dạng YYYY-MM-DD');
  const icon = ICONS.includes(raw.icon) ? raw.icon : 'ruler';
  if (!Array.isArray(raw.questions) || !raw.questions.length) throw new Bad('lesson.questions cần ít nhất 1 câu');
  if (raw.questions.length > LIMIT.questions) throw new Bad('mỗi buổi tối đa ' + LIMIT.questions + ' câu');
  const tips = raw.tips === undefined ? [] : raw.tips;
  if (!Array.isArray(tips) || tips.length > 8) throw new Bad('tips là mảng tối đa 8 ý');
  const topic = {
    id, name: str(raw.title, 80, 'lesson.title'), icon,
    book: date ? 'Buổi ' + date.split('-').reverse().join('/') : 'Bài trên lớp',
    tips: tips.map((x, k) => str(x, 400, 'ý ghi nhớ ' + (k + 1))),
    date: date || new Date().toISOString().slice(0, 10), at: Date.now(),
  };
  const questions = raw.questions.map((q, i) => cleanQuestion(q, i, id, id));
  const ids = new Set();
  for (const q of questions) { if (ids.has(q.id)) throw new Bad('trùng id câu: ' + q.id.split('.')[1]); ids.add(q.id); }
  return { topic, questions };
}
// Cả bộ ôn đã lưu cũng phải qua được kiểm tra (dùng trong test).
export const BadInput = Bad;

// ---------- khoá cầu nối ----------
const newToken = () => 'shb_' + [...crypto.getRandomValues(new Uint8Array(24))].map((x) => 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[x % 62]).join('');
// Quản lý khoá trong trang của thầy (admin): tạo, xem, thu hồi.
export async function bridgeAdmin(env, b, myKey) {
  if (b.action === 'bridge-new') {
    const token = newToken();
    const h = await sha256hex(token);
    await env.DB.put('b:' + h, JSON.stringify({ by: myKey, label: String(b.label || 'MathBoard').trim().slice(0, 40) || 'MathBoard', at: Date.now() }));
    return json({ ok: true, token, id: h.slice(0, 10) });
  }
  if (b.action === 'bridge-list') {
    const keys = [];
    let cursor;
    do {
      const page = await env.DB.list({ prefix: 'b:', cursor });
      for (const k of page.keys) {
        const v = JSON.parse((await env.DB.get(k.name)) || 'null');
        if (v && v.by === myKey) keys.push({ id: k.name.slice(2, 12), label: v.label, at: v.at, used: v.used || 0 });
      }
      cursor = page.list_complete ? null : page.cursor;
    } while (cursor);
    return json({ keys: keys.sort((x, y) => y.at - x.at) });
  }
  if (b.action === 'bridge-del') {
    const id = String(b.id || '');
    if (!/^[0-9a-f]{10}$/.test(id)) return json({ error: 'sai mã khoá' }, 400);
    const page = await env.DB.list({ prefix: 'b:' + id });
    let n = 0;
    for (const k of page.keys) { const v = JSON.parse((await env.DB.get(k.name)) || 'null'); if (v && v.by === myKey) { await env.DB.delete(k.name); n++; } }
    return json({ ok: true, removed: n });
  }
  if (b.action === 'report') {
    const key = fold(String(b.key || ''));
    const rep = await report(env, key, Number(b.days) || 7);
    return rep ? json(rep) : json({ error: 'không có học sinh này' }, 404);
  }
  if (b.action === 'lop-del') { // thầy xoá một buổi đã gửi, ngay trong Shime
    return removeLesson(env, fold(String(b.key || '')), String(b.id || ''));
  }
  return null;
}

// Khoá gửi kèm phải còn, và người tạo khoá phải vẫn là thầy trong danh sách.
async function authBridge(req, env) {
  const m = /^Bearer\s+(shb_[A-Za-z0-9]{24})$/.exec(req.headers.get('Authorization') || '');
  if (!m) return null;
  const h = await sha256hex(m[1]);
  const v = JSON.parse((await env.DB.get('b:' + h)) || 'null');
  if (!v) return null;
  const r = (await getRoster(env)) || {};
  if (!r[v.by] || !r[v.by].teacher) return null;
  // Ghi lần dùng gần nhất (tối đa mỗi giờ một lần, đỡ tốn lượt ghi KV).
  if (Date.now() - (v.used || 0) > 3600000) { v.used = Date.now(); await env.DB.put('b:' + h, JSON.stringify(v)); }
  return { teacher: v.by, roster: r };
}

// ---------- bộ ôn ----------
const blankDeck = (sid, key, name) => ({
  id: sid, name: 'Bài trên lớp', short: 'Trên lớp', icon: 'ruler', term: 'Câu thầy gửi sau mỗi buổi học',
  hidden: true, lop: true, owner: key, ownerName: name, topics: [], questions: [], updatedAt: 0,
});
async function saveDeck(env, deck) {
  deck.updatedAt = Date.now();
  const text = JSON.stringify(deck);
  if (text.length > LIMIT.deck) throw new Bad('bộ ôn của học sinh này đã quá lớn, hãy xoá bớt buổi cũ (DELETE /api/bridge/lesson)');
  const idx = await getIndex(env);
  if (deck.topics.length) {
    await env.DB.put('d:' + deck.id, text);
    idx[deck.id] = { owner: deck.owner, at: deck.updatedAt, n: deck.questions.length, l: deck.topics.length };
  } else { await env.DB.delete('d:' + deck.id); delete idx[deck.id]; }
  await env.DB.put('decks', JSON.stringify(idx));
}
// Giao / bỏ giao bộ ôn trong danh sách học sinh (để học sinh thấy, và để máy chủ nhắc ôn).
async function assign(env, key, sid, on) {
  const r = (await getRoster(env)) || {};
  if (!r[key]) return;
  const list = Array.isArray(r[key].subjects) ? r[key].subjects.filter((x) => x !== sid) : [];
  if (on) list.push(sid);
  if (JSON.stringify(list) === JSON.stringify(r[key].subjects || [])) return;
  r[key].subjects = list;
  await env.DB.put('roster', JSON.stringify(r));
}

async function putLesson(env, b, ctx, sendAll) {
  const key = fold(String(b.student || ''));
  const st = ctx.roster[key];
  if (!st || st.teacher) return json({ error: 'không có học sinh "' + String(b.student || '') + '" trong danh sách (xem GET /api/bridge)' }, 404);
  const { topic, questions } = cleanLesson(b.lesson);
  for (const q of questions) for (const u of [q.img, q.whyImg]) if (u && !(await hasImg(env, u.slice(9)))) throw new Bad('ảnh ' + u + ' chưa được tải lên');
  const sid = await deckId(key);
  const deck = JSON.parse((await env.DB.get('d:' + sid)) || 'null') || blankDeck(sid, key, st.name || key);
  deck.ownerName = st.name || key;
  const old = deck.topics.find((t) => t.id === topic.id);
  if (old) topic.at = old.at; // sửa buổi cũ: giữ chỗ
  deck.topics = [topic, ...deck.topics.filter((t) => t.id !== topic.id)].sort((x, y) => (y.date || '').localeCompare(x.date || '') || y.at - x.at); // buổi mới nhất lên đầu
  if (deck.topics.length > LIMIT.lessons) throw new Bad('mỗi học sinh tối đa ' + LIMIT.lessons + ' buổi, hãy xoá bớt buổi cũ');
  deck.questions = deck.questions.filter((q) => q.t !== topic.id).concat(questions);
  // giữ thứ tự câu theo thứ tự buổi
  const order = Object.fromEntries(deck.topics.map((t, i) => [t.id, i]));
  deck.questions.sort((x, y) => order[x.t] - order[y.t] || x.n - y.n);
  await saveDeck(env, deck);
  await assign(env, key, sid, true);
  let notified = 0, why = '';
  if (b.notify) {
    const uid = await env.DB.get('n:' + key);
    const state = uid ? await env.DB.getWithMetadata('u:' + uid) : null;
    const tz = state && state.metadata && Number.isFinite(state.metadata.tz) ? state.metadata.tz : 420;
    const local = new Date(Date.now() + tz * 60000), mins = local.getUTCHours() * 60 + local.getUTCMinutes();
    if (!uid) why = 'học sinh chưa đăng nhập Shime lần nào';
    else if (mins < 7 * 60 || mins >= 21 * 60 + 45) why = 'đang giờ nghỉ đêm của học sinh, không báo';
    else {
      notified = await sendAll(env, uid, {
        title: old ? 'Thầy vừa sửa bài ôn' : 'Thầy vừa gửi bài ôn',
        body: questions.length + ' câu của buổi "' + topic.name + '". Làm ngay khi còn nhớ bài nhé.',
        url: '/#/mon/' + sid + '/phan/' + topic.id, tag: 'shime-lop',
      });
      if (!notified) why = 'học sinh chưa bật thông báo trên máy nào';
    }
  }
  return json({ ok: true, sid, lesson: topic.id, count: questions.length, replaced: !!old, notified, why: why || undefined, url: '/#/mon/' + sid + '/phan/' + topic.id });
}
async function removeLesson(env, key, id) {
  if (!PART.test(id)) return json({ error: 'sai id buổi' }, 400);
  const sid = await deckId(key);
  const deck = JSON.parse((await env.DB.get('d:' + sid)) || 'null');
  if (!deck || !deck.topics.some((t) => t.id === id)) return json({ error: 'không có buổi này' }, 404);
  deck.topics = deck.topics.filter((t) => t.id !== id);
  deck.questions = deck.questions.filter((q) => q.t !== id);
  await saveDeck(env, deck);
  if (!deck.topics.length) await assign(env, key, sid, false);
  return json({ ok: true, left: deck.topics.length });
}

// ---------- báo cáo học tập ----------
// Từ tiến độ đã lưu (thẻ FSRS + nhật kí các lần làm). Dùng cho: thầy gửi phụ huynh, MathBoard xem đầu buổi sau.
const mastered = (c) => !!(c && c.reps && c.s >= 7 && c.g >= 3);
export async function report(env, key, days) {
  days = Math.max(1, Math.min(60, Math.round(days)));
  const r = (await getRoster(env)) || {};
  const uid = await env.DB.get('n:' + key);
  if (!uid && !r[key]) return null;
  const st = uid ? JSON.parse((await env.DB.get('u:' + uid)) || 'null') : null;
  const sid = await deckId(key);
  const deck = JSON.parse((await env.DB.get('d:' + sid)) || 'null');
  const lopTopic = {}, lopQ = {};
  if (deck) { for (const t of deck.topics) lopTopic[t.id] = t.name; for (const q of deck.questions) lopQ[sid + ':' + q.id] = q; }
  const now = Date.now(), from = now - days * 86400000;
  const tz = st && Number.isFinite(st.tz) ? st.tz : 420;
  const subs = st && st.settings && Array.isArray(st.settings.subjects) ? st.settings.subjects : null;
  const nameOf = (id) => (id.startsWith(LOP) ? 'Trên lớp – ' + (lopTopic[(lopQ[id] || {}).t] || 'buổi đã xoá') : TOPIC_OF[id] || '');
  const log = ((st && st.log) || []).filter((l) => l && l.at >= from && l.q);
  const daysOn = new Set(log.map((l) => new Date(l.at + tz * 60000).toISOString().slice(0, 10)));
  const byTopic = {};
  for (const l of log) {
    const n = nameOf(l.q); if (!n) continue;
    const t = byTopic[n] || (byTopic[n] = { name: n, tries: 0, right: 0 });
    t.tries++; if (l.ok) t.right++;
  }
  const topics = Object.values(byTopic).sort((x, y) => y.tries - x.tries);
  const cards = Object.entries((st && st.cards) || {}).filter(([id, c]) => c && c.reps && (TOPIC_OF[id] || lopQ[id]) && (!subs || subs.includes(id.split(':')[0])));
  const due = cards.filter(([, c]) => c.due && c.due <= now && !mastered(c)).length;
  const lessons = deck ? deck.topics.map((t) => {
    const qs = deck.questions.filter((q) => q.t === t.id).map((q) => {
      const id = sid + ':' + q.id, c = st && st.cards && st.cards[id];
      const tries = ((st && st.log) || []).filter((l) => l.q === id);
      return { id: q.id.split('.')[1], n: q.n, done: !!(c && c.reps), sure: mastered(c), tries: tries.length, wrong: tries.filter((l) => !l.ok).length, last: c ? c.last || 0 : 0 };
    });
    return { id: t.id, title: t.name, date: t.date, count: qs.length, done: qs.filter((q) => q.done).length, sure: qs.filter((q) => q.sure).length, questions: qs };
  }) : [];
  return {
    student: { key, name: (r[key] && r[key].name) || (st && st.name) || key, active: !!uid },
    days, from, to: now,
    period: { tries: log.length, right: log.filter((l) => l.ok).length, minutes: Math.round(log.reduce((s, l) => s + Math.min(l.ms || 0, 300000), 0) / 60000), days: daysOn.size, hints: log.filter((l) => l.h).length },
    now: { studied: cards.length, sure: cards.filter(([, c]) => mastered(c)).length, due, lastSeen: st ? st.savedAt || 0 : 0, remindOn: !!(st && st.settings && st.settings.remindOn) },
    topics,
    weak: topics.filter((t) => t.tries >= 3 && t.right / t.tries < 0.7).sort((x, y) => x.right / x.tries - y.right / y.tries).slice(0, 5).map((t) => t.name),
    lessons,
  };
}

// Ảnh đã có chưa (chỉ đọc metadata qua list, không tải cả ảnh).
const hasImg = async (env, h) => (await env.DB.list({ prefix: 'i:' + h, limit: 1 })).keys.some((k) => k.name === 'i:' + h);

// ---------- định tuyến ----------
export async function lopApi(req, env, url, parts, sendAll) {
  const [, what, a, b] = parts;
  try {
    if (what === 'img' && req.method === 'GET') {
      if (!/^[0-9a-f]{32}$/.test(a || '')) return json({ error: 'sai mã ảnh' }, 400);
      const { value, metadata } = await env.DB.getWithMetadata('i:' + a, { type: 'arrayBuffer' });
      if (!value) return json({ error: 'không có' }, 404);
      return new Response(value, { headers: { 'Content-Type': (metadata && metadata.t) || 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
    }
    if (what === 'deck' && req.method === 'GET') {
      if (!/^[a-z0-9]{6,16}$/.test(a || '') || !/^lop-[0-9a-f]{8}$/.test(b || '')) return json({ error: 'sai mã' }, 400);
      const st = JSON.parse((await env.DB.get('u:' + a)) || 'null');
      const r = (await getRoster(env)) || {};
      const me = st && st.name ? r[fold(st.name)] : null;
      if (!me || (await env.DB.get('n:' + fold(st.name))) !== a) return json({ error: 'không có quyền' }, 403);
      if (!me.teacher && !(Array.isArray(me.subjects) && me.subjects.includes(b))) return json({ error: 'không có quyền' }, 403);
      const v = await env.DB.get('d:' + b);
      return v ? new Response(v, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }) : json({ error: 'không có' }, 404);
    }
    if (what !== 'bridge') return null;
    // Cho phép MathBoard chạy trên trình duyệt (bản web sau này) gọi thẳng.
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE' };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const ctx = await authBridge(req, env);
    if (!ctx) return json({ error: 'khoá cầu nối sai hoặc đã bị thu hồi' }, 401, cors);
    const out = await bridge(req, env, url, a, ctx, sendAll);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    return out;
  } catch (e) {
    if (e instanceof Bad) return json({ error: e.message }, 422);
    throw e;
  }
}

async function bridge(req, env, url, a, ctx, sendAll) {
  if (!a && req.method === 'GET') {
    const idx = await getIndex(env);
    const students = [];
    for (const [key, e] of Object.entries(ctx.roster)) {
      if (e.teacher) continue;
      const sid = await deckId(key);
      const deck = idx[sid] ? JSON.parse((await env.DB.get('d:' + sid)) || 'null') : null;
      students.push({
        key, name: e.name || key, active: !!(await env.DB.get('n:' + key)), sid,
        lessons: deck ? deck.topics.map((t) => ({ id: t.id, title: t.name, date: t.date, count: deck.questions.filter((q) => q.t === t.id).length })) : [],
      });
    }
    students.sort((x, y) => x.name.localeCompare(y.name, 'vi'));
    return json({ ok: true, api: 1, teacher: (ctx.roster[ctx.teacher] || {}).name || ctx.teacher, students,
      limits: { imageBytes: LIMIT.img, questionsPerLesson: LIMIT.questions, lessonsPerStudent: LIMIT.lessons }, icons: ICONS });
  }
  if (a === 'img' && req.method === 'POST') {
    const type = (req.headers.get('Content-Type') || '').split(';')[0].trim();
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(type)) return json({ error: 'Content-Type phải là image/png, image/jpeg hoặc image/webp' }, 415);
    const buf = await req.arrayBuffer();
    if (!buf.byteLength) return json({ error: 'ảnh rỗng' }, 400);
    if (buf.byteLength > LIMIT.img) return json({ error: 'ảnh quá 1 MB, hãy thu nhỏ (rộng 1200 px là đủ nét trên điện thoại)' }, 413);
    const sig = new Uint8Array(buf.slice(0, 12));
    const okSig = type === 'image/png' ? sig[0] === 0x89 && sig[1] === 0x50 : type === 'image/jpeg' ? sig[0] === 0xff && sig[1] === 0xd8 : sig[8] === 0x57 && sig[9] === 0x45;
    if (!okSig) return json({ error: 'nội dung không đúng loại ảnh đã khai' }, 415);
    const h = (await sha256hex(buf)).slice(0, 32);
    if (!(await hasImg(env, h))) await env.DB.put('i:' + h, buf, { metadata: { t: type, by: ctx.teacher, at: Date.now() } });
    return json({ ok: true, img: '/api/img/' + h, bytes: buf.byteLength });
  }
  if (a === 'lesson' && (req.method === 'PUT' || req.method === 'POST' || req.method === 'DELETE')) {
    let b;
    try { b = await req.json(); } catch (e) { return json({ error: 'thân lệnh phải là JSON' }, 400); }
    if (!b || typeof b !== 'object') return json({ error: 'thân lệnh phải là JSON' }, 400);
    if (req.method === 'DELETE') return removeLesson(env, fold(String(b.student || '')), String(b.id || ''));
    return putLesson(env, b, ctx, sendAll);
  }
  if (a === 'report' && req.method === 'GET') {
    const key = fold(url.searchParams.get('student') || '');
    if (!ctx.roster[key] || ctx.roster[key].teacher) return json({ error: 'không có học sinh này' }, 404);
    return json(await report(env, key, Number(url.searchParams.get('days')) || 7));
  }
  return json({ error: 'không có lệnh này, xem docs/CAU-NOI-MATHBOARD.md' }, 404);
}
