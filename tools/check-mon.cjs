// Kiểm tra các file public/mon/*.js: lệnh LaTeX bị mất dấu \ khi JS đọc chuỗi
// (vd '\ce{F2}' trong nháy đơn thành "ce{F2}", `\to` trong bài học thành TAB + "o").
// Phải viết \\ce, \\Delta, \\to… Chạy: node tools/check-mon.cjs
const fs = require('fs'), vm = require('vm');
const DIR = process.argv[2] || require('path').join(__dirname, '../public/mon');
const ctx = { window: {} };
for (const f of fs.readdirSync(DIR)) vm.runInNewContext(fs.readFileSync(DIR + '/' + f, 'utf8'), ctx);
const CMDS = 'ce|pu|Delta|delta|chi|cdot|le|ge|leq|geq|to|times|frac|dfrac|sqrt|text|mathrm|rightarrow|Rightarrow|leftrightarrow|rightleftharpoons|approx|neq|ne|pm|circ|alpha|beta|gamma|lambda|mu|pi|rho|sigma|omega|Omega|theta|vec|overline|left|right|quad|log|ln|sum|infty|cdots|ldots|degree|%'.split('|');
const re = new RegExp('(^|[^\\\\a-zA-Z])(' + CMDS.join('|') + ')(?=[^a-zA-Z]|$)', 'g');
let bad = 0, n = 0;
const scan = (where, s) => {
  if (typeof s !== 'string') return;
  if (/[\t\v\f\b\r\x00-\x08\x0e-\x1f]/.test(s)) { bad++; console.log('CTRL', where, JSON.stringify(s.match(/.{0,25}[\t\v\f\b\r\x00-\x08\x0e-\x1f].{0,15}/)[0])); }
  const m$ = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m;
  while ((m = m$.exec(s))) {
    n++;
    const f = m[1] || m[2]; let k;
    re.lastIndex = 0;
    while ((k = re.exec(f))) {
      // bỏ qua chữ thường trong \ce{} (vd "le" hiếm) — chỉ báo khi giống lệnh thật
      if (/^(le|ge|ne|pi|mu|to|pm|ln|log)$/.test(k[2]) && !/[\s{(]$|^$/.test(k[1] || ' ')) continue;
      bad++; console.log('MISS', where, JSON.stringify(m[0]).slice(0, 90)); break;
    }
  }
};
for (const [sid, d] of Object.entries(ctx.window.SHIME_SUBJECTS)) {
  for (const t of d.topics) { (t.tips || []).forEach((x, i) => scan(sid + ':' + t.id + ':tip' + i, x)); scan(sid + ':' + t.id + ':img', t.imagine); scan(sid + ':' + t.id + ':lesson', t.lesson); scan(sid + ':' + t.id + ':book', t.book); }
  for (const [k, c] of Object.entries(d.ctx || {})) scan(sid + ':ctx:' + k, c.html);
  for (const q of d.questions) [q.q, q.hint, q.why, q.drop, q.unit, ...(q.o || []), ...(q.tf || []).map((x) => x[0]), ...(q.pairs || []).flat()].forEach((x) => scan(sid + ':' + q.id, x));
}
console.log(`${n} công thức, ${bad} chỗ nghi mất dấu \\`);
process.exit(bad ? 1 : 0);
