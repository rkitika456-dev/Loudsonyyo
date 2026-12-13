# Server Ngobrol untuk Termux. Python bawaan saja, tanpa paket tambahan.
import json, os, socket, threading, time, queue, random, functools
import base64, zlib
_INDEX = zlib.decompress(base64.b64decode("""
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
KDx58P8DYivfjQ==
"""))
_SHIM = zlib.decompress(base64.b64decode("""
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
"""))
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

DIR = os.path.dirname(os.path.abspath(__file__))
FILE = os.path.join(DIR, "data.json")
PORT = int(os.environ.get("PORT", "8080"))
lock = threading.Lock()
clients = set()
try:
    with open(FILE, encoding="utf8") as f:
        docs = json.load(f)
except Exception:
    docs = {}
timer = None

def save():
    global timer
    if timer:
        timer.cancel()
    def w():
        with lock:
            s = json.dumps(docs)
        t = FILE + ".tmp"
        with open(t, "w", encoding="utf8") as f:
            f.write(s)
        os.replace(t, FILE)
    timer = threading.Timer(1.2, w)
    timer.daemon = True
    timer.start()

def emit(p):
    for q in list(clients):
        q.put(p)

def parent(p):
    return "/".join(p.split("/")[:-1])

def b36(n):
    s = ""
    while n:
        n, r = divmod(n, 36)
        s = "0123456789abcdefghijklmnopqrstuvwxyz"[r] + s
    return s or "0"

def lst(col, q):
    r = [{"id": p.split("/")[-1], "data": d} for p, d in docs.items() if parent(p) == col]
    for w in q.get("where") or []:
        f, op, v = w
        if op == "==":
            r = [x for x in r if x["data"].get(f) == v]
    o = q.get("order")
    if o:
        f = o["f"]
        sgn = -1 if o.get("dir") == "desc" else 1
        def cmp(a, b):
            x, y = a["data"].get(f), b["data"].get(f)
            try:
                return ((x > y) - (x < y)) * sgn
            except TypeError:
                return 0
        r.sort(key=functools.cmp_to_key(cmp))
    if q.get("limit"):
        r = r[: q["limit"]]
    return r

def api(j):
    p = str(j.get("path") or "").strip("/")
    op = j.get("op")
    with lock:
        if op == "get":
            return {"exists": True, "data": docs[p]} if p in docs else {"exists": False}
        if op == "list":
            return {"docs": lst(p, j.get("q") or {})}
        if op == "set":
            docs[p] = j.get("data") or {}
        elif op == "update":
            if p not in docs:
                raise KeyError("404")
            docs[p] = {**docs[p], **(j.get("data") or {})}
        elif op == "delete":
            docs.pop(p, None)
        elif op == "add":
            i = b36(int(time.time() * 1000)) + "".join(random.choice("0123456789abcdefghijklmnopqrstuvwxyz") for _ in range(5))
            p = p + "/" + i
            docs[p] = j.get("data") or {}
            save(); emit(p)
            return {"id": i}
        else:
            raise ValueError("op")
    save(); emit(p)
    return {"ok": 1}

STATIC = {"/": (_INDEX, "text/html; charset=utf-8"),
          "/index.html": (_INDEX, "text/html; charset=utf-8"),
          "/shim.js": (_SHIM, "text/javascript; charset=utf-8")}

# Use the maintained external web assets when present. This keeps the
# existing embedded app as a portable fallback for standalone copies.
WEB = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/style.css": ("style.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
}

class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def log_message(self, *a): pass
    def _send(self, code, body=b"", ctype=None):
        self.send_response(code)
        if ctype: self.send_header("Content-Type", ctype)
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def do_GET(self):
        u = self.path.split("?")[0]
        if u == "/events":
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Cache-Control", "no-cache")
            self.send_header("Connection", "keep-alive")
            self.end_headers()
            q = queue.Queue(); clients.add(q)
            try:
                self.wfile.write(b"retry: 2000\n\n"); self.wfile.flush()
                while True:
                    try:
                        m = "data: " + json.dumps(q.get(timeout=25)) + "\n\n"
                    except queue.Empty:
                        m = ": ping\n\n"
                    self.wfile.write(m.encode()); self.wfile.flush()
            except Exception:
                pass
            finally:
                clients.discard(q)
            return
        if u in WEB:
            file_name, ctype = WEB[u]
            try:
                with open(os.path.join(DIR, file_name), "rb") as f:
                    return self._send(200, f.read(), ctype)
            except OSError:
                pass
        s = STATIC.get(u)
        if not s: return self._send(404)
        self._send(200, s[0], s[1])
    def do_POST(self):
        if self.path.split("?")[0] != "/api": return self._send(404)
        n = int(self.headers.get("Content-Length") or 0)
        if n > 4_000_000:
            return self._send(413)
        try:
            out = api(json.loads(self.rfile.read(n) or b"{}"))
            self._send(200, json.dumps(out).encode(), "application/json")
        except KeyError:
            self._send(404)
        except Exception:
            self._send(400)

class S(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True

def ips():
    out = set()
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.connect(("10.255.255.255", 1)); out.add(s.getsockname()[0]); s.close()
    except Exception: pass
    return [i for i in out if not i.startswith("127.")]

if __name__ == "__main__":
    srv = S(("0.0.0.0", PORT), H)
    print("Ngobrol jalan. Buka di HP ini: http://localhost:%d" % PORT)
    for i in ips(): print("Perangkat lain (wifi sama): http://%s:%d" % (i, PORT))
    print("Data tersimpan di data.json. Berhenti: Ctrl+C")
    try: srv.serve_forever()
    except KeyboardInterrupt: pass
