#!/usr/bin/env python3
"""Thư viện gửi "Bài trên lớp" từ MathBoard (hoặc công cụ khác) sang Shime.

Chỉ dùng thư viện chuẩn của Python 3.8+ (không cần pip). MathBoard có thể chép nguyên file này vào core/.
Đặc tả đầy đủ: docs/CAU-NOI-MATHBOARD.md trong repo Shime.

    from shime_bridge import ShimeBridge
    sb = ShimeBridge("https://shime-quizv2.luongquang060804.workers.dev", "shb_...")
    info = sb.hello()                                  # thầy, danh sách học sinh, các buổi đã gửi
    img = sb.upload_image(png_bytes, "image/png")      # -> "/api/img/<băm>"
    sb.put_lesson("long", {
        "id": "2026-12-08-ham-so", "title": "Hàm số bậc hai", "date": "2026-12-08",
        "tips": ["Đỉnh parabol: $x = -\\\\dfrac{b}{2a}$"],
        "questions": [
            {"img": img, "o": ["A", "B", "C", "D"], "a": 2, "why": "..."},
            {"q": "Giá trị nhỏ nhất của $y = x^2 - 4x + 1$ là", "ans": "-3"},
        ],
    }, notify=True)
    rep = sb.report("long", days=7)                    # số liệu ôn tập (báo cáo phụ huynh, đầu buổi sau)

Dòng lệnh (khoá đọc từ biến môi trường SHIME_KEY, địa chỉ từ SHIME_URL):
    python3 shime_bridge.py hello
    python3 shime_bridge.py report long [--days 7]
    python3 shime_bridge.py send long bai.json [--notify]     # bai.json = một lesson như trên;
                                                              # "img" là đường dẫn tệp ảnh thì tự tải lên
    python3 shime_bridge.py delete long 2026-12-08-ham-so
"""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

DEFAULT_URL = "https://shime-quizv2.luongquang060804.workers.dev"


class ShimeError(Exception):
    """Lỗi từ Shime. status = mã HTTP (0 = không có mạng), message = lời giải thích tiếng Việt của máy chủ."""

    def __init__(self, status, message):
        super().__init__(f"{status}: {message}")
        self.status = status
        self.message = message

    @property
    def offline(self):
        """Mất mạng / máy chủ không trả lời: nên cất vào hàng đợi, gửi lại sau."""
        return self.status == 0 or self.status >= 500

    @property
    def bad_key(self):
        """Khoá sai hoặc đã bị thu hồi: hỏi thầy khoá mới, đừng gửi lại."""
        return self.status == 401


class ShimeBridge:
    def __init__(self, base_url=None, key=None, timeout=20):
        self.base = (base_url or os.environ.get("SHIME_URL") or DEFAULT_URL).rstrip("/")
        self.key = key or os.environ.get("SHIME_KEY", "")
        self.timeout = timeout

    def _call(self, method, path, body=None, content_type="application/json"):
        data = None
        headers = {"Authorization": "Bearer " + self.key, "User-Agent": "shime-bridge/1"}
        if body is not None:
            data = body if isinstance(body, (bytes, bytearray)) else json.dumps(body, ensure_ascii=False).encode("utf-8")
            headers["Content-Type"] = content_type
        req = urllib.request.Request(self.base + path, data=data, method=method, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as r:
                return json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            try:
                msg = json.loads(e.read().decode("utf-8")).get("error", "")
            except Exception:
                msg = e.reason
            raise ShimeError(e.code, msg or str(e.reason)) from None
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as e:
            raise ShimeError(0, "không kết nối được Shime: " + str(getattr(e, "reason", e))) from None

    def hello(self):
        """{ teacher, students: [{ key, name, active, sid, lessons: [{ id, title, date, count }] }], limits, icons }"""
        return self._call("GET", "/api/bridge")

    def upload_image(self, data, mime="image/png"):
        """Tải một ảnh (bytes, ≤ 1 MB) lên. Trả về đường dẫn dùng cho trường "img" của câu hỏi.
        Cùng một ảnh tải nhiều lần chỉ lưu một bản."""
        return self._call("POST", "/api/bridge/img", bytes(data), mime)["img"]

    def upload_file(self, path):
        ext = os.path.splitext(path)[1].lower()
        mime = {".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp"}.get(ext)
        if not mime:
            raise ValueError("chỉ nhận ảnh .png, .jpg, .webp")
        with open(path, "rb") as f:
            return self.upload_image(f.read(), mime)

    def put_lesson(self, student, lesson, notify=False):
        """Gửi (hoặc gửi lại, cùng lesson.id thì thay buổi cũ, giữ tiến độ các câu cùng id) một buổi học.
        Trả về { ok, sid, lesson, count, replaced, notified, why?, url }."""
        return self._call("PUT", "/api/bridge/lesson", {"student": student, "lesson": lesson, "notify": bool(notify)})

    def delete_lesson(self, student, lesson_id):
        return self._call("DELETE", "/api/bridge/lesson", {"student": student, "id": lesson_id})

    def report(self, student, days=7):
        """Số liệu ôn tập của học sinh trong `days` ngày (1–60). Xem docs/CAU-NOI-MATHBOARD.md mục Báo cáo."""
        q = urllib.parse.urlencode({"student": student, "days": int(days)})
        return self._call("GET", "/api/bridge/report?" + q)


def _main(argv):
    import argparse

    ap = argparse.ArgumentParser(description="Gửi Bài trên lớp sang Shime")
    ap.add_argument("--url", default=None)
    ap.add_argument("--key", default=None)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("hello")
    r = sub.add_parser("report"); r.add_argument("student"); r.add_argument("--days", type=int, default=7)
    s = sub.add_parser("send"); s.add_argument("student"); s.add_argument("file"); s.add_argument("--notify", action="store_true")
    d = sub.add_parser("delete"); d.add_argument("student"); d.add_argument("id")
    a = ap.parse_args(argv)
    sb = ShimeBridge(a.url, a.key)
    if not sb.key:
        sys.exit("Thiếu khoá: đặt biến SHIME_KEY hoặc --key (thầy tạo khoá ở Shime → Cài đặt → Quản lý học sinh)")
    try:
        if a.cmd == "hello":
            out = sb.hello()
        elif a.cmd == "report":
            out = sb.report(a.student, a.days)
        elif a.cmd == "delete":
            out = sb.delete_lesson(a.student, a.id)
        else:
            with open(a.file, encoding="utf-8") as f:
                lesson = json.load(f)
            here = os.path.dirname(os.path.abspath(a.file))
            for q in lesson.get("questions", []):
                for field in ("img", "whyImg"):
                    img = q.get(field)
                    if img and not img.startswith("/api/img/"):
                        q[field] = sb.upload_file(os.path.join(here, img))
            out = sb.put_lesson(a.student, lesson, a.notify)
    except ShimeError as e:
        sys.exit("Lỗi " + str(e))
    print(json.dumps(out, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    _main(sys.argv[1:])
