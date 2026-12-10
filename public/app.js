// Shime · ôn tập nhiều môn, mỗi học sinh một tài khoản.
// Mỗi môn là một file public/mon/{mã}.js. Tiến độ từng câu lưu theo khoá "{mã môn}:{mã câu}".
// Một trang, điều hướng bằng #: #/ (các môn), #/mon/{mã} (một môn), #/mon/{mã}/phan/{phần}, #/mon/{mã}/hoc/{chế độ}. Tiến độ lưu trên máy (localStorage) và đồng bộ lên /api/state/{mã}
// để đổi máy không mất, và để máy chủ biết lúc nào cần gửi thông báo nhắc ôn.
'use strict';
(() => {
  const SUBJ = window.SHIME_SUBJECTS || {};
  let ALL_SUBJECTS = Object.keys(SUBJ); // thêm các bộ "Bài trên lớp" khi tải về (installDecks)
  const F = window.FSRS;
  const KEY = 'shime:v1';
  const API = '/api';
  // Môn đang mở: D (dữ liệu), TOPIC, Q, ORDER đổi theo useSubject().
  let SID = '', D, TOPIC, Q, ORDER;
  const built = {};
  function useSubject(sid) {
    if (!SUBJ[sid]) return false;
    if (SID === sid) return true;
    if (!built[sid]) {
      const d = SUBJ[sid];
      const T = Object.fromEntries(d.topics.map((t) => [t.id, t]));
      const QQ = Object.fromEntries(d.questions.map((q, i) => [q.id, Object.assign({ n: Number(String(q.id).replace(/\D/g, '')) || i + 1 }, q)]));
      const O = d.topics.flatMap((t) => d.questions.filter((q) => q.t === t.id).map((q) => q.id));
      built[sid] = { D: d, TOPIC: T, Q: QQ, ORDER: O };
    }
    SID = sid; ({ D, TOPIC, Q, ORDER } = built[sid]);
    return true;
  }
  const byTopic = (tid) => D.questions.filter((q) => q.t === tid).map((q) => q.id);
  const base = () => '#/mon/' + SID;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

  // ---------- icon (nét 2px, vẽ tay) ----------
  const P = {
    flask: '<path d="M9 3h6M10 3v6.5L4.8 18.2A1.9 1.9 0 0 0 6.4 21h11.2a1.9 1.9 0 0 0 1.6-2.8L14 9.5V3"/><path d="M7.5 15h9"/>',
    lens: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path d="M8 8.5a3 3 0 0 1 2.5-1.3"/>',
    ruler: '<path d="M3.5 16.5 16.5 3.5l4 4-13 13z"/><path d="m7.5 12.5 2 2M10.5 9.5l1.5 1.5M13.5 6.5l2 2"/>',
    wind: '<path d="M3 8h10.5a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h6"/>',
    cube: '<path d="M12 3 4 7.3v9.4L12 21l8-4.3V7.3z"/><path d="m4 7.3 8 4.4 8-4.4M12 11.7V21"/>',
    apple: '<path d="M12 7.5c-1.6-1.4-6.8-1.8-7 3.6-.2 4.4 2.8 9.4 5 9.4 1.1 0 1.3-.6 2-.6s.9.6 2 .6c2.2 0 5.2-5 5-9.4-.2-5.4-5.4-5-7-3.6z"/><path d="M12 7.5c0-2 .8-3.7 2.8-4.5"/>',
    cell: '<ellipse cx="12" cy="12" rx="9" ry="7.5"/><circle cx="13" cy="11" r="2.6"/><path d="M7 14.5h.01M8.5 8.5h.01M16.5 15.5h.01"/>',
    parts: '<rect x="3.5" y="4.5" width="17" height="15" rx="4"/><rect x="6.5" y="7.5" width="11" height="9" rx="2.5"/><circle cx="12" cy="12" r="1.8"/>',
    divide: '<circle cx="7.5" cy="12" r="4.5"/><circle cx="16.5" cy="12" r="4.5"/><path d="M12 7.5v9"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    arrow: '<path d="m9 5 7 7-7 7"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    share: '<path d="M12 15V3.5M8 7.5l4-4 4 4"/><path d="M6 11H5v9.5h14V11h-1"/>',
    plus: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    drum: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 9.6v4.8M9.6 12h4.8M10.3 10.3l3.4 3.4M13.7 10.3l-3.4 3.4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4zM9 4v14M15 6v14"/>',
    sprout: '<path d="M12 21v-8"/><path d="M12 13c0-4.4 3-7 8-7 0 4.4-3 7-8 7z"/><path d="M12 15.5c0-3.4-2.4-5.5-6.5-5.5 0 3.4 2.4 5.5 6.5 5.5z"/>',
  };
  const icon = (n, s, w) => `<svg width="${s || 22}" height="${s || 22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

  // ---------- dữ liệu trên máy ----------
  const newId = () => { const a = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = ''; const r = crypto.getRandomValues(new Uint8Array(10)); for (const x of r) s += a[x % a.length]; return s; };
  function blank() {
    return { v: 1, id: newId(), name: '', cards: {}, log: [], seen: {}, settings: { theme: 'auto', accent: 'la', remindOn: false, exams: {}, subjects: ALL_SUBJECTS.slice(0, 1), busy: [] }, settingsAt: 0, updatedAt: 0, syncedAt: 0 };
  }
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { S = blank(); }
  S.settings = Object.assign(blank().settings, S.settings || {});
  if (!S.id) S.id = newId();
  // Bản cũ chỉ có một môn (KHTN 6): thêm mã môn vào khoá các câu, chuyển ngày thi sang từng môn.
  function normalize(x) {
    if (!x) return x;
    if (x.cards && Object.keys(x.cards).some((k) => !k.includes(':'))) {
      const c = {};
      for (const [k, v] of Object.entries(x.cards)) c[k.includes(':') ? k : 'khtn6:' + k] = v;
      x.cards = c;
    }
    if (Array.isArray(x.log)) for (const l of x.log) if (l.q && !String(l.q).includes(':')) l.q = 'khtn6:' + l.q;
    if (x.settings) {
      if (x.settings.exam) { x.settings.exams = Object.assign({ khtn6: x.settings.exam }, x.settings.exams); delete x.settings.exam; }
      if (!x.settings.exams) x.settings.exams = {};
      if (!Array.isArray(x.settings.subjects)) x.settings.subjects = ALL_SUBJECTS.slice(0, 1);
    }
    return x;
  }
  normalize(S);
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* đầy bộ nhớ thì bỏ qua */ } };
  persist();

  // ---------- "Bài trên lớp": bộ ôn riêng thầy gửi sau buổi học (từ MathBoard) ----------
  // Lưu trên máy (mất mạng vẫn mở được), máy chủ báo bộ nào vừa đổi qua X-Shime-Decks để chỉ tải lại bộ đó.
  // Định dạng giống hệt một file public/mon/*.js; mọi chữ đều hiện qua esc() nên không chèn được HTML.
  const LOP_KEY = 'shime:lop';
  let DECKS = {};
  try { DECKS = JSON.parse(localStorage.getItem(LOP_KEY)) || {}; } catch (e) { DECKS = {}; }
  function installDecks() {
    for (const k of Object.keys(SUBJ)) if (SUBJ[k].lop) delete SUBJ[k];
    const teacher = !!(S.access && S.access.teacher);
    for (const [k, d] of Object.entries(DECKS)) {
      // Thầy xem trước bộ của nhiều bạn: ghi kèm tên cho khỏi lẫn.
      SUBJ[k] = teacher && d.ownerName ? Object.assign({}, d, { name: 'Bài trên lớp · ' + d.ownerName, short: 'Lớp · ' + d.ownerName }) : d;
    }
    for (const k of Object.keys(built)) if (k.startsWith('lop-')) delete built[k];
    if (SID.startsWith('lop-')) SID = '';
    ALL_SUBJECTS = Object.keys(SUBJ);
  }
  const saveDecks = () => { try { localStorage.setItem(LOP_KEY, JSON.stringify(DECKS)); } catch (e) { /* đầy bộ nhớ */ } };
  function clearDecks() { DECKS = {}; saveDecks(); installDecks(); }
  async function refreshDecks(want) {
    let changed = false;
    for (const sid of Object.keys(DECKS)) if (!(sid in want)) { delete DECKS[sid]; changed = true; }
    for (const [sid, at] of Object.entries(want)) {
      if (DECKS[sid] && DECKS[sid].updatedAt === at) continue;
      const r = await fetch(API + '/deck/' + S.id + '/' + sid, { cache: 'no-store' });
      if (!r.ok) continue;
      const d = await r.json();
      if (!d || !Array.isArray(d.topics) || !Array.isArray(d.questions)) continue;
      DECKS[sid] = d; changed = true;
      for (const q of d.questions) for (const u of [q.img, q.whyImg]) if (u) fetch(u).catch(() => {}); // tải sẵn ảnh, mất mạng vẫn xem được
    }
    if (changed) { saveDecks(); installDecks(); }
    return changed;
  }
  installDecks();

  // ---------- giao diện: sáng / tối, màu ----------
  const mq = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const t = S.settings.theme === 'auto' ? (mq.matches ? 'dark' : 'light') : S.settings.theme;
    document.documentElement.dataset.theme = t;
    document.documentElement.dataset.accent = S.settings.accent;
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === 'dark' ? '#151715' : '#f5f0e6';
  }
  mq.addEventListener && mq.addEventListener('change', applyTheme);
  applyTheme();

  // ---------- tính toán tiến độ ----------
  const now = () => Date.now();
  const key = (id) => SID + ':' + id;
  const card = (id) => S.cards[key(id)];
  // Môn được học: thầy giao cho từng bạn (máy chủ gửi về khi đồng bộ). 'all' = mọi môn (thầy, tài khoản cũ).
  // Môn có hidden: true (môn mẫu, môn đang soạn) chỉ thầy thấy, hoặc học sinh được thầy giao riêng.
  const allowed = () => (Array.isArray(S.access && S.access.subjects) ? S.access.subjects.filter((x) => SUBJ[x])
    : ALL_SUBJECTS.filter((x) => !SUBJ[x].hidden || (S.access && S.access.teacher)));
  const isTeacher = () => !!(S.access && S.access.teacher);
  const mySubjects = () => S.settings.subjects.filter((x) => SUBJ[x] && allowed().includes(x));
  // Thầy giao thêm môn mới thì tự thêm vào danh sách của em (môn em đã tự bỏ ra thì thôi).
  function applyAccess(subjects, teacher) {
    if (subjects === undefined) return;
    const prev = JSON.stringify(S.access || null);
    S.access = { subjects, teacher: !!teacher };
    if (Array.isArray(subjects)) {
      const known = Array.isArray(S.knownSubjects) ? S.knownSubjects : [];
      const fresh = subjects.filter((x) => SUBJ[x] && !known.includes(x) && !S.settings.subjects.includes(x));
      if (fresh.length) { S.settings.subjects = S.settings.subjects.concat(fresh); S.settingsAt = now(); S.updatedAt = now(); }
      // Thầy bỏ môn nào thì gỡ khỏi danh sách học (để máy chủ cũng thôi nhắc môn đó).
      const kept = S.settings.subjects.filter((x) => subjects.includes(x));
      if (kept.length !== S.settings.subjects.length) { S.settings.subjects = kept; S.settingsAt = now(); S.updatedAt = now(); }
      // Chỉ ghi nhận môn đã có trên máy: bộ "Bài trên lớp" chưa tải về thì lần sau tải xong vẫn được tự thêm.
      S.knownSubjects = subjects.filter((x) => SUBJ[x]);
    }
    if (prev !== JSON.stringify(S.access)) { persist(); installDecks(); }
  }
  const lvl = (id) => F.level(card(id));
  const AHEAD = 3600000; // câu đến hạn trong 1 tiếng tới cũng tính là cần ôn (ôn sớm một chút không sao)
  const isDue = (id) => { const c = card(id); return !!(c && c.reps && c.due <= now() + AHEAD); };
  const BREAK_EVERY = 15; // cứ 15 câu nghỉ giải lao một lần
  const NEW_PER_DAY = 20; // học quá ~20 câu mới một ngày thì gợi ý để mai học tiếp
  // Số câu mới (lần đầu làm) hôm nay, tính cả các môn.
  function newToday() {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const first = {};
    for (const l of S.log) if (!(l.q in first)) first[l.q] = l.at;
    return Object.values(first).filter((t) => t >= start.getTime()).length;
  }
  const dueIds = () => ORDER.filter(isDue).sort((a, b) => card(a).due - card(b).due);
  const started = (tid) => byTopic(tid).some((id) => card(id) && card(id).reps);
  // ---------- lộ trình ----------
  // Môn có path: true (học sinh mất gốc học từ đầu): các phần mở lần lượt. Làm đúng hết các câu của phần trước
  // (mỗi câu đúng ít nhất một lần) thì mở phần sau; phần đã mở thì không khoá lại. Thầy thấy hết để xem trước.
  const passed = (id) => { const c = card(id); return !!(c && c.reps && (c.state === 'review' || c.lapses > 0)); };
  const topicDone = (tid) => byTopic(tid).every(passed);
  function unlocked(tid) {
    if (!D.path || isTeacher()) return true;
    const i = D.topics.findIndex((t) => t.id === tid);
    return i <= 0 || started(tid) || topicDone(D.topics[i - 1].id);
  }
  const openIds = () => ORDER.filter((id) => unlocked(Q[id].t));
  const lockedNote = (tid) => { const i = D.topics.findIndex((t) => t.id === tid); return i > 0 ? `Làm đúng hết phần “${D.topics[i - 1].name}” để mở` : ''; };
  function topicInfo(tid) {
    const ids = byTopic(tid);
    const lv = ids.map(lvl);
    const avg = lv.reduce((a, b) => a + b, 0) / ids.length;
    const due = ids.filter(isDue).length;
    let word = 'Chưa học';
    if (lv.some((x) => x > 0)) {
      if (avg < 1.2) word = 'Mới làm quen';
      else if (avg < 2) word = 'Đang tiến bộ';
      else if (avg < 2.7) word = 'Khá rồi';
      else word = 'Giỏi';
    }
    if (due) word = isNight() ? 'Để mai ôn lại' : 'Đến lúc ôn lại';
    return { ids, lv, avg, due, word };
  }
  const weakest = (n) => ORDER.filter((id) => card(id) && card(id).reps)
    .sort((a, b) => (lvl(a) - lvl(b)) || (F.retrievability((now() - card(a).last) / F.DAY, card(a).s) - F.retrievability((now() - card(b).last) / F.DAY, card(b).s)))
    .slice(0, n);
  const nextDue = () => {
    const t = ORDER.map(card).filter((c) => c && c.reps && c.due > now()).map((c) => c.due);
    return t.length ? Math.min(...t) : 0;
  };
  const DOW = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
  function whenText(ts) {
    const d = new Date(ts);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const diff = Math.round((new Date(d).setHours(0, 0, 0, 0) - today) / F.DAY);
    const hm = d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0');
    const mins = Math.round((ts - now()) / 60000);
    if (mins <= 1) return 'ngay bây giờ';
    if (mins < 60) return 'khoảng ' + mins + ' phút nữa';
    if (diff <= 0) return 'hôm nay, ' + hm;
    if (diff === 1) return 'ngày mai, ' + hm;
    if (diff < 7) return DOW[d.getDay()] + ' này, ' + hm;
    return DOW[d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1);
  }
  // ---------- giờ học, giờ nghỉ (giống WINDOWS trong worker/index.js) ----------
  // 22:00–7:00 là giờ ngủ: không nhắc, không giục học. Shime chỉ nhắc trong các khung giờ vàng dưới đây.
  //   Ngày đi học (T2–T7, cấp 2 học cả thứ Bảy): ban ngày ở trường, chiều có hôm học có hôm không, nên chỉ
  //   nhắc nhẹ buổi tối 19:30–21:30, xong còn nửa tiếng thư giãn trước khi ngủ.
  //   Tối bận học thêm (chọn trong Cài đặt): nhắc sớm hơn, 17:30–18:30, để tối không bị làm phiền.
  //   Chủ nhật: sáng 8:30–11:00, chiều 15:00–17:30, tối 19:30–21:30; trưa để nghỉ.
  // Câu đến hạn ngoài khung thì chờ tới đầu khung kế tiếp mới báo (vài tiếng chậm hơn không làm quên bài,
  // ngủ một giấc còn giúp não cất bài vào trí nhớ lâu dài).
  const HM = (h, m) => h * 60 + (m || 0);
  const SLEEP_FROM = HM(22), SLEEP_TO = HM(7);
  const WINDOWS = {
    school: [[HM(19, 30), HM(21, 30)]],
    busy: [[HM(17, 30), HM(18, 30)]],
    sunday: [[HM(8, 30), HM(11)], [HM(15), HM(17, 30)], [HM(19, 30), HM(21, 30)]],
  };
  const busyDays = () => (Array.isArray(S.settings.busy) ? S.settings.busy : []);
  const windowsOn = (d) => (d.getDay() === 0 ? WINDOWS.sunday : busyDays().includes(d.getDay()) ? WINDOWS.busy : WINDOWS.school);
  const minsOf = (d) => d.getHours() * 60 + d.getMinutes();
  const isNight = (t) => { const m = minsOf(new Date(t || now())); return m >= SLEEP_FROM || m < SLEEP_TO; };
  const fmtHM = (m) => Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
  // Lúc Shime sẽ báo: lúc câu đến hạn (FSRS), nếu rơi ngoài khung giờ vàng thì dời tới đầu khung kế tiếp.
  function notifyAt(due) {
    const t = Math.max(due, now());
    const start = new Date(t); start.setHours(0, 0, 0, 0);
    for (let k = 0; k < 8; k++) {
      const day = new Date(start); day.setDate(start.getDate() + k);
      for (const [a, b] of windowsOn(day)) {
        const from = new Date(day).setHours(0, a, 0, 0), to = new Date(day).setHours(0, b, 0, 0);
        if (t < to) return Math.max(t, from);
      }
    }
    return t;
  }
  const nextLine = (nd) => S.settings.remindOn ? 'Đến lúc đó Shime sẽ tự báo em.' : 'Bật “Nhắc ôn bài” trong Cài đặt để Shime báo đúng lúc.';
  function examDays() {
    const ex = S.settings.exams[SID];
    if (!ex) return null;
    const e = new Date(ex + 'T00:00:00');
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return Math.round((e - t) / F.DAY);
  }

  // ---------- khung trang ----------
  const root = $('#app');
  const tabbar = (on) => `<nav class="tabbar" aria-label="Chuyển trang">
      <a href="#/" class="${on === 'home' ? 'on' : ''}">${icon('home')}<span>Hôm nay</span></a>
      <a href="#/thu-vien" class="${on === 'lib' ? 'on' : ''}">${icon('book')}<span>Thư viện</span></a>
      <a href="#/cai-dat" class="${on === 'set' ? 'on' : ''}">${icon('gear')}<span>Cài đặt</span></a>
    </nav>`;
  const logo = `<div class="brand"><span class="mark">${icon('sprout', 20, 2.4)}</span>shime</div>`;
  const themeBtn = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    return `<button class="icon-btn" data-act="theme" aria-label="${dark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}">${icon(dark ? 'sun' : 'moon')}</button>`;
  };
  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg; document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
  function mount(html) {
    root.innerHTML = `<div class="view">${html}</div>`;
    window.scrollTo(0, 0);
  }

  // ---------- công thức (LaTeX, KaTeX) ----------
  // Trong câu hỏi viết công thức giữa $…$ (cùng dòng) hoặc $$…$$ (dòng riêng). Hoá học dùng \ce{…}, ví dụ $\ce{2H2 + O2 -> 2H2O}$.
  // KaTeX chỉ tải khi trang có công thức, nên các môn không có công thức vẫn nhẹ như cũ.
  const MATH = /\$|\\\(|\\\[/;
  const MATH_OPTS = {
    delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }],
    throwOnError: false, ignoredClasses: ['katex', 'no-math'],
  };
  let katexReady = null;
  function loadKatex() {
    if (katexReady) return katexReady;
    const add = (tag, attrs) => new Promise((ok, no) => { const el = document.createElement(tag); Object.assign(el, attrs); el.onload = ok; el.onerror = no; document.head.appendChild(el); });
    const P = '/vendor/katex/', V = '?v=0.19.1';
    katexReady = Promise.all([add('link', { rel: 'stylesheet', href: P + 'katex.min.css' + V }), add('script', { src: P + 'katex.min.js' + V })])
      .then(() => Promise.all([add('script', { src: P + 'mhchem.min.js' + V }), add('script', { src: P + 'auto-render.min.js' + V })]))
      .catch((e) => { katexReady = null; throw e; });
    return katexReady;
  }
  const mathQueue = new Set();
  let mathFrame = 0;
  function typeset(el) {
    if (!el || !MATH.test(el.textContent)) return;
    mathQueue.add(el);
    if (mathFrame) return;
    mathFrame = requestAnimationFrame(async () => {
      mathFrame = 0;
      const els = [...mathQueue]; mathQueue.clear();
      try { await loadKatex(); } catch (e) { return; } // mất mạng lần đầu: để nguyên chữ
      for (const x of els) if (x.isConnected) window.renderMathInElement(x, MATH_OPTS);
    });
  }
  // Mọi nội dung mới gắn vào trang (câu hỏi, đáp án, lời giải, thư viện) đều được dựng công thức.
  new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && !n.closest('.katex')) typeset(n); })
    .observe(document.body, { childList: true, subtree: true });

  // Ban đêm (22:00–7:00) không giục học: báo nhẹ nhàng là để mai, vẫn cho học nếu em muốn.
  function nightCard(n, href) {
    const at = whenText(notifyAt(now() + 60000));
    const morning = minsOf(new Date()) < SLEEP_TO;
    const later = S.settings.remindOn ? `Shime sẽ nhắc em ${at}.` : `Để ${morning ? 'tối' : 'mai'} ôn tiếp nhé.`;
    return `<section class="today calm night">
      <span class="deco">${icon(morning ? 'sun' : 'moon', 130, 1.4)}</span>
      <div class="eyebrow muted">${morning ? 'Còn sớm mà' : 'Giờ nghỉ rồi'}</div>
      <h2>${morning ? 'Chưa cần ôn đâu em' : 'Đi ngủ thôi em!'}</h2>
      <p class="muted">${n ? `${n} câu cần ôn cứ để ${morning ? 'sau' : 'mai'}, không quên đâu. ` : ''}${morning
        ? 'Buổi sáng em cứ ăn sáng, chuẩn bị đi học thong thả.'
        : 'Ngủ đủ giấc giúp não cất bài hôm nay vào trí nhớ lâu dài.'} ${n ? later : ''}</p>
      <div class="btn-row"><a class="btn line" href="${href}">${n ? 'Vẫn ôn một chút' : 'Vẫn muốn học'}</a></div>
    </section>`;
  }

  // ---------- Trang một môn ----------
  function viewHome() {
    const due = dueIds();
    const fresh = D.topics.find((t) => unlocked(t.id) && !started(t.id));
    const days = examDays();
    let today;
    if (isNight()) today = nightCard(due.length, base() + (due.length ? '/hoc/on-tap' : '/hoc/on-truoc'));
    else if (due.length) {
      const names = [...new Set(due.map((id) => TOPIC[Q[id].t].name))];
      today = `<section class="today">
        <span class="deco">${icon('spark', 130, 1.4)}</span>
        <div class="eyebrow">Hôm nay</div>
        <h2>Có ${due.length} câu cần ôn lại</h2>
        <p>${esc(names.slice(0, 3).join(' · '))}${names.length > 3 ? '…' : ''}</p>
        <a class="btn" href="${base()}/hoc/on-tap">Ôn ngay ${icon('arrow', 18, 2.4)}</a>
      </section>`;
    } else if (fresh && newToday() >= NEW_PER_DAY) {
      today = `<section class="today calm">
        <div class="eyebrow muted">Hôm nay học nhiều rồi</div>
        <h2>Em đã học ${newToday()} câu mới hôm nay</h2>
        <p class="muted">Não cần nghỉ để ghi nhớ những gì vừa học. Mai học tiếp phần “${esc(fresh.name)}” nhé. Nếu vẫn muốn học thì cứ bấm.</p>
        <div class="btn-row">
          <a class="btn" href="${base()}/hoc/on-truoc">Ôn lại câu cũ ${icon('arrow', 18, 2.4)}</a>
          <a class="btn line" href="${base()}/phan/${fresh.id}">Vẫn học phần mới</a>
        </div>
      </section>`;
    } else if (fresh) {
      const firstTime = !ORDER.some((id) => card(id));
      today = `<section class="today">
        <span class="deco">${icon(fresh.icon, 130, 1.4)}</span>
        <div class="eyebrow">${firstTime ? 'Bắt đầu thôi' : 'Phần tiếp theo'}</div>
        <h2>${esc(fresh.name)}</h2>
        <p>${fresh.lesson ? 'Đọc bài học ngắn' : 'Đọc mẹo nhanh trong một phút'} rồi làm ${byTopic(fresh.id).length} câu.</p>
        <div class="btn-row">
          <a class="btn" href="${base()}/phan/${fresh.id}">Học phần này ${icon('arrow', 18, 2.4)}</a>
          ${D.path ? '' : `<a class="btn line" href="${base()}/hoc/tat-ca">Làm cả môn</a>`}
        </div>
      </section>`;
    } else {
      const nd = nextDue();
      today = `<section class="today calm">
        <div class="eyebrow muted">Chưa đến lúc ôn lại</div>
        <h2>${nd ? 'Lần ôn tới: ' + whenText(notifyAt(nd)) : 'Em đã học hết các phần'}</h2>
        <p class="muted">${nd ? nextLine(nd) + ' ' : ''}Muốn học thêm thì cứ làm tiếp nhé.</p>
        <div class="btn-row">
          <a class="btn" href="${base()}/hoc/on-truoc">Ôn trước ${icon('arrow', 18, 2.4)}</a>
          <a class="btn line" href="${base()}/hoc/tat-ca">Làm cả môn</a>
        </div>
      </section>`;
    }

    const chips = [];
    // Ngày thi: bấm vào chip để chọn ngày (ô chọn ngày nằm trong suốt đè lên chip).
    const examText = days === null || days < 0 ? 'Đặt ngày thi' : days === 0 ? 'Hôm nay thi, cố lên!' : 'Còn ' + days + ' ngày đến kì thi';
    chips.push(`<label class="chip exam-chip">${icon('bell', 15)}<span>${examText}</span><input type="date" id="exam" value="${esc(S.settings.exams[SID] || '')}" aria-label="Ngày thi môn ${esc(D.name)}"></label>`);

    const garden = ORDER.map((id) => `<i class="dot l${lvl(id)}" title="Câu ${Q[id].n}"></i>`).join('');
    let stage = '';
    const topics = D.topics.map((t) => {
      const head = t.stage && t.stage !== stage ? `<div class="stage-title">${esc(stage = t.stage)}</div>` : '';
      if (!unlocked(t.id)) {
        return `${head}<div class="topic locked" aria-disabled="true">
        <span class="ico">${icon('lock', 22)}</span>
        <span class="body"><span class="name">${esc(t.name)}</span><span class="lvl" style="display:block">${esc(lockedNote(t.id))}</span></span></div>`;
      }
      const info = topicInfo(t.id);
      return `${head}<a class="topic ${info.due && !isNight() ? 'due' : ''}" href="${base()}/phan/${t.id}">
        <span class="ico">${icon(t.icon, 24)}</span>
        <span class="body"><span class="name">${esc(t.name)}</span>
          <span class="lvl" style="display:block">${info.word}</span>
          <span class="bar">${info.lv.map((l) => `<i class="l${l}"></i>`).join('')}</span></span>
        <span class="go">${icon('arrow', 18)}</span></a>`;
    }).join('');

    mount(`<div class="app">
      <header class="top"><a class="icon-btn" href="#/" aria-label="Các môn học">${icon('back')}</a>${themeBtn()}</header>
      <div class="hello subj-hello"><span class="subj-ico">${icon(D.icon || 'book', 26)}</span><div><small>${esc(D.term || 'Môn học')}</small><h1>${esc(D.name)}</h1></div></div>
      <div class="chip-row">${chips.join('')}</div>
      ${today}
      <div class="section-title"><h2>Vườn kiến thức</h2><span>${ORDER.length} câu</span></div>
      <div class="garden"><div class="dots">${garden}</div>
        <div class="legend"><span><i style="background:var(--lv0)"></i>Chưa học</span><span><i style="background:var(--lv1)"></i>Đang học</span><span><i style="background:var(--lv2)"></i>Khá</span><span><i style="background:var(--lv3)"></i>Chắc</span></div></div>
      <div class="section-title"><h2>Các phần</h2><span>${D.topics.length} phần</span></div>
      <div class="topics">${topics}</div>
    </div>${tabbar('home')}`);
  }

  // ---------- Các môn của em (trang chủ) ----------
  // Tóm tắt một môn mà không đổi môn đang mở.
  function subjectSummary(sid) {
    const keep = SID;
    useSubject(sid);
    const lv = ORDER.map(lvl);
    const due = dueIds().length;
    const startedAny = lv.some((x) => x > 0);
    const avg = lv.reduce((a, b) => a + b, 0) / lv.length;
    const word = !startedAny ? 'Chưa bắt đầu' : due ? due + ' câu cần ôn' : avg < 1.2 ? 'Mới làm quen' : avg < 2 ? 'Đang tiến bộ' : avg < 2.7 ? 'Khá rồi' : 'Giỏi';
    const out = { sid, d: SUBJ[sid], lv, due, word, days: examDays(), nd: nextDue() };
    if (keep) useSubject(keep);
    return out;
  }
  function viewOverview() {
    // "Bài trên lớp" lên đầu: bài thầy vừa giảng nên làm khi còn nhớ.
    const list = mySubjects().map(subjectSummary).sort((x, y) => !!y.d.lop - !!x.d.lop);
    const totalDue = list.reduce((a, x) => a + x.due, 0);
    // Buổi mới nhất thầy gửi trong 10 ngày qua mà em chưa làm câu nào.
    const newLop = (() => {
      for (const x of list.filter((y) => y.d.lop)) {
        const t = x.d.topics.find((tp) => Date.now() - (tp.at || 0) < 10 * 86400000 && !x.d.questions.some((q) => q.t === tp.id && S.cards[x.sid + ':' + q.id]));
        if (t) return { sid: x.sid, t, n: x.d.questions.filter((q) => q.t === t.id).length };
      }
      return null;
    })();
    const date = new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' });
    const hour = new Date().getHours();
    const greet = hour < 11 ? 'Chào buổi sáng' : hour < 14 ? 'Chào buổi trưa' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    let today = '';
    if (newLop && !isNight()) {
      today = `<section class="today">
        <span class="deco">${icon(newLop.t.icon || 'ruler', 130, 1.4)}</span>
        <div class="eyebrow">Thầy vừa gửi bài</div>
        <h2>${esc(newLop.t.name)}</h2>
        <p>${newLop.n} câu của buổi ${esc((newLop.t.date || '').split('-').reverse().slice(0, 2).join('/'))}. Làm ngay khi còn nhớ bài là nhớ lâu nhất.${totalDue ? ` Sau đó ôn ${totalDue} câu đến hạn nhé.` : ''}</p>
        <a class="btn" href="#/mon/${newLop.sid}/phan/${newLop.t.id}">Làm ngay ${icon('arrow', 18, 2.4)}</a>
      </section>`;
    } else if (list.length && isNight()) {
      const top = list.slice().sort((a, b) => b.due - a.due)[0];
      today = nightCard(totalDue, '#/mon/' + top.sid + (totalDue ? '/hoc/on-tap' : ''));
    } else if (totalDue) {
      const top = list.filter((x) => x.due).sort((a, b) => b.due - a.due);
      today = `<section class="today">
        <span class="deco">${icon('spark', 130, 1.4)}</span>
        <div class="eyebrow">Hôm nay</div>
        <h2>Có ${totalDue} câu cần ôn lại</h2>
        <p>${top.map((x) => esc(x.d.short)).join(' · ')}</p>
        <a class="btn" href="#/mon/${top[0].sid}/hoc/on-tap">Ôn ${esc(top[0].d.short)} ngay ${icon('arrow', 18, 2.4)}</a>
      </section>`;
    } else if (list.length) {
      const nds = list.map((x) => x.nd).filter(Boolean);
      const fresh = list.find((x) => !x.lv.some((l) => l > 0));
      today = fresh
        ? `<section class="today"><span class="deco">${icon(fresh.d.icon || 'book', 130, 1.4)}</span><div class="eyebrow">Bắt đầu thôi</div><h2>${esc(fresh.d.name)}</h2><p>${fresh.d.questions.length} câu, chia thành ${fresh.d.topics.length} phần nhỏ.</p><a class="btn" href="#/mon/${fresh.sid}">Vào học ${icon('arrow', 18, 2.4)}</a></section>`
        : (() => {
          const pick = list.find((x) => x.sid === S.lastSubject) || list[0];
          return `<section class="today calm"><div class="eyebrow muted">Chưa đến lúc ôn lại</div>
            <h2>${nds.length ? 'Lần ôn tới: ' + whenText(notifyAt(Math.min(...nds))) : 'Em đã học hết các phần'}</h2>
            <p class="muted">${nds.length ? nextLine() + ' ' : ''}Muốn học thêm thì cứ ôn trước, không sao cả.</p>
            <div class="btn-row"><a class="btn" href="#/mon/${pick.sid}/hoc/on-truoc">Ôn trước ${esc(pick.d.short)} ${icon('arrow', 18, 2.4)}</a>
            <a class="btn line" href="#/mon/${pick.sid}/hoc/tat-ca">Làm cả môn</a></div></section>`;
        })();
    }
    const install = ios && !standalone && !S.hideInstall ? `<div class="note">${icon('plus', 22)}<div><b>Thêm Shime vào màn hình chính</b>Để Shime nhắc em ôn bài đúng lúc. Bấm ${icon('share', 14)} Chia sẻ → “Thêm vào MH chính”.</div><button data-act="hide-install" aria-label="Ẩn">${icon('x', 18)}</button></div>` : '';
    const night = isNight();
    const cards = list.map((x) => `<a class="subject ${x.due && !night ? 'due' : ''}" href="#/mon/${x.sid}">
        <span class="ico">${icon(x.d.icon || 'book', 28)}</span>
        <span class="body"><span class="name">${esc(x.d.name)}</span>
          <span class="lvl">${esc(night && x.due ? x.due + ' câu để mai ôn' : x.word)}${x.days !== null && x.days >= 0 ? ' · thi ' + (x.days === 0 ? 'hôm nay' : 'sau ' + x.days + ' ngày') : ''}</span>
          <span class="mini">${x.lv.map((l) => `<i class="l${l}"></i>`).join('')}</span></span>
        <span class="go">${icon('arrow', 18)}</span></a>`).join('');
    mount(`<div class="app">
      <header class="top">${logo}${themeBtn()}</header>
      <div class="hello"><small>${esc(date)}</small><h1>${greet}${S.name ? ', ' + esc(S.name) : ''}!</h1></div>
      ${today}
      ${install}
      <div class="section-title"><h2>Môn học của em</h2><span>${list.length} môn</span></div>
      <div class="subjects">${cards}
        ${!allowed().length ? `<div class="subject add"><span class="ico">${icon('clock', 26)}</span><span class="body"><span class="name">Chờ thầy giao môn</span><span class="lvl">Thầy giao môn xong, mở lại Shime là thấy</span></span></div>`
          : mySubjects().length < allowed().length ? `<a class="subject add" href="#/them-mon"><span class="ico">${icon('plus', 26)}</span><span class="body"><span class="name">Thêm môn học</span><span class="lvl">Chọn môn em muốn ôn thêm</span></span></a>` : ''}
      </div>
    </div>${tabbar('home')}`);
  }
  function viewAddSubject() {
    const mine = mySubjects();
    const rows = allowed().map((sid) => {
      const d = SUBJ[sid], on = mine.includes(sid);
      return `<div class="row"><span class="subj-ico sm">${icon(d.icon || 'book', 22)}</span><div class="lab"><b>${esc(d.name)}</b><span>${esc(d.term || '')} · ${d.questions.length} câu</span></div>
        <button class="btn ${on ? 'line' : ''}" style="height:40px;padding:0 16px" data-act="${on ? 'drop-subject' : 'add-subject'}" data-sid="${sid}">${on ? 'Bỏ ra' : 'Thêm'}</button></div>`;
    }).join('');
    mount(`<div class="app">
      <header class="top"><a class="icon-btn" href="#/" aria-label="Quay lại">${icon('back')}</a>${themeBtn()}</header>
      <div class="hello"><h1>Thêm môn học</h1></div>
      ${rows ? `<div class="group">${rows}</div>` : ''}
      <div class="note" style="background:var(--acc-soft)">${icon('book', 22)}<div><b>${rows ? 'Chưa thấy môn em cần?' : 'Thầy chưa giao môn nào'}</b>${rows ? 'Nhờ thầy giao thêm môn cho em nhé.' : 'Khi thầy giao môn, môn đó sẽ tự hiện ở đây.'} Bỏ một môn ra thì tiến độ vẫn được giữ.</div></div>
    </div>${tabbar('home')}`);
  }

  // ---------- Giới thiệu phần: mẹo nhanh ----------
  function viewIntro(tid) {
    const t = TOPIC[tid];
    if (!t) return go(base());
    if (!unlocked(tid)) { toast(lockedNote(tid)); return go(base()); }
    const info = topicInfo(tid);
    mount(`<div class="app intro">
      <header class="top"><a class="icon-btn" href="${base()}" aria-label="Về môn học">${icon('back')}</a>${themeBtn()}</header>
      <div class="ico-big">${icon(t.icon, 36, 1.8)}</div>
      <h1>${esc(t.name)}</h1>
      <p class="sub">${info.ids.length} câu · ${info.word}</p>
      ${t.book ? `<p class="lesson-src">${icon('book', 16)}<span>${esc(t.book)}</span></p>` : ''}
      ${t.lesson ? `<div class="lesson">${t.lesson}</div><h2 class="tips-title">Ghi nhớ</h2>` : ''}
      ${t.tips && t.tips.length ? `<ul class="tips">${t.tips.map((x, i) => `<li><span class="n">${i + 1}</span><span>${esc(x)}</span></li>`).join('')}</ul>` : ''}
      ${t.imagine ? `<div class="imagine"><b>${icon('eye', 16)}Tưởng tượng nhanh</b><p>${esc(t.imagine)}</p></div>` : ''}
      <div class="sticky-cta"><div class="inner">
        <a class="btn soft" href="#/thu-vien?m=${SID}&p=${tid}" aria-label="Xem các câu của phần này">${icon('book')}</a>
        <a class="btn block" href="${base()}/hoc/${tid}">Bắt đầu ${icon('arrow', 18, 2.4)}</a>
      </div></div>
    </div>`);
    S.seen[tid] = true; persist();
  }

  // ---------- Làm bài ----------
  let ses = null;
  function startSession(mode) {
    let ids, title;
    if (mode === 'on-tap') {
      ids = dueIds().slice(0, BREAK_EVERY);
      title = 'Ôn tập hôm nay';
      if (!ids.length) ids = weakest(8);
    } else if (mode === 'on-truoc') {
      // Ôn trước: những câu sắp đến hạn nhất (FSRS vẫn tính đúng khi ôn sớm).
      ids = ORDER.filter((id) => card(id) && card(id).reps).sort((a, b) => card(a).due - card(b).due).slice(0, 10);
      title = 'Ôn trước';
      if (!ids.length) ids = openIds().slice(0, 10);
    } else if (mode === 'tat-ca') {
      ids = openIds(); title = D.path ? 'Các phần đã mở' : 'Cả môn ' + (D.short || D.name);
    } else if (mode === 'cau-yeu') {
      ids = weakest(8); title = 'Luyện câu khó';
      if (!ids.length) ids = shuffle(openIds()).slice(0, 8);
    } else if (TOPIC[mode]) {
      if (!unlocked(mode)) { toast(lockedNote(mode)); return go(base()); }
      const all = byTopic(mode);
      const due = shuffle(all.filter(isDue));
      const neu = all.filter((id) => !card(id) || !card(id).reps);
      const rest = shuffle(all.filter((id) => !due.includes(id) && !neu.includes(id))).sort((a, b) => lvl(a) - lvl(b));
      ids = [...due, ...neu, ...rest];
      title = TOPIC[mode].name;
    } else if (Q[mode]) {
      if (!unlocked(Q[mode].t)) return go(base());
      ids = [mode]; title = 'Luyện một câu';
    } else return go(base());
    ses = { mode, title, queue: ids.slice(), total: ids.length, cleared: new Set(), first: {}, idx: 0, cur: null, night: isNight(), open: D.topics.filter((t) => unlocked(t.id)).map((t) => t.id) };
    nextQuestion();
  }

  // ---------- các dạng câu ----------
  // Theo đề thi hiện hành (THPT từ 2025, ĐGTD Bách khoa):
  //   one   chọn 1 đáp án:      o: [...], a: 1
  //   multi chọn nhiều đáp án:  o: [...], a: [0, 2]        (đúng đủ, không thừa mới tính đúng)
  //   tf    đúng/sai từng ý:    tf: [['ý a', true], ['ý b', false], ...]
  //   short trả lời ngắn:       ans: '2,5' hoặc ['2,5', '5/2'], tol: 0.01 (sai số cho phép), unit: 'J'
  //   drop  kéo thả vào chỗ trống: drop: 'câu có {0} và {1}', o: [thẻ...], a: [chỉ số thẻ cho {0}, cho {1}]
  //   match ghép đôi:           pairs: [['trái', 'phải'], ...]
  // Câu nào dựa vào một đoạn thông tin chung (đồ thị, bảng số liệu, thí nghiệm) thì ghi ctx: 'mã', nội dung ở môn: ctx: { mã: { title, html } }.
  // fixed: true giữ nguyên thứ tự phương án (khi có "Cả A và B").
  const LET = 'ABCDEFGH';
  const kindOf = (q) => (q.pairs ? 'match' : q.tf ? 'tf' : q.drop ? 'drop' : q.ans !== undefined ? 'short' : Array.isArray(q.a) ? 'multi' : 'one');
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  function ctxBox(c, open) {
    if (!c) return '';
    return `<details class="q-ctx" ${open ? 'open' : ''}><summary>${icon('book', 16)}<span>${esc(c.title || 'Thông tin')}</span></summary><div class="ctx-body">${c.html}</div></details>`;
  }
  function nextQuestion() {
    if (!ses) return go(base());
    if (ses.idx >= ses.queue.length) return viewDone();
    const id = ses.queue[ses.idx];
    const q = Q[id];
    const kind = kindOf(q);
    const n = q.o ? q.o.length : 0;
    ses.cur = { id, kind, order: q.fixed ? range(n) : shuffle(range(n)), hint: false, out: -1, t0: performance.now(), hidden: 0, hiddenAt: 0, answered: false };
    if (q.pairs) Object.assign(ses.cur, { slots: q.pairs.map(() => -1), pool: shuffle(q.pairs.map((_, i) => i)), sel: 0, fixed: [] });
    if (kind === 'drop') Object.assign(ses.cur, { slots: q.a.map(() => -1), pool: ses.cur.order, sel: 0, fixed: [] });
    if (kind === 'tf') Object.assign(ses.cur, { tf: q.tf.map(() => null), fixed: [] });
    if (kind === 'multi') ses.cur.picked = new Set();
    // Cùng đoạn thông tin với câu trước thì thu gọn lại cho đỡ phải cuộn.
    const ctxOpen = q.ctx && ses.lastCtx !== q.ctx;
    ses.lastCtx = q.ctx || null;
    const numeric = kind === 'short' && [].concat(q.ans).every((x) => !isNaN(num(x)));
    const neg = kind === 'short' && [].concat(q.ans).some((x) => String(x).trim().startsWith('-'));
    const body = {
      match: '<div id="match" class="match"></div>',
      drop: '<div id="drop" class="match drop"></div>',
      tf: '<div id="tf" class="tf"></div>',
      short: `<form id="short" class="short" autocomplete="off"><div class="short-row"><input class="field" name="v" inputmode="${numeric && !neg ? 'decimal' : 'text'}" enterkeyhint="done" placeholder="${numeric ? 'Nhập số, ví dụ 2,5' : 'Nhập đáp án'}" aria-label="Đáp án">${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ''}</div><button class="btn block" type="submit">Kiểm tra</button></form>`,
      multi: `<div class="pick-note">Chọn <b>tất cả</b> đáp án đúng</div><div class="choices multi">${ses.cur.order.map((oi, k) => `<button class="choice" data-k="${k}" data-oi="${oi}" aria-pressed="false"><span class="k">${LET[k]}</span><span>${esc(q.o[oi])}</span></button>`).join('')}</div><button class="btn block m-check" data-act="multi-check" disabled>Kiểm tra</button>`,
      one: `<div class="choices">${ses.cur.order.map((oi, k) => `<button class="choice" data-k="${k}" data-oi="${oi}"><span class="k">${LET[k]}</span><span>${esc(q.o[oi])}</span></button>`).join('')}</div>`,
    }[kind];
    const lines = q.q.split('\n');
    const stem = lines.length > 2 ? lines[0] : q.q.replace(/\n/g, ' ');
    const list = lines.length > 2 ? lines.slice(1, -1) : [];
    const ask = lines.length > 2 ? lines[lines.length - 1] : '';
    const pct = Math.round(ses.cleared.size / ses.total * 100);
    const t = TOPIC[q.t];
    mount(`<div class="app" id="quiz" data-q="${id}">
      <div class="quiz-top">
        <a class="icon-btn" href="${base()}" aria-label="Dừng lại">${icon('x')}</a>
        <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
        <button class="hint-btn" data-act="hint">${icon('bulb', 18)}Gợi ý</button>
      </div>
      <div class="q-topic">${icon(t.icon, 15)}${esc(t.name)}${kind === 'tf' ? '<span class="q-kind">Đúng / Sai</span>' : kind === 'short' ? '<span class="q-kind">Trả lời ngắn</span>' : kind === 'drop' ? '<span class="q-kind">Kéo thả</span>' : kind === 'multi' ? '<span class="q-kind">Nhiều đáp án</span>' : ''}</div>
      ${q.ctx ? ctxBox(D.ctx && D.ctx[q.ctx], ctxOpen) : ''}
      <div class="q-text">${esc(stem)}</div>
      ${q.img ? `<img class="q-img" src="${esc(q.img)}" alt="">` : ''}
      ${list.length ? `<div class="q-list">${list.map((l) => `<div>${esc(l)}</div>`).join('')}</div>` : ''}
      ${ask ? `<div class="q-ask">${esc(ask)}</div>` : ''}
      <div id="hint"></div>
      ${body}
    </div>`);
    if (kind === 'match') renderMatch();
    if (kind === 'drop') renderDrop();
    if (kind === 'tf') renderTF();
    // thanh tiến độ chạy tới vị trí hiện tại cho mượt
    requestAnimationFrame(() => { const b = $('.progress i'); if (b) b.style.width = pct + '%'; });
  }

  function showHint() {
    const c = ses && ses.cur;
    if (!c || c.answered || c.hint) return;
    const q = Q[c.id];
    c.hint = true;
    $('#hint').innerHTML = q.hint ? `<div class="hint-box">${icon('bulb', 20)}<span>${esc(q.hint)}</span></div>` : '';
    $('[data-act="hint"]').disabled = true;
    if (c.kind === 'match' || c.kind === 'drop') { // gợi ý: điền sẵn một chỗ đúng
      const want = (r) => (c.kind === 'match' ? r : q.a[r]);
      const i = c.slots.findIndex((j, r) => j !== want(r));
      if (i >= 0) { const o = c.slots.indexOf(want(i)); if (o >= 0) c.slots[o] = -1; c.slots[i] = want(i); c.fixed.push(i); }
      return rerender();
    }
    if (c.kind === 'tf') { // gợi ý: cho sẵn đáp án một ý
      const i = q.tf.findIndex(([, v], r) => c.tf[r] !== v);
      if (i >= 0) { c.tf[i] = q.tf[i][1]; c.fixed.push(i); }
      return renderTF();
    }
    if (c.kind === 'short') return;
    const right = [].concat(q.a);
    const wrong = range(q.o.length).filter((i) => !right.includes(i));
    if (!wrong.length) return;
    c.out = wrong[Math.floor(Math.random() * wrong.length)];
    const el = $(`.choice[data-oi="${c.out}"]`);
    if (el) { el.classList.add('out'); el.classList.remove('on'); }
    if (c.picked) { c.picked.delete(c.order.indexOf(c.out)); multiSync(); }
  }

  // Tự chấm điểm FSRS: sai → Quên; đúng nhưng xem gợi ý hoặc nghĩ lâu → Khó; bình thường → Được; nhanh và chắc → Dễ.
  const qWords = (q) => [q.q, q.drop || '', ...(q.pairs ? q.pairs.flat() : []), ...(q.tf ? q.tf.map((x) => x[0]) : []), ...(q.o || [])].join(' ');
  // Thời gian "bình thường" để làm một câu; công thức tính theo độ dài đã bỏ lệnh LaTeX.
  function expected(q) {
    const k = kindOf(q);
    const len = qWords(q).replace(/\\[a-zA-Z]+|[{}$^_\\]/g, '').length;
    if (k === 'one') return 5000 + len * 55;
    const extra = { match: (q.pairs || []).length * 1500, drop: (q.a || []).length * 1500, tf: 4000 + (q.tf || []).length * 2500, short: 20000, multi: 4000 }[k];
    return 6000 + len * 45 + extra + (q.ctx ? 15000 : 0);
  }
  function grade(q, ok, ms, hint, isNew) {
    if (!ok) return 1;
    if (hint) return 2;
    const e = expected(q);
    if (ms > e * 1.7) return 2;
    if (!isNew && ms < e * 0.45) return 4;
    return 3;
  }

  // Có ngày thi: câu nào hẹn ôn sau ngày thi thì kéo về tối hôm trước ngày thi để ôn lần cuối.
  // Có ngày thi: câu chưa chắc mà hẹn sau kì thi thì kéo về 1–3 ngày trước thi (rải ra, không dồn một tối).
  // Câu đã chắc thì để nguyên, không bắt ôn thêm.
  function capForExam(c, id) {
    const ex = S.settings.exams[SID];
    if (!c || !ex || F.mastered(c)) return;
    let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const latest = new Date(ex + 'T17:00:00').getTime() - (1 + (h % 3)) * F.DAY;
    if (latest > now() + 12 * 3600000 && c.due > latest) c.due = latest;
  }

  function answer(k) {
    const c = ses && ses.cur;
    if (!c || c.answered || c.kind !== 'one' || !(k in c.order)) return;
    const q = Q[c.id];
    const ok = c.order[k] === q.a;
    settle(ok);
    const right = c.order.indexOf(q.a);
    $(`.choice[data-k="${right}"]`).classList.add('right');
    if (!ok) $(`.choice[data-k="${k}"]`).classList.add('wrong');
    feedback(ok, ok ? '' : `Đáp án đúng: <b>${LET[right]}. ${esc(q.o[q.a])}</b><br>`);
  }

  // ----- chọn nhiều đáp án: đúng đủ, không thừa mới tính đúng (như đề ĐGTD) -----
  function multiPick(k) {
    const c = ses && ses.cur;
    if (!c || c.answered || c.kind !== 'multi' || !(k in c.order) || c.order[k] === c.out) return;
    if (c.picked.has(k)) c.picked.delete(k); else c.picked.add(k);
    multiSync();
  }
  function multiSync() {
    const c = ses.cur;
    $$('#quiz .choice').forEach((b) => { const on = c.picked.has(Number(b.dataset.k)); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const btn = $('[data-act="multi-check"]'); if (btn) btn.disabled = !c.picked.size;
  }
  function multiCheck() {
    const c = ses && ses.cur;
    if (!c || c.answered || c.kind !== 'multi' || !c.picked.size) return;
    const q = Q[c.id], want = new Set(q.a);
    const got = [...c.picked].map((k) => c.order[k]);
    const ok = got.length === want.size && got.every((x) => want.has(x));
    settle(ok);
    $$('#quiz .choice').forEach((b) => {
      const k = Number(b.dataset.k), oi = c.order[k];
      if (want.has(oi)) b.classList.add('right', ...(c.picked.has(k) ? [] : ['missed']));
      else if (c.picked.has(k)) b.classList.add('wrong');
    });
    const btn = $('[data-act="multi-check"]'); if (btn) btn.remove();
    const keys = c.order.map((oi, k) => (want.has(oi) ? LET[k] : '')).filter(Boolean).join(', ');
    feedback(ok, ok ? '' : `Đáp án đúng: <b>${keys}</b><br>`);
  }

  // ----- đúng/sai từng ý -----
  // Đề THPT: đúng 1 ý 0,1đ; 2 ý 0,25đ; 3 ý 0,5đ; 4 ý 1đ. Đề ĐGTD: phải đúng hết. Shime tính đúng khi đúng hết, có báo số ý đúng.
  const TF_POINTS = [0, 0.1, 0.25, 0.5, 1];
  function renderTF() {
    const c = ses.cur, q = Q[c.id], el = $('#tf');
    if (!el) return;
    const done = c.answered;
    el.innerHTML = q.tf.map(([st, v], i) => {
      const pick = c.tf[i], fixed = c.fixed.includes(i);
      const cls = done ? (pick === v ? 'right' : 'wrong') : fixed ? 'fixed' : '';
      return `<div class="tf-row ${cls}"><div class="tf-s"><b>${'abcdefgh'[i]})</b> ${esc(st)}</div>
        <div class="tf-btns">${[true, false].map((b) => `<button class="tf-b ${pick === b ? 'on' : ''} ${done && v === b ? 'key' : ''}" data-act="tf" data-i="${i}" data-v="${b ? 1 : 0}" ${done || fixed ? 'disabled' : ''} aria-pressed="${pick === b}">${b ? 'Đúng' : 'Sai'}</button>`).join('')}</div></div>`;
    }).join('') + (done ? '' : `<button class="btn block m-check" data-act="tf-check" ${c.tf.includes(null) ? 'disabled' : ''}>Kiểm tra</button>`);
  }
  function tfPick(i, v) {
    const c = ses && ses.cur;
    if (!c || c.answered || c.kind !== 'tf' || c.fixed.includes(i)) return;
    c.tf[i] = c.tf[i] === v ? null : v;
    const row = $$('#tf .tf-row')[i];
    if (row) $$('.tf-b', row).forEach((b) => { const on = c.tf[i] === (b.dataset.v === '1'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const btn = $('[data-act="tf-check"]'); if (btn) btn.disabled = c.tf.includes(null);
  }
  function tfCheck() {
    const c = ses && ses.cur;
    if (!c || c.answered || c.kind !== 'tf' || c.tf.includes(null)) return;
    const q = Q[c.id];
    const good = q.tf.filter(([, v], i) => c.tf[i] === v).length, all = q.tf.length;
    const ok = good === all;
    settle(ok);
    renderTF();
    const pts = all === 4 ? ` (đề THPT tính ${String(TF_POINTS[good]).replace('.', ',')} điểm)` : '';
    const bad = q.tf.map(([, v], i) => (c.tf[i] === v ? '' : `<b>${'abcdefgh'[i]})</b> ${v ? 'Đúng' : 'Sai'}`)).filter(Boolean);
    feedback(ok, ok ? '' : `<span class="fix">Em đúng ${good}/${all} ý${pts}. Sửa lại: ${bad.join(' · ')}</span><br>`);
  }

  // ----- trả lời ngắn: số (chấp nhận dấu phẩy hay dấu chấm) hoặc chữ (không phân biệt dấu, hoa thường) -----
  function num(x) {
    const t = String(x).trim().replace(/\s+/g, '').replace(',', '.');
    if (/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)) return Number(t);
    const f = t.match(/^([-+]?\d+)\/(\d+)$/); // phân số 5/2
    return f && Number(f[2]) ? Number(f[1]) / Number(f[2]) : NaN;
  }
  const viNum = (x) => String(x).replace(/(\d)\.(\d)/g, '$1,$2');
  function shortOk(q, v) {
    const y = num(v), plain = (x) => fold(String(x)).replace(/\s+/g, ' ').trim();
    return [].concat(q.ans).some((a) => {
      const x = num(a);
      if (!isNaN(x) && !isNaN(y)) return Math.abs(x - y) <= (q.tol || 0) + 1e-9 * Math.max(1, Math.abs(x));
      return plain(a) === plain(v);
    });
  }
  function shortCheck() {
    const c = ses && ses.cur;
    if (!c || c.answered || c.kind !== 'short') return;
    const q = Q[c.id], inp = $('#short [name=v]');
    if (!inp.value.trim()) return inp.focus();
    const ok = shortOk(q, inp.value);
    settle(ok);
    inp.disabled = true; inp.blur();
    $('#short').classList.add(ok ? 'right' : 'wrong');
    const b = $('#short button'); if (b) b.remove();
    feedback(ok, ok ? '' : `Đáp án: <b>${esc(viNum([].concat(q.ans)[0]))}${q.unit ? ' ' + esc(q.unit) : ''}</b><br>`);
  }

  // ----- kéo thả: chạm chỗ trống rồi chạm thẻ (như ghép đôi) -----
  const rerender = () => (ses.cur.kind === 'drop' ? renderDrop() : renderMatch());
  function renderDrop() {
    const c = ses.cur, q = Q[c.id], el = $('#drop');
    if (!el) return;
    const done = c.answered, used = new Set(c.slots.filter((j) => j >= 0));
    const text = q.drop.split(/\{(\d+)\}/).map((part, i) => {
      if (i % 2 === 0) return esc(part).replace(/\n/g, '<br>');
      const b = Number(part), j = c.slots[b], fixed = c.fixed.includes(b);
      const cls = done ? (j === q.a[b] ? 'right' : 'wrong') : fixed ? 'fixed' : (b === c.sel && j < 0 ? 'sel' : '');
      return `<button class="d-slot ${cls} ${j >= 0 ? 'full' : ''}" data-act="m-slot" data-i="${b}" ${done || fixed ? 'disabled' : ''}>${j >= 0 ? esc(q.o[j]) : '<span class="d-gap">' + (b + 1) + '</span>'}</button>`;
    }).join('');
    el.innerHTML = `<div class="d-text">${text}</div>` + (done ? '' : `<div class="m-dock">${used.size < c.slots.length
      ? `<div class="m-pool">${c.pool.filter((j) => !used.has(j)).map((j) => `<button class="m-chip" data-act="m-chip" data-j="${j}">${esc(q.o[j])}</button>`).join('')}</div>`
      : `<button class="btn block m-check" data-act="m-check">Kiểm tra</button>`}</div>`);
  }
  function dropCheck() {
    const c = ses.cur, q = Q[c.id];
    const bad = c.slots.map((j, b) => (j === q.a[b] ? -1 : b)).filter((b) => b >= 0);
    settle(!bad.length);
    renderDrop();
    feedback(!bad.length, bad.length ? `<span class="fix">Điền đúng là:<br>${q.a.map((j, b) => `(${b + 1}) <b>${esc(q.o[j])}</b>`).join('<br>')}</span><br>` : '');
  }
  // Ghi kết quả một câu: chấm FSRS, lưu, cập nhật hàng đợi của buổi học.
  function settle(ok) {
    const c = ses.cur, q = Q[c.id];
    c.answered = true;
    const ms = Math.min(performance.now() - c.t0 - c.hidden, expected(q) * 4);
    const firstTime = !(c.id in ses.first);
    const before = card(c.id);
    const isNew = !before || !before.reps;
    const g = grade(q, ok, ms, c.hint, isNew);
    if (firstTime) {
      ses.first[c.id] = g;
      S.cards[key(c.id)] = F.review(before, g);
    } else if (ok) {
      // làm lại đúng sau khi sai: ghi nhận như một lần ôn ngắn, câu sẽ quay lại vào ngày mai
      S.cards[key(c.id)] = F.review(before, c.hint ? 2 : 3);
    }
    capForExam(S.cards[key(c.id)], c.id);
    ses.count = (ses.count || 0) + 1;
    S.log.push({ q: key(c.id), ok, g, ms: Math.round(ms), h: c.hint, at: now() });
    if (S.log.length > 600) S.log = S.log.slice(-600);
    S.updatedAt = now();
    persist();
    clearTimeout(syncTimer); syncTimer = setTimeout(sync, SYNC_EVERY);

    $('#quiz').classList.add('locked');
    if (ok) ses.cleared.add(c.id);
    else {
      // Sai thì hỏi lại sau 2–3 câu khác (hoặc ngay cuối nếu sắp hết).
      const at = Math.min(ses.queue.length, ses.idx + 3);
      ses.queue.splice(at, 0, c.id);
    }
    const pct = Math.round(ses.cleared.size / ses.total * 100);
    $('.progress i').style.width = pct + '%';
    if (navigator.vibrate) navigator.vibrate(ok ? 12 : [20, 40, 20]);
  }
  function feedback(ok, fix) {
    const q = Q[ses.cur.id];

    const praise = ['Đúng rồi!', 'Chuẩn luôn!', 'Giỏi quá!', 'Chính xác!'];
    const fb = document.createElement('div');
    fb.className = 'feedback ' + (ok ? 'ok' : 'no');
    fb.innerHTML = `<div class="inner">
      <h3>${icon(ok ? 'check' : 'x', 24, 2.6)}${ok ? praise[Math.floor(Math.random() * praise.length)] : 'Chưa đúng rồi'}</h3>
      <p>${fix}${q.why ? esc(q.why) : ''}</p>${q.whyImg ? `<img class="q-img why-img" src="${esc(q.whyImg)}" alt="Lời giải của thầy">` : ''}
      ${ok ? '' : '<div class="again">Câu này sẽ quay lại sau vài câu nữa.</div>'}
      <button class="btn block" data-act="next">${ses.idx + 1 >= ses.queue.length ? 'Xem kết quả' : 'Tiếp tục'}</button></div>`;
    document.body.appendChild(fb);
    setTimeout(() => { const b = $('[data-act="next"]', fb); b && b.focus({ preventScroll: true }); }, 50);
  }

  // ---------- câu ghép đôi ----------
  // Mỗi dòng bên trái có một ô trống; các thẻ đáp án xáo trộn nằm bên dưới. Chạm thẻ để điền vào ô đang chọn,
  // chạm ô đã điền để gỡ ra. Điền đủ thì bấm Kiểm tra. Đúng hết mới tính là đúng.
  function renderMatch() {
    const c = ses.cur, q = Q[c.id], el = $('#match');
    if (!el) return;
    const used = new Set(c.slots.filter((j) => j >= 0));
    const done = c.answered;
    el.innerHTML = `<div class="m-rows">${q.pairs.map(([l], i) => {
      const j = c.slots[i];
      const st = done ? (j === i ? 'right' : 'wrong') : (c.fixed.includes(i) ? 'fixed' : (i === c.sel && j < 0 ? 'sel' : ''));
      return `<button class="m-row ${st}" data-act="m-slot" data-i="${i}" ${done || c.fixed.includes(i) ? 'disabled' : ''}>
        <span class="m-l">${esc(l)}</span>
        <span class="m-r ${j >= 0 ? 'full' : ''}">${j >= 0 ? esc(q.pairs[j][1]) : (i === c.sel ? 'Chọn thẻ bên dưới' : '…')}</span></button>`;
    }).join('')}</div>
    ${done ? '' : `<div class="m-dock">${used.size < q.pairs.length ? `<div class="m-pool">${c.pool.filter((j) => !used.has(j)).map((j) => `<button class="m-chip" data-act="m-chip" data-j="${j}">${esc(q.pairs[j][1])}</button>`).join('')}</div>`
      : `<button class="btn block m-check" data-act="m-check">Kiểm tra</button>`}</div>`}`;
  }
  function matchSlot(i) {
    const c = ses && ses.cur;
    if (!c || c.answered || c.fixed.includes(i)) return;
    if (c.slots[i] >= 0) c.slots[i] = -1;
    c.sel = i;
    rerender();
  }
  function matchChip(j) {
    const c = ses && ses.cur;
    if (!c || c.answered) return;
    let i = c.slots[c.sel] < 0 ? c.sel : c.slots.indexOf(-1);
    if (i < 0) return;
    c.slots[i] = j;
    const n = c.slots.length;
    for (let s = 1; s <= n; s++) { const r = (i + s) % n; if (c.slots[r] < 0) { c.sel = r; break; } }
    rerender();
  }
  function matchCheck() {
    const c = ses && ses.cur;
    if (!c || c.answered || !c.slots || c.slots.some((j) => j < 0)) return;
    if (c.kind === 'drop') return dropCheck();
    const q = Q[c.id];
    const bad = c.slots.map((j, i) => (j === i ? -1 : i)).filter((i) => i >= 0);
    settle(!bad.length);
    renderMatch();
    feedback(!bad.length, bad.length ? `<span class="fix">Ghép đúng là:<br>${bad.map((i) => `<b>${esc(q.pairs[i][0])}</b> → ${esc(q.pairs[i][1])}`).join('<br>')}</span>` : '');
  }

  function next() {
    const fb = $('.feedback'); if (fb) fb.remove();
    if (!ses) return;
    ses.idx += 1;
    if (ses.idx < ses.queue.length && !ses.night && isNight()) { ses.night = true; return viewBreak(true); }
    if (ses.count && ses.count % BREAK_EVERY === 0 && ses.breakAt !== ses.count && ses.idx < ses.queue.length) return viewBreak();
    nextQuestion();
  }
  // Não chỉ tiếp thu được một lượng có hạn: cứ 15 câu mời nghỉ vài phút.
  function viewBreak(bedtime) {
    ses.breakAt = ses.count;
    clearTimeout(syncTimer); sync();
    if (bedtime) return mount(`<div class="app done">
      <div class="badge">${icon('moon', 56, 2.2)}</div>
      <h1>Đã ${fmtHM(minsOf(new Date()))} rồi</h1>
      <p class="sub">Muộn rồi, em đi ngủ thôi. Những câu đã làm được lưu lại hết, câu còn lại mai Shime nhắc em ôn tiếp.</p>
      <div style="display:grid;gap:10px">
        <button class="btn block" data-act="stop">Đi ngủ thôi</button>
        <button class="btn block line" data-act="resume">Làm nốt mấy câu</button>
      </div>
    </div>`);
    mount(`<div class="app done">
      <div class="badge">${icon('sun', 56, 2.2)}</div>
      <h1>Nghỉ giải lao nhé!</h1>
      <p class="sub">Em vừa làm ${ses.count} câu rồi. Đứng dậy uống nước, nhìn ra xa vài phút cho não kịp ghi nhớ, rồi quay lại làm tiếp.</p>
      <div style="display:grid;gap:10px">
        <button class="btn block" data-act="resume">Em nghỉ xong rồi, làm tiếp</button>
        <button class="btn block line" data-act="stop">Để lúc khác</button>
      </div>
    </div>`);
  }

  function viewDone() {
    const s = ses;
    clearTimeout(syncTimer); sync();
    const ids = Object.keys(s.first);
    const sure = ids.filter((id) => s.first[id] >= 3);
    const weak = ids.filter((id) => s.first[id] <= 2);
    const nd = nextDue();
    const stopped = s.idx < s.queue.length; // dừng giữa chừng ở màn nghỉ giải lao
    const all = ids.length && !weak.length && !stopped;
    const opened = D.topics.filter((t) => unlocked(t.id) && !(s.open || []).includes(t.id));
    sync();
    ses = null;
    const colors = ['var(--acc)', 'var(--lv1)', 'var(--lv2)', 'var(--bad)', 'var(--ok)'];
    const conf = all ? `<span class="confetti">${Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2, r = 80 + Math.random() * 50;
      return `<i style="background:${colors[i % 5]};--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px;--r:${Math.random() * 360}deg"></i>`;
    }).join('')}</span>` : '';
    mount(`<div class="app done">
      <div class="badge">${icon(all ? 'check' : 'sprout', 56, 2.4)}${conf}</div>
      <h1>${stopped ? 'Tạm dừng ở đây nhé!' : all ? 'Tuyệt vời, làm chắc hết!' : 'Xong phần ôn rồi!'}</h1>
      <p class="sub">${esc(s.title)}. ${weak.length ? 'Mấy câu dưới đây Shime sẽ cho em gặp lại sau khi nghỉ.' : 'Giờ nghỉ một chút để não ghi nhớ nhé.'}</p>
      <div class="result-row">
        <div><b>${icon('check', 18)} Làm chắc</b><span>${sure.length} câu</span></div>
        <div><b>${icon('sprout', 18)} Cần ôn thêm</b><span>${weak.length} câu</span></div>
      </div>
      ${nd ? `<div class="next-time">${icon('bell', 24)}<div><b>Lần ôn tới: ${whenText(notifyAt(nd))}</b><div class="muted" style="font-size:14px">${nextLine()}</div></div></div>` : ''}
      ${opened.length ? `<a class="unlock-card" href="${base()}/phan/${opened[0].id}">${icon('spark', 26)}<div><b>Đã mở phần mới!</b><span>${esc(opened[0].name)}</span></div>${icon('arrow', 18)}</a>` : ''}
      ${weak.length ? `<div class="review-list">${weak.slice(0, 6).map((id) => `<div>${esc(Q[id].q.split('\n')[0])}</div>`).join('')}</div>` : ''}
      <div style="display:grid;gap:10px">
        <a class="btn block" href="${base()}">Học tiếp</a>
        ${weak.length ? `<a class="btn block line" href="${base()}/hoc/cau-yeu">Luyện lại câu khó</a>` : ''}
      </div>
    </div>`);
  }

  // ---------- Thư viện ----------
  let libQuery = '', libTopic = 'all';
  const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  function viewLib(params) {
    const want = params.get('m') || S.lastSubject || mySubjects()[0] || ALL_SUBJECTS[0];
    if (want !== SID) libTopic = 'all';
    useSubject(SUBJ[want] ? want : ALL_SUBJECTS[0]);
    if (params.get('p')) libTopic = params.get('p');
    const subs = mySubjects();
    mount(`<div class="app">
      <header class="top"><div class="brand">Thư viện câu hỏi</div>${themeBtn()}</header>
      ${subs.length > 1 ? `<div class="seg subj-seg">${subs.map((x) => `<a href="#/thu-vien?m=${x}" class="${x === SID ? 'on' : ''}">${esc(SUBJ[x].short)}</a>`).join('')}</div>` : ''}
      <label class="search">${icon('search', 20)}<span class="sr">Tìm câu hỏi</span><input id="q" type="search" placeholder="Tìm: oxygen, tế bào, nhiệt kế…" value="${esc(libQuery)}" autocomplete="off"></label>
      <div class="filter" id="filter">
        <button class="chip ${libTopic === 'all' ? 'on' : ''}" data-t="all">Tất cả</button>
        ${D.topics.filter((t) => unlocked(t.id)).map((t) => `<button class="chip ${libTopic === t.id ? 'on' : ''}" data-t="${t.id}">${esc(t.name)}</button>`).join('')}
      </div>
      <div class="lib" id="lib"></div>
    </div>${tabbar('lib')}`);
    renderLib();
    const on = $('#filter .chip.on'); if (on && libTopic !== 'all') on.scrollIntoView({ inline: 'center', block: 'nearest' });
    $('#q').addEventListener('input', (e) => { libQuery = e.target.value; renderLib(); });
  }
  function hl(text, words) {
    let out = esc(text);
    if (!words.length) return out;
    // tô sáng phần khớp (so sánh không dấu)
    const f = fold(text);
    const marks = [];
    for (const w of words) { let i = f.indexOf(w); while (i >= 0) { marks.push([i, i + w.length]); i = f.indexOf(w, i + w.length); } }
    if (!marks.length) return out;
    marks.sort((a, b) => a[0] - b[0]);
    let res = '', p = 0;
    for (const [a, b] of marks) { if (a < p) continue; res += esc(text.slice(p, a)) + '<mark>' + esc(text.slice(a, b)) + '</mark>'; p = b; }
    return res + esc(text.slice(p));
  }
  function renderLib() {
    const words = fold(libQuery.trim()).split(/\s+/).filter(Boolean);
    const list = D.questions.filter((q) => unlocked(q.t) && (libTopic === 'all' || q.t === libTopic) && words.every((w) => fold(qWords(q)).includes(w)));
    const el = $('#lib');
    if (!list.length) { el.innerHTML = `<div class="empty">Không tìm thấy câu nào.</div>`; return; }
    el.innerHTML = list.map((q) => `<div class="lib-item" data-id="${q.id}">
      <button data-act="open">
        <span class="num">${Q[q.id].n}</span>
        <span class="qt"><span class="clip">${hl(q.q, words)}</span></span>
        <span class="lv l${lvl(q.id)}" title="Mức nắm bài"></span>
      </button></div>`).join('') + (libTopic !== 'all' ? `<a class="btn block" style="margin-top:6px" href="#/mon/${SID}/hoc/${libTopic}">Luyện phần này</a>` : '');
  }
  // Đáp án của một câu, để xem trong thư viện.
  function answerList(q) {
    const k = kindOf(q);
    if (k === 'match') return q.pairs.map(([l, r]) => `<div class="opt ans"><b>•</b><span>${esc(l)} → ${esc(r)}</span></div>`).join('');
    if (k === 'tf') return q.tf.map(([st, v], i) => `<div class="opt"><b>${'abcdefgh'[i]})</b><span>${esc(st)} <em class="tf-key ${v ? 'yes' : 'no'}">${v ? 'Đúng' : 'Sai'}</em></span></div>`).join('');
    if (k === 'short') return `<div class="opt ans"><b>=</b><span>${esc(viNum([].concat(q.ans)[0]))}${q.unit ? ' ' + esc(q.unit) : ''}</span></div>`;
    if (k === 'drop') return `<div class="opt ans"><b>•</b><span>${q.drop.split(/\{(\d+)\}/).map((p, i) => (i % 2 ? `<u>${esc(q.o[q.a[Number(p)]])}</u>` : esc(p))).join('')}</span></div>`;
    const right = [].concat(q.a);
    return q.o.map((o, i) => `<div class="opt ${right.includes(i) ? 'ans' : ''}"><b>${LET[i]}</b><span>${esc(o)}</span></div>`).join('');
  }
  function toggleLib(item) {
    const q = Q[item.dataset.id];
    if (item.classList.toggle('open')) {
      const d = document.createElement('div');
      d.className = 'lib-detail';
      d.innerHTML = (q.ctx ? ctxBox(D.ctx && D.ctx[q.ctx], false) : '') + answerList(q)
        + (q.why ? `<div class="why"><b>Vì sao:</b> ${esc(q.why)}</div>` : '') + (q.whyImg ? `<img class="q-img" src="${esc(q.whyImg)}" alt="Lời giải của thầy">` : '')
        + `<a class="btn soft" href="#/mon/${SID}/hoc/${q.id}" style="height:44px">Luyện câu này</a>`;
      item.appendChild(d);
    } else {
      const d = $('.lib-detail', item); d && d.remove();
    }
  }

  // ---------- Cài đặt ----------
  function pushState() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return ios && !standalone ? 'install' : 'unsupported';
    if (Notification.permission === 'denied') return 'denied';
    return Notification.permission === 'granted' && S.settings.remindOn ? 'on' : 'off';
  }
  function viewSettings() {
    const st = S.settings;
    const ps = pushState();
    const pushNote = {
      install: 'Trên iPhone, cần thêm Shime vào màn hình chính rồi mở từ đó mới bật được.',
      unsupported: 'Trình duyệt này chưa hỗ trợ thông báo.',
      denied: 'Em đã chặn thông báo. Mở Cài đặt của máy → Thông báo → Shime để bật lại.',
      on: 'Câu nào sắp quên, Shime nhắc nhẹ vào buổi tối (19:30–21:30); Chủ nhật thêm buổi sáng, buổi chiều. Ban ngày đi học và từ 22:00 đến 7:00 không báo.',
      off: 'Shime tự tính lúc em sắp quên và báo đúng lúc đó.',
    }[ps];
    mount(`<div class="app">
      <header class="top"><div class="brand">Cài đặt</div></header>
      <div class="group">
        <div class="row"><div class="lab"><b>Nền</b></div>
          <div class="seg" id="theme">${[['light', 'Sáng'], ['dark', 'Tối'], ['auto', 'Tự động']].map(([v, l]) => `<button data-v="${v}" class="${st.theme === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        <div class="row"><div class="lab"><b>Màu chủ đạo</b></div>
          <div class="swatches" id="accent">${[['la', '#2f7d5b', 'Lá'], ['cam', '#d4652a', 'Cam'], ['bien', '#2c64c4', 'Biển'], ['man', '#a8456a', 'Mận']].map(([v, c, l]) => `<button data-v="${v}" class="${st.accent === v ? 'on' : ''}" style="background:${c}" aria-label="${l}"></button>`).join('')}</div></div>
      </div>
      <div class="group">
        <div class="row"><div class="lab"><b>Nhắc ôn bài</b><span>${pushNote}</span></div>
          <button class="switch ${ps === 'on' ? 'on' : ''}" id="push" role="switch" aria-checked="${ps === 'on'}" aria-label="Nhắc ôn bài" ${ps === 'unsupported' || ps === 'install' ? 'disabled style="opacity:.4"' : ''}></button></div>
        <div class="row col"><div class="lab"><b>Tối bận học thêm</b><span>Những tối này Shime nhắc sớm hơn (17:30–18:30) để không làm phiền giờ học thêm.</span></div>
          <div class="days">${[1, 2, 3, 4, 5, 6].map((d) => `<button data-act="busy-day" data-d="${d}" class="${busyDays().includes(d) ? 'on' : ''}" aria-pressed="${busyDays().includes(d)}">${['', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d]}</button>`).join('')}</div></div>
        ${ps === 'on' ? `<div class="row"><div class="lab push-status" id="push-status">Đang kiểm tra với máy chủ…</div></div>` : ''}
        ${ps === 'on' ? `<div class="row"><div class="lab"><b>Thử thông báo</b></div><button class="btn soft" style="height:40px" data-act="test-push">Gửi thử</button></div>` : ''}
      </div>
      ${isTeacher() ? `<a class="group teacher-link" href="#/thay"><div class="row"><span class="subj-ico sm">${icon('gear', 22)}</span><div class="lab"><b>Quản lý học sinh</b><span>Cấp tài khoản, giao môn, xem tiến độ, đặt lại mã</span></div>${icon('arrow', 18)}</div></a>` : ''}
      <div class="group">
        <div class="row"><div class="lab"><b>Đang học với tên ${esc(S.name)}</b><span>${S.syncedAt ? 'Đã lưu lên mạng lúc ' + new Date(S.syncedAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' }) : 'Chưa lưu lên mạng (đang mất mạng?)'}</span></div><button class="btn soft" style="height:40px" data-act="logout">Đăng xuất</button></div>
        <div class="row"><div class="lab"><span>Sang máy khác, nhập đúng tên và mã bí mật là học tiếp được.</span></div></div>
      </div>
      <div class="group">
        <div class="row"><div class="lab"><b>Cài lên màn hình chính</b>
          <ol class="steps">${ios ? '<li>Mở bằng <b>Safari</b>, bấm nút Chia sẻ (ô vuông có mũi tên).</li><li>Chọn <b>Thêm vào MH chính</b> → Thêm.</li><li>Mở Shime từ biểu tượng mới, vào đây bật <b>Nhắc ôn bài</b>.</li>' : '<li>Mở bằng <b>Chrome</b>, bấm menu ⋮.</li><li>Chọn <b>Thêm vào màn hình chính</b> / <b>Cài đặt ứng dụng</b>.</li><li>Mở Shime từ biểu tượng mới, bật <b>Nhắc ôn bài</b>.</li>'}</ol></div></div>
      </div>
      <div class="group">
        <div class="row"><div class="lab"><b>Làm lại từ đầu</b><span>Xoá toàn bộ tiến độ đã học</span></div><button class="btn line" style="height:40px;color:var(--bad)" data-act="reset">Xoá</button></div>
      </div>
      <p class="muted" style="text-align:center;font-size:13px">Shime · ${mySubjects().map((x) => esc(SUBJ[x].short)).join(' · ')}</p>
    </div>${tabbar('set')}`);
    if (ps === 'on') pushStatus();
  }
  // ---------- Quản lý học sinh (chỉ thầy) ----------
  // Thầy cấp tên cho từng bạn và giao môn; bạn đó vào lần đầu bằng tên này rồi tự đặt mã bí mật.
  let people = null;
  const adminCall = async (body) => {
    const r = await fetch(API + '/admin/' + S.id, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || r.status);
    return j;
  };
  async function viewTeacher(reload) {
    if (!isTeacher()) return go('#/cai-dat');
    if (!people || reload !== false) {
      mount(`<div class="app"><header class="top"><a class="icon-btn" href="#/cai-dat" aria-label="Quay lại">${icon('back')}</a><div class="brand">Học sinh</div></header><p class="muted">Đang tải…</p></div>`);
      try { [people, bridgeKeys] = await Promise.all([adminCall({ action: 'list' }), adminCall({ action: 'bridge-list' }).then((j) => j.keys).catch(() => null)]); } catch (e) { toast('Chưa tải được: ' + e.message); return; }
    }
    const when = (t) => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' });
    const cards = people.people.map((p) => {
      const study = !p.active ? 'Chưa vào lần nào. Bạn ấy gõ đúng tên này rồi tự đặt mã bí mật.'
        : p.studied ? `Học lần cuối ${when(p.savedAt)} · đã làm ${p.studied} câu, chắc ${p.sure} câu${p.due ? ` · <b class="warn">${p.due} câu đến hạn</b>` : ''}` : 'Đã kích hoạt, chưa học câu nào.';
      const noti = !p.active ? '' : !p.remindOn ? 'Thông báo: <b class="warn">chưa bật</b>'
        : !p.devices ? 'Thông báo: <b class="warn">đã bật nhưng máy chủ chưa có máy nào</b> (mở app trên điện thoại để đăng ký lại)'
        : `Thông báo: ${p.devices} máy${p.lastPush ? ` · lần gửi ${when(p.lastPush.at)} ${p.lastPush.status >= 200 && p.lastPush.status < 300 ? '<b class="okc">được</b>' : `<b class="warn">lỗi ${p.lastPush.status || 'mạng'}</b>`}` : ''}`;
      // Vì sao máy chủ chưa nhắc lúc này, và lần nhắc gần nhất (tự động hay thầy bấm).
      const why = !p.active ? '' : `Nhắc ôn: ${p.remindAt ? `lần gần nhất ${when(p.remindAt)}${p.remindBy === 'thay' ? ' (thầy bấm)' : ''}` : 'chưa nhắc lần nào'}${p.remindFail ? ` · <b class="warn">gửi lỗi lúc ${when(p.remindFail)}</b>` : ''}${p.why ? ` · bây giờ: ${esc(p.why)}` : ''}`;
      const nudge = p.active && p.devices ? `<details class="t-nudge"><summary>Nhắc ngay</summary>
        <textarea class="field" maxlength="180" rows="3" aria-label="Lời nhắc">${esc(p.hint || '')}</textarea>
        <div class="btn-row"><button class="btn sm" data-act="t-nudge" data-key="${esc(p.key)}">Gửi thông báo</button><span class="t-note">Sửa lời nếu muốn. Không gửi được từ 22:00 đến 7:00.</span></div></details>` : '';
      const subj = p.teacher ? '<div class="t-note">Thầy thấy mọi môn.</div>' : `<div class="t-chips">${ALL_SUBJECTS.filter((sid) => !SUBJ[sid].lop).map((sid) => {
        const on = p.subjects ? p.subjects.includes(sid) : true;
        return `<button class="chip ${on ? 'on' : ''}" data-act="t-chip" data-key="${esc(p.key)}" data-sid="${sid}" aria-pressed="${on}">${esc(SUBJ[sid].short)}</button>`;
      }).join('')}</div>${p.listed ? '' : '<div class="t-note">Tài khoản cũ, đang thấy mọi môn. Bấm một môn để bắt đầu giao môn riêng.</div>'}`;
      const lop = p.lop ? `<div class="t-line">Bài trên lớp: ${p.lop.l} buổi, ${p.lop.n} câu · gửi lần cuối ${when(p.lop.at)} · <a href="#/mon/${p.lop.sid}">xem trước</a></div>` : '';
      const acts = p.teacher ? '' : `<div class="btn-row">${p.active ? `<a class="btn soft sm" href="#/thay/bao-cao/${encodeURIComponent(p.key)}">Báo cáo</a><button class="btn soft sm" data-act="t-pin" data-key="${esc(p.key)}">Đặt lại mã</button>` : ''}
        <button class="btn line sm danger" data-act="t-del" data-key="${esc(p.key)}" data-active="${p.active ? 1 : 0}">${p.active ? 'Xoá tài khoản' : 'Bỏ cấp'}</button></div>`;
      return `<div class="group t-card"><div class="t-head"><b>${esc(p.name)}</b>${p.teacher ? '<span class="tag">Thầy</span>' : ''}</div>
        <div class="t-line">${study}</div>${noti ? `<div class="t-line">${noti}</div>` : ''}${why ? `<div class="t-line">${why}</div>` : ''}${lop}${nudge}${subj}${acts}</div>`;
    }).join('');
    mount(`<div class="app">
      <header class="top"><a class="icon-btn" href="#/cai-dat" aria-label="Quay lại">${icon('back')}</a><div class="brand">Học sinh</div><button class="btn soft sm" data-act="t-reload">Tải lại</button></header>
      ${people.keyOk ? '' : '<div class="note" style="background:var(--bad-soft)"><div><b>Khoá thông báo trên máy chủ bị sai</b>Mọi thông báo sẽ bị từ chối. Cần cài lại secret VAPID_JWK.</div></div>'}
      <form class="group t-add" id="t-add" autocomplete="off">
        <label><span>Cấp tài khoản cho học sinh mới</span><input class="field" name="name" placeholder="Tên đăng nhập, ví dụ: Long" maxlength="30" required></label>
        <button class="btn" type="submit">Cấp</button>
        <p class="muted">Giao môn ở thẻ của bạn đó bên dưới. Bạn ấy mở Shime, gõ đúng tên này (không cần dấu) và tự đặt mã 4 số.</p>
      </form>
      ${cards}
      ${bridgeBox(when)}
    </div>${tabbar('set')}`);
  }
  // Khoá cầu nối: MathBoard dùng khoá này để gửi "Bài trên lớp". Khoá chỉ hiện đúng một lần lúc tạo.
  let bridgeKeys = null, bridgeToken = '';
  function bridgeBox(when) {
    if (!bridgeKeys) return '';
    return `<section class="group t-card" id="t-bridge">
      <div class="t-head"><b>Kết nối MathBoard</b></div>
      <div class="t-line">Dạy xong trên MathBoard, gửi vài câu của buổi đó thẳng vào mục <b>Bài trên lớp</b> trong Shime của học sinh. Trong MathBoard nhập địa chỉ <b>${esc(location.origin)}</b> và một khoá dưới đây.</div>
      ${bridgeToken ? `<div class="t-token"><code id="t-token">${esc(bridgeToken)}</code><button class="btn sm" data-act="t-key-copy">Chép</button></div>
        <div class="t-note"><b class="warn">Khoá chỉ hiện một lần.</b> Chép ngay vào MathBoard. Không gửi khoá cho học sinh.</div>` : ''}
      ${bridgeKeys.map((k) => `<div class="t-line t-key"><span>${icon('lock', 15)} <b>${esc(k.label)}</b> · tạo ${when(k.at)} · ${k.used ? 'dùng lần cuối ' + when(k.used) : 'chưa dùng'}</span>
        <button class="btn line sm danger" data-act="t-key-del" data-id="${esc(k.id)}">Thu hồi</button></div>`).join('') || '<div class="t-note">Chưa có khoá nào.</div>'}
      <div class="btn-row"><button class="btn soft sm" data-act="t-key-new">Tạo khoá mới</button></div>
    </section>`;
  }
  async function bridgeAct(a) {
    try {
      if (a.dataset.act === 't-key-new') {
        const label = prompt('Đặt tên cho khoá (để nhận ra máy nào đang dùng)', 'MathBoard máy nhà');
        if (label === null) return;
        const j = await adminCall({ action: 'bridge-new', label });
        bridgeToken = j.token;
      } else if (a.dataset.act === 't-key-del') {
        if (!confirm('Thu hồi khoá này? MathBoard đang dùng khoá này sẽ không gửi bài được nữa.')) return;
        await adminCall({ action: 'bridge-del', id: a.dataset.id });
        bridgeToken = '';
      } else if (a.dataset.act === 't-key-copy') {
        await navigator.clipboard.writeText(bridgeToken).then(() => toast('Đã chép khoá'), () => toast('Chưa chép được, hãy bôi đen rồi chép tay'));
        return;
      }
      bridgeKeys = (await adminCall({ action: 'bridge-list' })).keys;
      viewTeacher(false);
      const box = $('#t-bridge'); if (box) box.scrollIntoView({ block: 'center' });
    } catch (e) { toast('Chưa làm được: ' + e.message); }
  }

  // ---------- Báo cáo học tập (gửi phụ huynh) ----------
  // Số liệu từ máy chủ (worker/lop.js → report): cùng một báo cáo MathBoard lấy qua /api/bridge/report.
  let report = null;
  const dm = (t) => { const d = new Date(t); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0'); };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  function reportText(r) {
    const p = r.period, n = r.now, lines = [];
    lines.push(`Báo cáo học tập của ${r.student.name} (${dm(r.from)}–${dm(r.to)}):`);
    if (!p.tries) lines.push(`- ${r.days} ngày qua em chưa ôn bài trên Shime.`);
    else {
      lines.push(`- Học ${p.days}/${r.days} ngày, làm ${p.tries} lượt câu hỏi, đúng ${p.right} (${pct(p.right, p.tries)}%), khoảng ${Math.max(1, p.minutes)} phút.`);
      if (p.hints) lines.push(`- Có ${p.hints} lần em cần xem gợi ý mới làm được.`);
    }
    lines.push(`- Đã nắm chắc ${n.sure}/${n.studied} câu đã học${n.due ? `, còn ${n.due} câu đến hạn ôn lại` : ''}.`);
    for (const l of r.lessons.slice(0, 4)) lines.push(`- Bài trên lớp "${l.title}" (${l.date.split('-').reverse().slice(0, 2).join('/')}): làm ${l.done}/${l.count} câu${l.sure ? `, nắm chắc ${l.sure} câu` : ''}.`);
    const good = r.topics.filter((t) => t.tries >= 3 && t.right / t.tries >= 0.85).slice(0, 3).map((t) => t.name);
    if (good.length) lines.push(`- Làm tốt: ${good.join('; ')}.`);
    if (r.weak.length) lines.push(`- Cần ôn thêm: ${r.weak.join('; ')}.`);
    return lines.join('\n');
  }
  async function viewReport(key, params) {
    if (!isTeacher()) return go('#/cai-dat');
    const days = [7, 14, 30].includes(Number(params.get('d'))) ? Number(params.get('d')) : 7;
    mount(`<div class="app"><header class="top"><a class="icon-btn" href="#/thay" aria-label="Quay lại">${icon('back')}</a><div class="brand">Báo cáo</div></header><p class="muted">Đang tải…</p></div>`);
    try { report = await adminCall({ action: 'report', key, days }); } catch (e) { toast('Chưa tải được: ' + e.message); return; }
    const r = report, p = r.period, n = r.now;
    const tile = (big, small) => `<div class="r-tile"><b>${big}</b><span>${small}</span></div>`;
    mount(`<div class="app report">
      <header class="top"><a class="icon-btn" href="#/thay" aria-label="Quay lại">${icon('back')}</a><div class="brand">Báo cáo</div></header>
      <div class="seg r-days">${[7, 14, 30].map((d) => `<a href="#/thay/bao-cao/${encodeURIComponent(key)}?d=${d}" class="${d === days ? 'on' : ''}">${d} ngày</a>`).join('')}</div>
      <section class="group r-card" id="r-card">
        <div class="r-head">${logo}<div><b>${esc(r.student.name)}</b><span>${dm(r.from)} – ${dm(r.to)}</span></div></div>
        <div class="r-tiles">
          ${tile(p.days + '/' + r.days, 'ngày có ôn bài')}
          ${tile(p.tries ? pct(p.right, p.tries) + '%' : '–', p.tries ? `đúng ${p.right}/${p.tries} lượt` : 'chưa làm câu nào')}
          ${tile(Math.max(p.tries ? 1 : 0, p.minutes) + "'", 'thời gian ôn')}
          ${tile(n.sure + '/' + n.studied, 'câu đã nắm chắc')}
        </div>
        ${r.lessons.length ? `<h3>Bài trên lớp</h3>${r.lessons.map((l) => `<div class="r-row"><span><b>${esc(l.title)}</b> · ${esc(l.date.split('-').reverse().join('/'))}</span>
          <span class="r-q">${l.questions.map((q) => `<i class="${q.sure ? 'sure' : q.done ? (q.wrong ? 'shaky' : 'done') : ''}" title="Câu ${q.n}">${q.n}</i>`).join('')}</span>
          <button class="btn line sm danger" data-act="r-del" data-id="${esc(l.id)}" aria-label="Xoá buổi này">${icon('x', 16)}</button></div>`).join('')}
          <div class="t-note">Ô xanh đậm: đã nắm chắc · xanh nhạt: đã làm đúng · cam: từng làm sai · trắng: chưa làm.</div>` : ''}
        ${r.topics.length ? `<h3>Đã ôn trong ${r.days} ngày</h3>${r.topics.slice(0, 8).map((t) => `<div class="r-bar"><span>${esc(t.name)}</span><i style="--w:${pct(t.right, t.tries)}%"></i><b>${t.right}/${t.tries}</b></div>`).join('')}` : ''}
        ${r.weak.length ? `<h3>Cần ôn thêm</h3><ul class="r-weak">${r.weak.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
        ${n.due ? `<p class="t-note">Hiện có ${n.due} câu đến hạn ôn lại. ${n.remindOn ? 'Em đã bật nhắc ôn.' : '<b class="warn">Em chưa bật nhắc ôn trên điện thoại.</b>'}</p>` : ''}
      </section>
      <section class="group t-card">
        <div class="t-head"><b>Tin nhắn gửi phụ huynh</b></div>
        <textarea class="field r-text" id="r-text" rows="9">${esc(reportText(r))}</textarea>
        <div class="btn-row"><button class="btn" data-act="r-copy">Chép tin nhắn</button></div>
        <div class="t-note">Sửa lại cho hợp giọng của thầy rồi chép sang Zalo. Muốn gửi ảnh thì chụp màn hình thẻ phía trên.</div>
      </section>
    </div>${tabbar('set')}`);
  }
  async function reportAct(a) {
    if (a.dataset.act === 'r-copy') {
      const t = $('#r-text');
      return navigator.clipboard.writeText(t.value).then(() => toast('Đã chép, dán vào Zalo nhé'), () => { t.select(); toast('Bấm giữ để chép'); });
    }
    if (a.dataset.act === 'r-del') {
      const l = report && report.lessons.find((x) => x.id === a.dataset.id);
      if (!l || !confirm(`Xoá buổi "${l.title}" khỏi Bài trên lớp của ${report.student.name}? Tiến độ các câu này cũng không còn hiện.`)) return;
      try { await adminCall({ action: 'lop-del', key: report.student.key, id: l.id }); toast('Đã xoá buổi này'); route(); } catch (e) { toast('Chưa xoá được: ' + e.message); }
    }
  }
  async function teacherAct(a) {
    const k = a.dataset.key, p = people && people.people.find((x) => x.key === k);
    if (!p) return;
    try {
      if (a.dataset.act === 't-chip') {
        const cur = (p.subjects ? p.subjects.slice() : ALL_SUBJECTS.slice()).filter((x) => !x.startsWith('lop-'));
        const sid = a.dataset.sid;
        const list = cur.includes(sid) ? cur.filter((x) => x !== sid) : cur.concat(sid);
        await adminCall({ action: 'save', key: k, name: p.name, subjects: list });
        p.subjects = list; p.listed = true;
        return viewTeacher(false);
      }
      if (a.dataset.act === 't-nudge') {
        const box = a.closest('.t-nudge'), text = box.querySelector('textarea').value.trim();
        a.disabled = true;
        try {
          const j = await adminCall({ action: 'nudge', key: k, text: text === (p.hint || '') ? '' : text });
          toast(j.sent ? `Đã gửi tới ${j.sent}/${j.devices} máy của ${p.name}` : `Chưa tới được máy nào của ${p.name}. Xem dòng Thông báo phía trên.`);
        } finally { a.disabled = false; }
        return viewTeacher();
      }
      if (a.dataset.act === 't-pin') {
        const pin = prompt('Mã bí mật mới cho ' + p.name + ' (4 số). Tiến độ của bạn ấy được giữ nguyên.');
        if (pin === null) return;
        if (!/^[0-9]{4}$/.test(pin.trim())) return toast('Mã gồm đúng 4 chữ số');
        await adminCall({ action: 'pin', key: k, pin: pin.trim() });
        toast('Đã đặt mã mới cho ' + p.name);
        return viewTeacher();
      }
      if (a.dataset.act === 't-del') {
        const active = a.dataset.active === '1';
        if (!confirm(active ? `Xoá hẳn tài khoản ${p.name} và toàn bộ tiến độ? Không lấy lại được.` : `Bỏ cấp tên ${p.name}?`)) return;
        await adminCall({ action: active ? 'delete' : 'remove', key: k });
        return viewTeacher();
      }
    } catch (e) { toast('Chưa làm được: ' + e.message); }
  }
  function touchSettings() { S.settingsAt = now(); S.updatedAt = now(); persist(); applyTheme(); syncSoon(); }

  // ---------- thông báo đẩy ----------
  const b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  async function enablePush() {
    const p = await Notification.requestPermission(); // phải gọi ngay trong lúc chạm (iPhone)
    if (p !== 'granted') { toast('Chưa được phép gửi thông báo'); return false; }
    try {
      await registerPush(true);
      S.settings.remindOn = true; touchSettings(); await sync();
      return true;
    } catch (e) { toast('Chưa bật được thông báo, thử lại sau nhé'); return false; }
  }
  // Đăng ký nhận thông báo cho máy này và báo địa chỉ cho máy chủ. iPhone có lúc tự huỷ đăng ký
  // (Apple trả lời "hết hạn", máy chủ xoá địa chỉ): khi đó đăng ký lại từ đầu.
  const PUSH_AT = 'shime-push-at';
  async function registerPush(force) {
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    const fresh = !sub;
    if (!sub) {
      const cfg = await (await fetch(API + '/config')).json();
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(cfg.vapid) });
    }
    const mark = S.id + '|' + sub.endpoint;
    let last = {};
    try { last = JSON.parse(localStorage.getItem(PUSH_AT) || '{}'); } catch (e) { /* bỏ qua */ }
    // Mỗi máy báo lại tối đa một lần mỗi 12 tiếng (tránh ghi máy chủ quá nhiều), trừ khi mới đăng ký / đổi tài khoản.
    if (!force && !fresh && last.mark === mark && now() - (last.at || 0) < 12 * 3600000) return sub;
    const res = await fetch(API + '/push/' + S.id, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sub: sub.toJSON(), tz: -new Date().getTimezoneOffset() }) });
    if (!res.ok) throw new Error(res.status);
    localStorage.setItem(PUSH_AT, JSON.stringify({ mark, at: now() }));
    return sub;
  }
  // Mã nhận diện máy, giống hash() trong worker/index.js.
  const endpointKey = (e) => { let h = 0x811c9dc5; for (const ch of e) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); };
  // Tình trạng thông báo của máy này, đọc từ máy chủ: đã có địa chỉ chưa, lần gửi gần nhất ra sao.
  async function pushStatus() {
    const el = $('#push-status');
    if (!el) return;
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = reg && reg.pushManager && await reg.pushManager.getSubscription();
      const info = await (await fetch(API + '/push/' + S.id, { cache: 'no-store' })).json();
      const mine = sub && info.devices.find((d) => d.k === endpointKey(sub.endpoint));
      const when = (t) => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' });
      let html;
      if (!info.keyOk) html = `<b class="bad">Máy chủ cài sai khoá thông báo.</b> Báo người lập Shime sửa nhé.`;
      else if (!sub || !mine) html = `<b class="bad">Máy chủ chưa có địa chỉ của máy này.</b> Đang đăng ký lại…`;
      else if (!mine.last) html = `<b class="ok">Máy này đang nhận thông báo.</b> Chưa có lần nhắc nào, bấm “Gửi thử” để kiểm tra.`;
      else if (mine.last.status >= 200 && mine.last.status < 300) html = `<b class="ok">Máy này đang nhận thông báo.</b> Lần gửi gần nhất: ${when(mine.last.at)}.`;
      else html = `<b class="bad">Lần gửi ${when(mine.last.at)} bị lỗi (${mine.last.status}).</b> ${esc(mine.last.why || '')}`;
      el.innerHTML = html + (info.devices.length > 1 ? ` <span>Tài khoản này nhận trên ${info.devices.length} máy.</span>` : '');
      if (info.keyOk && (!sub || !mine) && S.settings.remindOn && Notification.permission === 'granted') {
        await registerPush(true);
        el.innerHTML = '<b class="ok">Đã đăng ký lại máy này.</b> Bấm “Gửi thử” để kiểm tra.';
      }
    } catch (e) { el.textContent = 'Chưa kiểm tra được (đang mất mạng?).'; }
  }
  async function disablePush() {
    S.settings.remindOn = false; touchSettings();
    try {
      const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      const sub = reg && reg.pushManager && await reg.pushManager.getSubscription();
      if (sub) {
        await fetch(API + '/push/' + S.id, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: sub.endpoint }) });
        await sub.unsubscribe();
      }
    } catch (e) { /* bỏ qua */ }
  }

  // ---------- đồng bộ ----------
  // Gộp hai bản: mỗi câu lấy lần làm gần nhất; cài đặt lấy bản sửa sau cùng.
  function merge(a, b) {
    normalize(b);
    const out = Object.assign({}, a);
    out.cards = Object.assign({}, a.cards);
    for (const [id, c] of Object.entries(b.cards || {})) if (!out.cards[id] || (c.last || 0) > (out.cards[id].last || 0)) out.cards[id] = c;
    // "Làm lại từ đầu" trên một máy: bỏ những lần làm trước mốc đó ở mọi máy.
    out.resetAt = Math.max(a.resetAt || 0, b.resetAt || 0);
    for (const [id, c] of Object.entries(out.cards)) if ((c.last || 0) < out.resetAt) delete out.cards[id];
    const seen = new Set(), log = [];
    for (const x of [...(a.log || []), ...(b.log || [])].filter((x) => x.at >= out.resetAt).sort((p, q) => p.at - q.at)) { const k = x.q + x.at; if (!seen.has(k)) { seen.add(k); log.push(x); } }
    out.log = log.slice(-600);
    out.seen = Object.assign({}, b.seen, a.seen);
    if ((b.settingsAt || 0) > (a.settingsAt || 0)) { out.settings = Object.assign({}, a.settings, b.settings); out.settingsAt = b.settingsAt; out.name = b.name || a.name; }
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }
  const payload = () => ({ v: 1, name: S.name, resetAt: S.resetAt || 0, cards: S.cards, log: S.log.slice(-300), seen: S.seen, settings: S.settings, settingsAt: S.settingsAt, updatedAt: S.updatedAt, tz: -new Date().getTimezoneOffset() });
  let syncing = null, syncTimer = 0;
  // Lưu lên mạng gom lại: đang làm bài thì khoảng một phút một lần; làm xong buổi, nghỉ giải lao, chuyển app
  // thì lưu ngay. Không có gì mới so với bản trên mạng thì không ghi (Cloudflare miễn phí giới hạn số lần ghi mỗi ngày).
  const SYNC_EVERY = 60000;
  const stable = (v) => (v && typeof v === 'object' ? (Array.isArray(v) ? '[' + v.map(stable).join(',') + ']'
    : '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}') : JSON.stringify(v === undefined ? null : v));
  const sig = (x) => stable([x.name, x.resetAt || 0, x.cards || {}, (x.log || []).slice(-300).map((l) => l.q + l.at), x.seen || {}, x.settings || {}, x.settingsAt || 0]);
  function syncSoon() { clearTimeout(syncTimer); syncTimer = setTimeout(sync, 1500); }
  async function sync() {
    if (!S.login) return;
    if (syncing) return syncing;
    syncing = (async () => {
      try {
        const r = await fetch(API + '/state/' + S.id, { cache: 'no-store' });
        let remote = null, fresh = false;
        if (r.ok) {
          remote = await r.json();
          try { const dh = r.headers.get('X-Shime-Decks'); if (dh) fresh = await refreshDecks(JSON.parse(dh)); } catch (e) { /* lần sau */ }
          try { applyAccess(JSON.parse(r.headers.get('X-Shime-Subjects') || 'undefined'), r.headers.get('X-Shime-Teacher') === '1'); } catch (e) { /* máy chủ cũ */ }
          S = Object.assign(S, merge(S, remote));
        } else if (r.status === 410) { syncing = null; return gone(); }
        else if (r.status !== 404) throw new Error(r.status);
        const body = payload();
        if (!remote || sig(body) !== sig(normalize(remote))) {
          const w = await fetch(API + '/state/' + S.id, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
          if (w.ok) S.syncedAt = now();
          else if (w.status === 410) { syncing = null; return gone(); }
        } else S.syncedAt = now();
        persist(); applyTheme();
        if (fresh && !ses) setTimeout(route, 0); // thầy vừa gửi bài mới: vẽ lại trang đang xem
      } catch (e) { /* không có mạng: giữ trên máy, lần sau gửi */ }
      syncing = null;
    })();
    return syncing;
  }
  // ---------- đăng nhập: tên + mã bí mật 4 số ----------
  // Máy chủ giữ danh sách tên: tên đã có người dùng thì phải nhập đúng mã, sai mã chỉ báo lỗi,
  // không tạo tài khoản mới. Tên mới thì hỏi lại ngay trên màn hình trước khi tạo.
  function viewLogin() {
    mount(`<div class="app login">
      <header class="top">${logo}${themeBtn()}</header>
      <div class="login-hero">
        <span class="mark-big">${icon('sprout', 44, 2.2)}</span>
        <h1>Chào em!</h1>
        <p>Nhập tên và mã bí mật để Shime nhớ tiến độ của em. Lần sau mở trên điện thoại hay máy tính nào, nhập đúng là học tiếp được.</p>
      </div>
      <form id="login" class="group login-form" autocomplete="off">
        <label><span>Tên của em</span><input class="field" name="name" value="${esc(S.name || '')}" placeholder="Tên thầy đã cấp cho em" maxlength="20" required></label>
        <label><span>Mã bí mật (4 số)</span><input class="field pin" name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="••••" required></label>
        <div id="login-msg" class="login-msg" role="alert" hidden></div>
        <button class="btn block" type="submit">Vào học ${icon('arrow', 18, 2.4)}</button>
      </form>
      <p class="muted" style="font-size:14px;text-align:center">Nhớ kĩ mã này nhé. Quên mã là không mở lại được tiến độ cũ.</p>
    </div>`);
  }
  function loginMsg(html, kind) {
    const m = $('#login-msg');
    if (!m) return;
    m.className = 'login-msg ' + (kind || 'err');
    m.innerHTML = html;
    m.hidden = !html;
  }
  async function login(name, pin, create) {
    const btn = $('#login button[type=submit]');
    btn.disabled = true;
    let r, res;
    try {
      r = await fetch(API + '/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, pin, create: !!create }) });
      res = await r.json();
    } catch (e) {
      btn.disabled = false;
      return loginMsg('Cần có mạng để đăng nhập, em thử lại nhé.');
    }
    btn.disabled = false;
    const pinBox = $('#login [name=pin]');
    if (r.status === 401) {
      pinBox.value = ''; pinBox.focus();
      return loginMsg(`<b>Mã bí mật chưa đúng.</b> ${res.left > 0 ? 'Em còn ' + res.left + ' lần thử.' : ''}
        <span>Nếu tên này là của bạn khác, em thêm lớp vào sau tên, ví dụ “${esc(name)} 6A”.</span>`);
    }
    if (r.status === 423) {
      pinBox.value = '';
      return loginMsg('<b>Nhập sai nhiều lần quá.</b> Em đợi khoảng 15 phút rồi thử lại nhé.');
    }
    if (r.status === 403) {
      return loginMsg(`<b>Tên “${esc(name)}” chưa được thầy cấp.</b> <span>Em hỏi thầy tên đăng nhập của mình nhé, gõ đúng tên thầy cấp (không cần dấu).</span>`);
    }
    if (r.status === 404 && res.invited) {
      return loginMsg(`<b>Chào ${esc(name)}! Lần đầu vào Shime.</b> Mã bí mật em vừa gõ sẽ là mã của em từ giờ. Em nhớ kĩ nhé, đừng cho bạn khác biết.
        <div class="btn-row"><button type="button" class="btn" data-act="login-create">Dùng mã này</button><button type="button" class="btn line" data-act="login-retry">Đổi mã khác</button></div>`, 'ask');
    }
    if (r.status === 404) {
      return loginMsg(`<b>Chưa có ai tên “${esc(name)}”.</b> Em muốn tạo tài khoản mới với mã này không?
        <span>Nếu em đã học ở máy khác rồi thì kiểm tra lại tên nhé.</span>
        <div class="btn-row"><button type="button" class="btn" data-act="login-create">Tạo tài khoản mới</button><button type="button" class="btn line" data-act="login-retry">Nhập lại</button></div>`, 'ask');
    }
    if (!r.ok || !res.id) return loginMsg('Có lỗi xảy ra, em thử lại nhé.');
    const id = res.id, remote = res.state;
    // Tiến độ đã làm trên máy này trước khi đăng nhập được gộp vào luôn.
    const mine = Object.assign({}, S, { id, name: res.display || name, login: true });
    S = remote ? Object.assign(mine, merge(mine, remote), { id, login: true, name: remote.name || name }) : mine;
    S.settingsAt = S.settingsAt || now();
    S.knownSubjects = [];
    clearDecks(); // bộ "Bài trên lớp" của người dùng máy này trước đó
    applyAccess(res.subjects, res.teacher);
    // Tài khoản mới được thầy giao môn: chỉ để các môn thầy giao.
    if (!remote && Array.isArray(res.subjects)) S.settings.subjects = res.subjects.filter((x) => SUBJ[x]);
    persist(); applyTheme();
    await sync();
    toast(remote ? 'Chào mừng em quay lại!' : 'Đã tạo xong, học thôi!');
    go('#/');
  }
  // Thầy đã đặt mã mới hoặc xoá tài khoản: máy này đăng xuất, đăng nhập lại bằng mã mới.
  function gone() {
    const name = S.name;
    S = Object.assign(blank(), { name, settings: Object.assign({}, S.settings, { remindOn: false, subjects: ALL_SUBJECTS.slice(0, 1) }) });
    clearDecks(); persist(); go('#/');
    setTimeout(() => loginMsg('Mã bí mật của em vừa được thầy đổi (hoặc tài khoản đã bị xoá). Nhập mã mới thầy đưa để học tiếp nhé.', 'err'), 50);
  }
  async function logout() {
    if (!confirm('Đăng xuất khỏi máy này?\nTiến độ vẫn được giữ trên mạng, đăng nhập lại là có.')) return;
    await sync();
    try { // máy này thôi nhận thông báo, các máy khác vẫn nhận
      const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      const sub = reg && reg.pushManager && await reg.pushManager.getSubscription();
      if (sub) { await fetch(API + '/push/' + S.id, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: sub.endpoint }) }); await sub.unsubscribe(); }
    } catch (e) { /* bỏ qua */ }
    const keep = { settings: Object.assign({}, S.settings, { remindOn: false, subjects: ALL_SUBJECTS.slice(0, 1) }) };
    S = Object.assign(blank(), keep);
    clearDecks(); persist(); go('#/');
  }
  document.addEventListener('change', (e) => {
    if (e.target.id !== 'exam' || !SID) return;
    S.settings.exams[SID] = e.target.value; touchSettings();
    viewHome();
  });
  document.addEventListener('submit', async (e) => {
    if (e.target.id === 't-add') {
      e.preventDefault();
      const name = String(new FormData(e.target).get('name') || '').trim();
      if (!name) return;
      try { await adminCall({ action: 'save', name, subjects: [] }); toast('Đã cấp tên ' + name + '. Giờ giao môn cho bạn ấy nhé.'); viewTeacher(); } catch (err) { toast('Chưa cấp được: ' + err.message); }
      return;
    }
    if (e.target.id === 'short') { e.preventDefault(); return shortCheck(); }
    if (e.target.id !== 'login') return;
    e.preventDefault();
    const f = new FormData(e.target);
    const name = String(f.get('name') || '').trim();
    const pin = String(f.get('pin') || '').trim();
    if (!name) return toast('Em nhập tên nhé');
    if (!/^[0-9]{4}$/.test(pin)) return loginMsg('Mã bí mật gồm đúng 4 chữ số.');
    loginMsg('');
    login(name, pin);
  });
  // Sửa tên/mã thì bỏ câu hỏi cũ đi, tránh bấm "Tạo" cho một tên khác.
  document.addEventListener('input', (e) => { if (e.target.closest('#login') && $('#login-msg.ask')) loginMsg(''); });

  // ---------- sự kiện ----------
  document.addEventListener('click', async (e) => {
    const ch = e.target.closest('.choice');
    if (ch && ses && ses.cur) return ses.cur.kind === 'multi' ? multiPick(Number(ch.dataset.k)) : answer(Number(ch.dataset.k));
    const a = e.target.closest('[data-act]');
    if (!a) {
      const sw = e.target.closest('#theme button, #accent button');
      if (sw) {
        S.settings[sw.parentElement.id] = sw.dataset.v; touchSettings();
        $$('button', sw.parentElement).forEach((b) => b.classList.toggle('on', b === sw));
        return;
      }
      const chip = e.target.closest('#filter .chip');
      if (chip) { libTopic = chip.dataset.t; $$('#filter .chip').forEach((c) => c.classList.toggle('on', c === chip)); renderLib(); return; }
      if (e.target.closest('#push')) {
        const el = $('#push');
        if (el.classList.contains('on')) await disablePush(); else await enablePush();
        return viewSettings();
      }
      return;
    }
    const act = a.dataset.act;
    if (act === 'hint') showHint();
    else if (act === 'm-slot') matchSlot(Number(a.dataset.i));
    else if (act === 'm-chip') matchChip(Number(a.dataset.j));
    else if (act === 'm-check') matchCheck();
    else if (act === 'multi-check') multiCheck();
    else if (act === 'tf') tfPick(Number(a.dataset.i), a.dataset.v === '1');
    else if (act === 'tf-check') tfCheck();
    else if (act === 'next') next();
    else if (act === 'resume') { if (ses) nextQuestion(); }
    else if (act === 'stop') { if (ses) viewDone(); }
    else if (act === 'theme') {
      const dark = document.documentElement.dataset.theme === 'dark';
      S.settings.theme = dark ? 'light' : 'dark'; touchSettings();
      a.outerHTML = themeBtn();
    } else if (act === 'hide-install') { S.hideInstall = true; persist(); a.closest('.note').remove(); }
    else if (act === 'open') toggleLib(a.closest('.lib-item'));
    else if (act === 'logout') logout();
    else if (act === 't-chip' || act === 't-pin' || act === 't-del' || act === 't-nudge') teacherAct(a);
    else if (act === 't-reload') viewTeacher();
    else if (act === 't-key-new' || act === 't-key-del' || act === 't-key-copy') bridgeAct(a);
    else if (act === 'r-copy' || act === 'r-del') reportAct(a);
    else if (act === 'busy-day') {
      const d = Number(a.dataset.d), list = busyDays().filter((x) => x !== d);
      if (!busyDays().includes(d)) list.push(d);
      S.settings.busy = list.sort(); touchSettings(); viewSettings();
    }
    else if (act === 'login-create') {
      const f = new FormData($('#login'));
      login(String(f.get('name') || '').trim(), String(f.get('pin') || '').trim(), true);
    } else if (act === 'login-retry') { loginMsg(''); const n = $('#login [name=name]'); n.focus(); n.select(); }
    else if (act === 'add-subject' || act === 'drop-subject') {
      const sid = a.dataset.sid;
      const list = S.settings.subjects.filter((x) => x !== sid);
      if (act === 'add-subject') list.push(sid);
      S.settings.subjects = list; touchSettings();
      toast(act === 'add-subject' ? 'Đã thêm ' + SUBJ[sid].name : 'Đã bỏ ' + SUBJ[sid].name + ' ra');
      viewAddSubject();
    }
    else if (act === 'test-push') {
      // Đăng ký lại máy này trước khi gửi: iPhone có khi tự huỷ địa chỉ nhận mà không báo.
      try { await registerPush(true); } catch (e) { /* vẫn gửi thử tới các máy khác */ }
      const r = await fetch(API + '/push/' + S.id + '/test', { method: 'POST' }).catch(() => null);
      toast(r && r.ok ? 'Đã gửi, xem thông báo nhé' : 'Chưa gửi được, xem dòng tình trạng bên trên');
      pushStatus();
    } else if (act === 'reset') {
      if (!confirm('Xoá toàn bộ tiến độ của ' + S.name + ' trên mọi máy? Không lấy lại được đâu.')) return;
      const keep = { id: S.id, settings: S.settings, name: S.name, login: S.login };
      S = Object.assign(blank(), keep, { updatedAt: now(), settingsAt: now(), resetAt: now() });
      persist();
      await sync();
      toast('Đã xoá tiến độ'); go('#/');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!ses || e.target.matches('input, select, textarea')) return;
    const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    if ($('.feedback')) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } return; }
    const kind = ses.cur && ses.cur.kind;
    if (e.key === 'Enter' && kind) {
      if (kind === 'match' || kind === 'drop') { e.preventDefault(); return matchCheck(); }
      if (kind === 'tf') { e.preventDefault(); return tfCheck(); }
      if (kind === 'multi') { e.preventDefault(); return multiCheck(); }
    }
    if (k >= 0 && e.key.length === 1) (kind === 'multi' ? multiPick(k) : answer(k));
    else if (e.key.toLowerCase() === 'h' || e.key === '?') showHint();
  });
  // Không tính thời gian khi app bị ẩn (chuyển app, khoá màn hình).
  document.addEventListener('visibilitychange', () => {
    const c = ses && ses.cur;
    if (c && !c.answered) {
      if (document.hidden) c.hiddenAt = performance.now();
      else if (c.hiddenAt) { c.hidden += performance.now() - c.hiddenAt; c.hiddenAt = 0; }
    }
    if (document.hidden) sync();
    else if (!ses) sync().then(() => { if (S.login && !ses && (location.hash === '' || location.hash === '#/')) viewOverview(); });
  });

  // ---------- điều hướng ----------
  const go = (h) => { if (location.hash !== h) location.hash = h; else route(); };
  function route() {
    const fb = $('.feedback'); if (fb) fb.remove();
    const [path, qs] = (location.hash.slice(1) || '/').split('?');
    const params = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    if (!(parts[0] === 'mon' && parts[2] === 'hoc')) ses = null;
    if (!S.login) { ses = null; return viewLogin(); }
    if (!parts.length) return viewOverview();
    if (parts[0] === 'them-mon') return viewAddSubject();
    if (parts[0] === 'mon') {
      if (!useSubject(parts[1])) return go('#/');
      if (S.lastSubject !== SID) { S.lastSubject = SID; persist(); }
      if (!parts[2]) return viewHome();
      if (parts[2] === 'phan') return viewIntro(parts[3]);
      if (parts[2] === 'hoc') return startSession(parts[3]);
    }
    if (parts[0] === 'thu-vien') return viewLib(params);
    if (parts[0] === 'cai-dat') return viewSettings();
    if (parts[0] === 'thay') return parts[1] === 'bao-cao' ? viewReport(decodeURIComponent(parts[2] || ''), params) : viewTeacher();
    go('#/');
  }
  window.addEventListener('hashchange', route);
  route();
  sync().then(() => { if (S.login && !ses && (location.hash === '' || location.hash === '#/')) viewOverview(); });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  // Đã bật nhắc từ trước: mỗi lần mở kiểm tra đăng ký của máy này, mất thì đăng ký lại, rồi báo địa chỉ cho máy chủ.
  if (S.login && S.settings.remindOn && 'PushManager' in window && 'Notification' in window && Notification.permission === 'granted') {
    // Mỗi lần mở app: hỏi máy chủ còn giữ địa chỉ của máy này không; mất thì đăng ký lại ngay.
    setTimeout(async () => {
      try {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        const info = sub ? await (await fetch(API + '/push/' + S.id, { cache: 'no-store' })).json() : null;
        const has = !!(info && info.devices.some((d) => d.k === endpointKey(sub.endpoint)));
        await registerPush(!has);
      } catch (e) { /* mất mạng: lần sau */ }
    }, 2000);
  }
})();
