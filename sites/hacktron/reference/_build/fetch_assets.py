"""Recursively mirror static assets of hacktron.ai into this folder."""
import os
import re
import subprocess
import posixpath
import urllib.parse

ROOT = os.path.dirname(os.path.abspath(__file__))
BASE = "https://www.hacktron.ai"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"
TEXT_EXT = (".js", ".mjs", ".css", ".html", ".json", ".svg", ".txt", ".map", ".webmanifest")

queue = []
seen = set()
missing = set()


def local_path(path):
    rel = path.lstrip("/")
    if not rel or path.endswith("/"):
        rel = posixpath.join(rel, "index.html")
    return os.path.join(ROOT, *rel.split("/"))


def enqueue(path):
    path = urllib.parse.urlparse(path).path or "/"
    if not path.startswith("/"):
        return
    if path in seen:
        return
    seen.add(path)
    queue.append(path)


def resolve(spec, current):
    """Resolve a module/asset specifier against the current asset URL."""
    if spec.startswith("data:") or spec.startswith("#") or spec.startswith("http"):
        return None
    if spec.startswith("//"):
        return None
    if spec == "three":
        return "/scenes/shared/three@0.186.0/build/three.module.min.js"
    if spec.startswith("three/addons/"):
        return "/scenes/shared/three@0.186.0/examples/jsm/" + spec[len("three/addons/"):]
    if spec.startswith("/"):
        return spec.split("#")[0].split("?")[0]
    if spec.startswith("."):
        base = current if current.endswith("/") else posixpath.dirname(current)
        return posixpath.normpath(posixpath.join(base, spec.split("#")[0].split("?")[0]))
    if "/" in spec and not spec.startswith("${"):
        return "/" + spec
    return None


PATTERNS = [
    r"""(?:from|import|require\(|import\()\s*["'`]([^"'`]+)["'`]""",
    r"""new URL\(\s*["'`]([^"'`]+)["'`]""",
    r"""fetch\(\s*["'`]([^"'`]+)["'`]""",
    r"""url\(\s*["']?([^)"']+)["']?\)""",
    r"""(?:src|href|srcset|poster|data-src)\s*=\s*["']([^"']+)["']""",
    r"""["'`]([^"'`\s]*\.(?:js|mjs|json|png|jpe?g|webp|svg|woff2?|glb|gltf|hdr|exr|css|html))["'`]""",
]


def extract(text):
    out = set()
    for pat in PATTERNS:
        for m in re.findall(pat, text):
            if isinstance(m, tuple):
                m = m[0]
            if "${" in m:
                continue
            out.add(m)
    # srcset lists
    for chunk in re.findall(r"[\w./@\-]+\.(?:png|webp|jpe?g|svg)\s+\d+[wx]", text):
        out.add(chunk.split()[0])
    return out


def fetch(path):
    dest = local_path(path)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if not os.path.exists(dest) or os.path.getsize(dest) == 0:
        r = subprocess.run(
            ["curl", "-sSL", "--compressed", "-f", "-A", UA, "-w", "%{http_code}",
             BASE + path, "-o", dest],
            capture_output=True, text=True,
        )
        code = (r.stdout or "").strip()[-3:]
        if r.returncode != 0 or code != "200":
            missing.add(path)
            try:
                os.remove(dest)
            except OSError:
                pass
            return None
    try:
        if dest.endswith(TEXT_EXT):
            return open(dest, encoding="utf-8", errors="replace").read()
    except OSError:
        pass
    return None


# seed with every file already mirrored
for dirpath, _, filenames in os.walk(ROOT):
    for name in filenames:
        full = os.path.join(dirpath, name)
        rel = os.path.relpath(full, ROOT).replace(os.sep, "/")
        if rel.startswith(".") or rel in ("urls.txt", "fetch_assets.py", "origin.html", "index.html"):
            continue
        enqueue("/" + rel)

# explicit seeds
for p in [
    "/hero/src/main.js", "/scenes/red/main.js", "/scenes/whitebox-home/main.js",
    "/scenes/review-home/main.js", "/scenes/shared/three@0.186.0/build/three.core.js",
    "/_astro/index.Cv4m0nzG.css", "/_astro/Layout.BbsKKxQo.css",
    "/hero/index.html", "/scenes/red/index.html",
]:
    enqueue(p)

rounds = 0
while queue and rounds < 30:
    rounds += 1
    batch, queue = queue, []
    for path in batch:
        text = fetch(path)
        if not text:
            continue
        for spec in extract(text):
            resolved = resolve(spec, path)
            if resolved and resolved not in seen:
                enqueue(resolved)
    print(f"round {rounds}: fetched {len(batch)} files, {len(queue)} queued, {len(missing)} missing")

print("TOTAL", len(seen), "files")
print("MISSING", len(missing))
for p in sorted(missing)[:80]:
    print("  ", p)
