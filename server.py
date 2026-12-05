#!/usr/bin/env python3
"""Academia de Español – máy chủ cục bộ (localhost).

Chạy:   python3 server.py            (cổng mặc định 8765)
        python3 server.py 9000       (chọn cổng khác)
        python3 server.py --open     (tự mở trình duyệt)

- Phục vụ website tĩnh trong thư mục này.
- Lưu tiến độ học vào userdata/progress.json qua API /api/state (GET/PUT).
- Mỗi ngày tự sao lưu một bản vào userdata/backups/ (giữ 60 bản gần nhất).
- Chỉ lắng nghe trên 127.0.0.1, từ chối yêu cầu ghi đến từ trang web khác.
"""
import datetime
import json
import os
import shutil
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(ROOT, "userdata")
STATE_FILE = os.path.join(DATA_DIR, "progress.json")
BACKUP_DIR = os.path.join(DATA_DIR, "backups")
MAX_BYTES = 8 * 1024 * 1024
KEEP_BACKUPS = 60
PORT = 8765


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):  # yên lặng
        pass

    def _json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _trusted(self):
        """Chỉ chấp nhận Host/Origin là localhost của chính máy chủ này."""
        ok_hosts = {f"localhost:{PORT}", f"127.0.0.1:{PORT}"}
        if self.headers.get("Host", "") not in ok_hosts:
            return False
        origin = self.headers.get("Origin")
        if origin and origin not in {f"http://{h}" for h in ok_hosts}:
            return False
        return True

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/state":
            if not self._trusted():
                return self._json(403, {"ok": False})
            data = None
            if os.path.exists(STATE_FILE):
                try:
                    with open(STATE_FILE, "r", encoding="utf-8") as f:
                        data = json.load(f)
                except (OSError, ValueError):
                    data = None
            return self._json(200, {"ok": True, "state": data})
        if path.startswith("/userdata"):
            return self._json(403, {"ok": False})
        return super().do_GET()

    def do_PUT(self):
        if self.path.split("?")[0] != "/api/state":
            return self._json(404, {"ok": False})
        if not self._trusted():
            return self._json(403, {"ok": False})
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > MAX_BYTES:
            return self._json(413, {"ok": False, "error": "size"})
        try:
            data = json.loads(self.rfile.read(n).decode("utf-8"))
            if not isinstance(data, dict):
                raise ValueError
        except ValueError:
            return self._json(400, {"ok": False, "error": "json"})
        os.makedirs(BACKUP_DIR, exist_ok=True)
        if os.path.exists(STATE_FILE):
            day = datetime.date.today().isoformat()
            dest = os.path.join(BACKUP_DIR, f"progress-{day}.json")
            if not os.path.exists(dest):
                shutil.copy2(STATE_FILE, dest)
                olds = sorted(x for x in os.listdir(BACKUP_DIR) if x.startswith("progress-"))
                for old in olds[:-KEEP_BACKUPS]:
                    os.remove(os.path.join(BACKUP_DIR, old))
        tmp = STATE_FILE + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False)
        os.replace(tmp, STATE_FILE)
        return self._json(200, {"ok": True})

    do_POST = do_PUT


def main():
    global PORT
    args = sys.argv[1:]
    for a in args:
        if a.isdigit():
            PORT = int(a)
    os.makedirs(DATA_DIR, exist_ok=True)
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    url = f"http://localhost:{PORT}/"
    print("Academia de Español đang chạy tại", url)
    print("Tiến độ được lưu ở", STATE_FILE)
    print("Nhấn Ctrl+C để dừng.")
    if "--open" in args:
        threading.Timer(0.7, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nĐã dừng máy chủ.")


if __name__ == "__main__":
    main()
