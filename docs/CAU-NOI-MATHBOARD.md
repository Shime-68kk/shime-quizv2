# Cầu nối MathBoard → Shime (API phiên bản 1)

Tài liệu cho bên viết phần mềm gửi bài sang Shime (MathBoard Studio, hoặc công cụ khác).

**Nguyên tắc chung:** mỗi bên đứng riêng vẫn chạy đủ, nối vào nhau thì tốt hơn.

- **Shime không cần MathBoard.** "Bài trên lớp" chỉ là thêm một môn khi thầy gửi bài.
- **MathBoard không cần Shime.** Chưa nhập khoá thì tính năng gửi bài ẩn đi. Mất mạng thì bài nằm trong hàng đợi, không bao giờ làm treo bảng.

**Luồng chính:**

1. Dạy xong, thầy khoanh vài vùng trên trang: đề bài và, nếu có, lời giải viết tay.
2. MathBoard chụp từng vùng thành ảnh.
3. Thầy chọn đáp án cho mỗi câu, bấm gửi.
4. Shime lưu các câu thành một buổi trong mục **Bài trên lớp** của đúng học sinh đó.
5. Điện thoại học sinh nhận thông báo "Thầy vừa gửi bài ôn".
6. Học sinh làm bài. Shime hẹn ngày ôn lại theo FSRS như mọi câu khác.
7. Buổi sau, MathBoard lấy báo cáo để thầy xem em còn sai câu nào.

## 1. Kết nối

| | |
|---|---|
| Địa chỉ | `https://shime-quizv2.luongquang060804.workers.dev` (thử trên máy: `http://127.0.0.1:8787` khi chạy `npx wrangler dev`) |
| Khoá | Thầy tạo trong Shime: **Cài đặt → Quản lý học sinh → Kết nối MathBoard → Tạo khoá mới**. Dạng `shb_` + 24 kí tự. Khoá chỉ hiện một lần. |
| Gửi khoá | Header `Authorization: Bearer shb_…` ở mọi lệnh `/api/bridge…` |
| Thu hồi | Thầy bấm **Thu hồi** ở cùng chỗ. Từ đó mọi lệnh trả về `401`. |
| Lỗi | Thân trả về luôn là JSON `{ "error": "lời giải thích tiếng Việt" }`, có thể hiện thẳng cho thầy đọc. |

**Ý nghĩa các mã lỗi:**
- `400`, `422`: dữ liệu sai. Sửa dữ liệu, đừng gửi lại y nguyên.
- `401`: khoá sai hoặc đã bị thu hồi.
- `404`: không có học sinh hoặc buổi học đó.
- `413`, `415`: ảnh quá lớn hoặc sai loại.
- `5xx` hoặc không kết nối được: cho vào hàng đợi, gửi lại sau.

Thư viện mẫu bằng Python chỉ dùng thư viện chuẩn: [`tools/shime_bridge.py`](../tools/shime_bridge.py). Có thể chép nguyên tệp vào dự án khác. Tệp có lớp `ShimeBridge` và lệnh dòng lệnh để thử nhanh.

## 2. Các lệnh

### `GET /api/bridge`: chào hỏi, danh sách học sinh

```json
{ "ok": true, "api": 1, "teacher": "Thầy …",
  "students": [ { "key": "an", "name": "An", "active": true, "sid": "lop-1a2b3c4d",
                  "lessons": [ { "id": "2026-12-08-ham-so", "title": "Hàm số bậc hai", "date": "2026-12-08", "count": 4 } ] } ],
  "limits": { "imageBytes": 1048576, "questionsPerLesson": 30, "lessonsPerStudent": 80 },
  "icons": ["ruler", "divide", "book", "…"] }
```

