# Shime · App ôn tập trắc nghiệm cho học sinh

**Dùng thử:** https://shime-quizv2.luongquang060804.workers.dev

Web app (PWA) giúp học sinh ôn bài nhiều môn, mỗi em một tài khoản do thầy cấp và giao môn. Thuật toán lặp lại ngắt quãng **FSRS-5** tự hẹn ngày ôn từng câu theo cách học sinh làm bài. Cài được lên màn hình chính iPhone/Android, tự gửi thông báo nhắc ôn đúng lúc, đồng bộ tiến độ giữa các máy.

**Công nghệ:** JavaScript thuần, PWA (Service Worker), Cloudflare Workers + KV, Web Push, cron.

## Cách học
- Ví dụ môn KHTN 6: 50 câu chia 9 phần. Mỗi phần có **mẹo nhớ nhanh** và **tưởng tượng nhanh** trước khi bấm Bắt đầu.
- Làm bài: có nút **Gợi ý** (hiện mẹo và gạch bớt một đáp án sai). Sai thì xem giải thích, câu đó quay lại sau vài câu, làm tới khi đúng.
- **FSRS-5** (`public/fsrs.js`) tự chấm từng câu: sai → Quên; đúng nhưng dùng gợi ý hoặc nghĩ lâu → Khó; bình thường → Được; nhanh và chắc → Dễ. Từ đó hẹn ngày ôn lại (tối đa 21 ngày; nếu đặt ngày thi thì kéo về tối hôm trước ngày thi).
- Trang chủ chỉ hiện: hôm nay cần ôn gì, vườn kiến thức (50 chấm màu), mức của từng phần bằng chữ.
- **Thư viện**: tìm kiếm (gõ không dấu cũng được), lọc theo phần, xem đáp án và giải thích.
- **Cài đặt**: nền sáng/tối/tự động, 4 màu, ngày thi (trong trang môn), mã tiến độ để dùng tiếp trên máy khác.

## Bài trên lớp, nối với MathBoard
Dạy xong trên MathBoard Studio, thầy gửi vài câu của buổi đó (ảnh vùng bảng, đáp án, lời giải viết tay) thẳng vào mục **Bài trên lớp** trong Shime của đúng học sinh. Em nhận thông báo, làm bài, FSRS hẹn ngày ôn lại. Thầy xem **Báo cáo** từng em và chép tin nhắn gửi phụ huynh.
Câu ôn riêng lưu trên máy chủ, không nằm trong repo. Đặc tả: [docs/CAU-NOI-MATHBOARD.md](docs/CAU-NOI-MATHBOARD.md), thư viện mẫu: `tools/shime_bridge.py`.

## Cấu trúc
```
public/            trang tĩnh: index.html, app.js, app.css, data.js (câu hỏi), fsrs.js, sw.js, icons/
worker/lop.js      Bài trên lớp, cầu nối MathBoard, báo cáo học tập
worker/index.js    Cloudflare Worker: /api (lưu tiến độ vào KV, nhận đăng ký thông báo) + cron mỗi giờ gửi nhắc ôn
worker/topics.js   tự sinh từ data.js (node tools/gen-topics.mjs)
tools/             gen-vapid.mjs (tạo khoá thông báo), check-mon.cjs (kiểm công thức), shime_bridge.py (gửi Bài trên lớp)
```
Sửa câu hỏi: chỉ sửa `public/mon/khtn6.js (mỗi môn một file trong public/mon/)`, giữ nguyên `id` để không mất tiến độ. Sửa JS/CSS thì tăng `?v=` trong `index.html` và `VERSION` trong `sw.js`.

## Chạy và đưa lên mạng
```
npx wrangler dev          # chạy thử ở http://127.0.0.1:8787
git push                  # Cloudflare Workers Builds tự build và đưa lên (deploy.sh chỉ dùng lần đầu tạo KV, khoá VAPID)
```
Khoá bí mật VAPID nằm ở `~/.config/shime-push/vapid.json` và secret `VAPID_JWK` trên Cloudflare, không có trong thư mục này (`.dev.vars` chỉ dùng chạy thử, đã gitignore).

## Thông báo trên iPhone
Cần iOS 16.4 trở lên. Mở link bằng Safari → Chia sẻ → Thêm vào MH chính → mở Shime từ biểu tượng → Cài đặt → bật Nhắc ôn bài → bấm Gửi thử.
