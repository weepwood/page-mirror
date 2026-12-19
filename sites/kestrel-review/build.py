"""Mirror the Kestrel Review article locally, byte-for-byte, and emit a
single-file offline edition with all fonts inlined.

Source: https://demo.vibefather.ai/ba1f1e05-30e6-4ecf-9d7a-c4b6ae82366a/index.html
"""
from __future__ import annotations

import base64
import mimetypes
import posixpath
import re
import subprocess
from pathlib import Path

BASE = "https://demo.vibefather.ai/ba1f1e05-30e6-4ecf-9d7a-c4b6ae82366a/"
ROOT = Path(__file__).resolve().parent
CACHE: dict[str, bytes] = {}
MIME = {
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".webp": "image/webp",
}


def fetch(rel: str) -> bytes:
    # curl uses the Windows schannel TLS backend; Python's OpenSSL backend
    # fails TLS negotiation through the local proxy on this machine.
    if rel not in CACHE:
        url = BASE + rel
        proc = subprocess.run(
            [
                "curl", "-sSL", "--fail", "--tlsv1.2", "--ssl-no-revoke",
                "--retry", "3", "--retry-all-errors", "--max-time", "60", url,
            ],
            capture_output=True,
        )
        if proc.returncode != 0 or not proc.stdout:
            raise RuntimeError(f"failed to fetch {url}: {proc.stderr.decode('utf-8', 'replace')[:200]}")
        CACHE[rel] = proc.stdout
    return CACHE[rel]


def resolve(base_dir: str, ref: str) -> str | None:
    ref = ref.strip().strip("'\"")
    if not ref or ref.startswith(("data:", "http:", "https:", "//", "#", "blob:")):
        return None
    clean = ref.split("?")[0].split("#")[0]
    return posixpath.normpath(posixpath.join(base_dir, clean)).lstrip("/")


ASSET_RE = re.compile(r"""(?:url\(\s*["']?([^"')]+)["']?\s*\)|["']([^"']+\.(?:woff2?|svg|png|jpe?g|webp|json|css|js))["'])""", re.I)


def download_all() -> None:
    html = fetch("index.html")
    (ROOT / "index.html").write_bytes(html)
    queue: list[tuple[str, str]] = [("", "index.html")]
    seen: set[str] = set()

    while queue:
        base_dir, rel = queue.pop(0)
        if rel in seen:
            continue
        seen.add(rel)
        data = fetch(rel)
        target = ROOT / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)

        if rel.endswith((".css", ".js", ".html", ".svg")):
            text = data.decode("utf-8", "replace")
            for match in ASSET_RE.finditer(text):
                ref = match.group(1) or match.group(2)
                child_base = posixpath.dirname(rel)
                child = resolve(child_base, ref)
                if child and child not in seen:
                    queue.append((child_base, child))

    # favicon.svg is referenced from index.html but may not be picked up by the regex
    if "favicon.svg" in html.decode("utf-8", "replace") and not (ROOT / "favicon.svg").exists():
        (ROOT / "favicon.svg").write_bytes(fetch("favicon.svg"))
    print(f"mirrored {len(seen)} files")


def build_standalone() -> None:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assets = sorted(p.name for p in (ROOT / "assets").iterdir() if p.is_file())

    def css_name() -> str:
        return next(n for n in assets if n.endswith(".css"))

    def js_name() -> str:
        return next(n for n in assets if n.endswith(".js"))

    css = (ROOT / "assets" / css_name()).read_text(encoding="utf-8")
    js = (ROOT / "assets" / js_name()).read_text(encoding="utf-8")

    def inline_font(match: re.Match) -> str:
        raw = match.group(1).strip().strip("'\"")
        if raw.startswith(("data:", "http", "#")):
            return f"url({raw})"
        name = posixpath.basename(raw)
        path = ROOT / "assets" / name
        if not path.exists():
            return f"url({raw})"
        ext = path.suffix.lower()
        mime = MIME.get(ext) or mimetypes.guess_type(name)[0] or "application/octet-stream"
        encoded = base64.b64encode(path.read_bytes()).decode("ascii")
        return f"url(data:{mime};base64,{encoded})"

    css = re.sub(r"url\(\s*([^)]+?)\s*\)", inline_font, css)

    favicon = ROOT / "favicon.svg"
    favicon_uri = ""
    if favicon.exists():
        favicon_uri = "data:image/svg+xml;base64," + base64.b64encode(favicon.read_bytes()).decode("ascii")

    if favicon_uri:
        html = re.sub(r'(<link[^>]+rel="icon"[^>]+href=")[^"]+(")', lambda m: m.group(1) + favicon_uri + m.group(2), html)
    html = re.sub(
        r'<script[^>]+src="\./assets/[^"]+"[^>]*></script>',
        lambda m: "<script type=\"module\">\n" + js.replace("</script", "<\\/script") + "\n</script>",
        html,
    )
    html = re.sub(
        r'<link[^>]+rel="stylesheet"[^>]*>',
        lambda m: "<style>\n" + css + "\n</style>",
        html,
    )
    out = ROOT / "standalone.html"
    out.write_bytes(html.encode("utf-8"))
    print(f"standalone.html: {out.stat().st_size / 1024 / 1024:.2f} MB")


if __name__ == "__main__":
    download_all()
    build_standalone()