- `key` là tên đã chuẩn hoá: bỏ dấu, chữ thường, gộp khoảng trắng.
- Ở mọi lệnh khác, trường `student` nhận `key` hoặc tên có dấu, hai cách đều được.
- `active: false` nghĩa là học sinh được cấp tên nhưng chưa đăng nhập lần nào. Vẫn gửi bài được, em vào là thấy.
- Danh sách học sinh do thầy quản lý trong Shime. MathBoard chỉ đọc, không thêm học sinh.

### `POST /api/bridge/img`: tải một ảnh lên

**Gửi lên:**
- Thân là nội dung ảnh, không phải JSON.
- `Content-Type` là `image/png`, `image/jpeg` hoặc `image/webp`.
- Tối đa 1 MB.

**Trả về:** `{ "ok": true, "img": "/api/img/<32 kí tự hex>", "bytes": 48213 }`. Dùng giá trị `img` cho trường `img` hoặc `whyImg` của câu hỏi.

**Lưu ý:**
- Tên ảnh là mã băm nội dung, nên tải cùng một ảnh nhiều lần chỉ lưu một bản.
- Ảnh không có ngày hết hạn và điện thoại lưu đệm mãi.
- **Nên làm:**
  - nền trắng;
  - rộng 900–1200 px;
  - cắt sát vùng bài;
  - nét bút đậm đủ để đọc trên màn hình điện thoại rộng khoảng 340 px;
  - PNG cho chữ viết tay, JPEG chất lượng 85 nếu PNG vượt 1 MB.

### `PUT /api/bridge/lesson`: gửi một buổi học

Gửi lại với cùng `lesson.id` thì buổi cũ được thay thế. Tiến độ của học sinh vẫn giữ cho những câu có cùng `id`. Vì vậy:
- sửa đáp án rồi gửi lại là an toàn;
- `lesson.id` phải cố định cho mỗi buổi, nên ghép từ ngày và tên bài.

```json
{ "student": "an",
  "notify": true,
  "lesson": {
    "id": "2026-12-08-ham-so",
    "title": "Hàm số bậc hai",
    "date": "2026-12-08",
    "icon": "ruler",
    "tips": ["Đỉnh parabol: $x = -\\dfrac{b}{2a}$", "$a > 0$: bề lõm hướng lên"],
    "questions": [
      { "id": "1", "img": "/api/img/…", "o": ["A", "B", "C", "D"], "a": 2, "whyImg": "/api/img/…" },
      { "id": "2", "q": "Giá trị nhỏ nhất của $y = x^2 - 4x + 1$ là", "ans": "-3", "hint": "Tìm hoành độ đỉnh trước." },
      { "id": "3", "img": "/api/img/…", "q": "Mỗi ý sau đúng hay sai?", "tf": [["Ý a", true], ["Ý b", false], ["Ý c", true], ["Ý d", false]] },
      { "id": "4", "q": "Những hàm nào đồng biến trên $\\mathbb{R}$?", "o": ["$y = 2x + 1$", "$y = x^2$", "$y = x^3$"], "a": [0, 2] }
    ] } }
```

**Các trường của buổi học (`lesson`):**

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | có | `a-z 0-9 -`, tối đa 40 kí tự. Nên là `YYYY-MM-DD-ten-bai-khong-dau` |
| `title` | có | Tên buổi, tối đa 80 kí tự. Học sinh thấy tên này |
| `date` | không | `YYYY-MM-DD`. Buổi mới nhất xếp lên đầu |
| `icon` | không | Một tên trong `icons` của lệnh chào hỏi. Mặc định `ruler` |
| `tips` | không | Tối đa 8 ý "Ghi nhớ", hiện trước khi làm bài |
| `questions` | có | 1–30 câu |

**Các trường chung của mỗi câu:**

| Trường | Ý nghĩa |
|---|---|
| `id` | `a-z 0-9 -`, tối đa 16 kí tự, không trùng trong buổi. Mặc định là số thứ tự |
| `q` | Đề bằng chữ. Có `img` thì được bỏ trống, khi đó Shime ghi "Làm bài trong hình." |
| `img` | Ảnh đề, lấy từ `/api/bridge/img` |
| `hint` | Gợi ý, học sinh bấm "Gợi ý" mới thấy |
| `why` | Lời giải bằng chữ, hiện sau khi trả lời |
| `whyImg` | Lời giải bằng ảnh, ví dụ nét viết tay của thầy, hiện sau khi trả lời |

