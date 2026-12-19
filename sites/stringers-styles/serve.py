import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        # The original site serves this page at /styles/; its shared navigation
        # script uses the pathname to decide which sidebar item is active.
        if path == "/styles":
            path = "/"
        elif path.startswith("/styles/"):
            path = path[len("/styles"):]
        return super().translate_path(path)


server = ThreadingHTTPServer(("127.0.0.1", 8765), lambda *a, **kw: Handler(*a, directory=ROOT, **kw))
print("serving", ROOT, "at http://127.0.0.1:8765/styles/", flush=True)
server.serve_forever()
