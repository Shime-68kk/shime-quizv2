// FSRS-5 (Free Spaced Repetition Scheduler), bộ tham số mặc định của ts-fsrs / Anki.
// Mỗi câu hỏi là một thẻ: s = độ bền trí nhớ (ngày), d = độ khó (1–10), due = lúc cần ôn lại.
// Điểm: 1 Quên · 2 Khó · 3 Được · 4 Dễ. App tự chấm từ đúng/sai, thời gian và có xem gợi ý không.
// Thêm lớp "thời điểm vàng" cho học sinh: không bắt ôn lại sau vài phút (sai thì làm lại ngay trong buổi,
// rồi để não nghỉ, vài tiếng / hôm sau mới gặp lại); câu đã chắc giãn tới 60 ngày; khoảng cách được
// rải ngẫu nhiên ±8% để các câu không dồn vào cùng một ngày.
'use strict';
(() => {
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192,
    1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const DECAY = -0.5;
  const FACTOR = 19 / 81; // để R(S, S) = 0.9
  const RETENTION = 0.9;
  const MAX_DAYS = 60; // câu đã chắc: tối đa 2 tháng mới gặp lại (có ngày thi thì app kéo về trước kì thi)
  const RELEARN = 4 * 3600000; // sai mà chưa làm lại đúng trong buổi: để 4 tiếng sau, không ôn dồn
  const DAY = 86400000;
  const MIN = 60000;

  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const clampD = (d) => clamp(d, 1, 10);

  // Khả năng còn nhớ sau t ngày.
  const retrievability = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
  const initS = (g) => Math.max(W[g - 1], 0.1);
  const initD = (g) => clampD(W[4] - Math.exp(W[5] * (g - 1)) + 1);
  function nextD(d, g) {
    const delta = -W[6] * (g - 3);
    const d1 = d + delta * (10 - d) / 9; // thay đổi chậm dần khi gần 10
    return clampD(W[7] * initD(4) + (1 - W[7]) * d1); // kéo về mức trung bình
  }
  function recallS(d, s, r, g) {
    const hard = g === 2 ? W[15] : 1;
    const easy = g === 4 ? W[16] : 1;
    return s * (Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy + 1);
  }
  function forgetS(d, s, r) {
    const f = W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
    return Math.min(f, s);
  }
  // Ôn lại trong cùng ngày (khoảng cách dưới 1 ngày).
  const shortS = (s, g) => s * Math.exp(W[17] * (g - 3 + W[18]));
  const intervalDays = (s) => {
    const raw = s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1);
    const fuzz = raw >= 3 ? 1 + (Math.random() - 0.5) * 0.16 : 1; // rải ±8% để không dồn ngày
    return clamp(Math.round(raw * fuzz), 1, MAX_DAYS);
  };

  // card: { s, d, due, last, reps, lapses, state: 'new'|'learning'|'review'|'relearning' }
  function review(card, g, now) {
    now = now || Date.now();
    const c = Object.assign({ reps: 0, lapses: 0, state: 'new' }, card || {});
    if (c.state === 'new' || !c.s) {
      c.s = initS(g);
      c.d = initD(g);
    } else {
      const days = Math.max(0, (now - (c.last || now)) / DAY);
      const r = retrievability(days, c.s);
      if (days < 1) c.s = shortS(c.s, g);
      else c.s = g === 1 ? forgetS(c.d, c.s, r) : recallS(c.d, c.s, r, g);
      c.d = nextD(c.d, g);
    }
    c.s = Math.max(0.1, c.s);
    c.reps += 1;
    c.last = now;
    c.g = g;
    if (g === 1) {
      if (c.state === 'review') c.lapses += 1;
      c.state = c.state === 'new' || c.state === 'learning' ? 'learning' : 'relearning';
      c.due = now + RELEARN;
    } else {
      c.state = 'review';
      c.due = now + intervalDays(c.s) * DAY;
    }
    return c;
  }

  // Mức độ nắm bài của một câu, dùng cho giao diện (không hiện số).
  //   0 chưa học · 1 đang học (vừa sai / còn yếu) · 2 khá · 3 chắc
  function level(card, now) {
    if (!card || !card.reps) return 0;
    now = now || Date.now();
    if (card.g === 1 || card.state === 'learning' || card.state === 'relearning') return 1;
    const r = retrievability(Math.max(0, (now - card.last) / DAY), card.s);
    if (card.s >= 7 && r >= 0.85) return 3;
    if (card.s >= 2.5 && r >= 0.8) return 2;
    return 1;
  }

  // Câu đã chắc: nhớ bền từ một tuần trở lên và lần gần nhất làm đúng không cần gợi ý.
  // Câu chắc không tự gửi thông báo, chỉ ôn kèm khi em đang học.
  const mastered = (card) => !!(card && card.reps && card.s >= 7 && card.g >= 3);

  window.FSRS = { review, level, mastered, retrievability, DAY, MIN };
})();