**Bốn dạng câu (`kind`):** không cần ghi `kind`, Shime tự nhận dạng theo các trường có mặt.

| Dạng | Trường | Ghi chú |
|---|---|---|
| Một đáp án | `o`: 2–8 lựa chọn, `a`: số thứ tự (từ 0) | Nếu mọi lựa chọn chỉ là một chữ `A`…`H` (vì phương án nằm trong ảnh), Shime giữ nguyên thứ tự và ghi "Phương án A"… Lựa chọn có nội dung thì bị xáo, trừ khi gửi `"fixed": true` |
| Nhiều đáp án | `o`, `a`: mảng số thứ tự | |
| Trả lời ngắn | `ans`: chuỗi hoặc mảng tối đa 6 đáp án đúng, `tol`: sai số cho phép (số), `unit`: đơn vị | Đáp án số nhận cả `-3`, `-3,0`, `-3.0` |
| Đúng / Sai | `tf`: 1–6 cặp `["nội dung", true/false]` | Đề trong ảnh thì nội dung ghi "Ý a", "Ý b"… |

**Viết công thức:**
- Đặt công thức giữa `$…$` hoặc `$$…$$`, theo cú pháp KaTeX. Có thêm `\ce{…}` cho hoá học.
- Trong JSON phải gõ hai dấu `\\` cho mỗi dấu `\`.
- Mọi chữ đều hiện dạng thuần, không chèn được HTML.

**Trả về:**

```json
{ "ok": true, "sid": "lop-1a2b3c4d", "lesson": "2026-12-08-ham-so", "count": 4, "replaced": false,
  "notified": 1, "why": "…", "url": "/#/mon/lop-1a2b3c4d/phan/2026-12-08-ham-so" }
```

**Về `notify`:**
- `notify: true` gửi thông báo tới điện thoại học sinh.
- Shime không gửi từ 21:45 đến 7:00 theo giờ của học sinh.
- Khi `notified` bằng 0, trường `why` cho biết lí do, ví dụ chưa bật thông báo hoặc đang giờ nghỉ đêm.
- Dù không gửi được thông báo, lần sau học sinh mở app vẫn thấy ô **"Thầy vừa gửi bài"** ở đầu trang.

Trước khi lưu, Shime kiểm tra mọi ảnh được nhắc tới đã được tải lên chưa. Thiếu ảnh nào thì trả về `422`.

### `DELETE /api/bridge/lesson`: xoá một buổi

Thân: `{ "student": "an", "id": "2026-12-08-ham-so" }`. Trả về `{ "ok": true, "left": 3 }`.

Xoá hết các buổi thì mục "Bài trên lớp" biến khỏi máy học sinh. Thầy cũng xoá được ngay trong Shime, ở trang Báo cáo.

### `GET /api/bridge/report?student=an&days=7`: báo cáo học tập

`days` từ 1 đến 60. Đây cũng là dữ liệu của trang **Báo cáo** trong Shime, nơi thầy chép tin nhắn sẵn để gửi phụ huynh qua Zalo.

```json
{ "student": { "key": "an", "name": "An", "active": true },
  "days": 7, "from": 1796088243237, "to": 1796693043237,
  "period": { "tries": 86, "right": 74, "minutes": 95, "days": 5, "hints": 6 },
  "now":    { "studied": 120, "sure": 40, "due": 12, "lastSeen": 1796690000000, "remindOn": true },
  "topics": [ { "name": "TSA Hoá – Liên kết hoá học", "tries": 14, "right": 9 } ],
  "weak":   [ "TSA Hoá – Liên kết hoá học" ],
  "lessons": [ { "id": "2026-12-08-ham-so", "title": "Hàm số bậc hai", "date": "2026-12-08", "count": 4, "done": 3, "sure": 1,
                 "questions": [ { "id": "1", "n": 1, "done": true, "sure": false, "tries": 3, "wrong": 2, "last": 1796600000000 } ] } ] }
