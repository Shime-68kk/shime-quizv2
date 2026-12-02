// Sinh worker/topics.js ("mã môn:mã câu" → "Môn – Phần") từ các file public/mon/*.js,
// để lời nhắc ghi đúng môn và phần cần ôn. Chạy lại mỗi khi sửa hay thêm môn: node tools/gen-topics.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const dir = new URL('../public/mon/', import.meta.url);
const ctx = { window: {} };
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort()) vm.runInNewContext(fs.readFileSync(new URL(f, dir), 'utf8'), ctx);
const map = {};
for (const [sid, d] of Object.entries(ctx.window.SHIME_SUBJECTS || {})) {
  const name = Object.fromEntries(d.topics.map((t) => [t.id, t.name]));
  for (const q of d.questions) map[sid + ':' + q.id] = d.short + ' – ' + name[q.t];
  console.log(sid + ': ' + d.questions.length + ' câu, ' + d.topics.length + ' phần');
}
fs.writeFileSync(new URL('../worker/topics.js', import.meta.url), '// Tự sinh bởi tools/gen-topics.mjs, đừng sửa tay.\nexport const TOPIC_OF = ' + JSON.stringify(map, null, 1) + ';\n');