```

**Các nhóm số liệu:**
- `period` tính trong `days` ngày qua:
  - `tries`: số lượt trả lời;
  - `right`: số lượt đúng;
  - `minutes`: thời gian làm bài;
  - `days`: số ngày có học;
  - `hints`: số lần xem gợi ý.
- `now` là tình trạng hiện tại:
  - `studied`: số câu đã học;
  - `sure`: số câu đã nắm chắc (FSRS nhớ bền từ 7 ngày trở lên, lần gần nhất làm đúng không cần gợi ý);
  - `due`: số câu đến hạn ôn.
- `weak` là các phần làm từ 3 lượt trở lên mà đúng dưới 70%.

**Gợi ý dùng trong MathBoard:** đầu buổi sau, hiện từng câu của buổi trước:
- xanh đậm: đã nắm chắc;
- xanh nhạt: đã làm đúng;
- cam: từng làm sai (`wrong > 0`);
- trắng: chưa làm.

Thầy chữa đúng những câu em còn sai.

### `GET /api/img/<băm>`

Ảnh công khai nhưng không đoán được địa chỉ, `Cache-Control: immutable`. Học sinh tải ảnh này, MathBoard không cần gọi.

## 3. Thử trên máy

```bash
cd ~/Desktop/quiz-vy && npx wrangler dev --port 8787          # Shime chạy thử, dữ liệu riêng trong .wrangler/
export SHIME_URL=http://127.0.0.1:8787 SHIME_KEY=shb_…        # khoá tạo trong trang Quản lý học sinh của bản chạy thử
python3 tools/shime_bridge.py hello
python3 tools/shime_bridge.py send an bai.json --notify       # "img"/"whyImg" là tên tệp ảnh thì tự tải lên
python3 tools/shime_bridge.py report an --days 7
python3 tools/shime_bridge.py delete an 2026-12-08-ham-so
```

## 4. Bên trong Shime (để bảo trì)

**Mã nguồn:**
- Máy chủ: `worker/lop.js`.
- App: `public/app.js`, gồm `installDecks`, `refreshDecks`, `viewReport`, `bridgeBox`.

**Dữ liệu trong KV:**

| Khoá | Nội dung |
|---|---|
| `d:lop-xxxxxxxx` | Bộ ôn của một học sinh, cùng định dạng với `public/mon/*.js`. Mỗi buổi là một phần. Câu có id `buổi.câu` |
| `decks` | Mục lục `{ mã bộ: { owner, at, n, l } }` |
| `i:<băm>` | Ảnh |
| `b:<sha256(khoá)>` | Khoá cầu nối |

**Cách hoạt động:**
- **Tên bộ ôn:** mã bộ là `lop-` cộng 8 kí tự đầu của `sha256('lop|' + tên chuẩn hoá)`, nên tên học sinh không lộ ra đường dẫn.
- **Giao bài:** Shime tự giao bộ ôn cho học sinh trong danh sách. Các nút chọn môn ở trang thầy không đụng tới bộ này.
- **Bảo mật:**
  - Bộ ôn không nằm trong repo vì repo công khai.
  - Chỉ chính học sinh đó và thầy tải được bộ ôn: `GET /api/deck/{mã người}/{mã bộ}`.
  - Bộ ôn không có trường HTML thô (`lesson`, `ctx`).
- **Đồng bộ:** khi đồng bộ, header `X-Shime-Decks` cho biết lần sửa gần nhất của mỗi bộ, nên máy chỉ tải lại bộ vừa đổi. Bộ ôn và ảnh được lưu trên máy, mất mạng vẫn làm bài được.
