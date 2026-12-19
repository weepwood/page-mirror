"""Turn the fetched remote HTML into a self-contained local clone."""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
ORIGIN = "https://www.hacktron.ai"

ASSET_PREFIXES = (
    "_astro/", "hero/", "scenes/", "favicon", "apple-touch-icon.png",
    "site.webmanifest", "hacktron-logomark.svg", "hacktron-wordmark.svg",
    "web-app-manifest-", "analytics.js",
)


def read(path):
    with open(os.path.join(ROOT, path), encoding="utf-8", newline="") as f:
        return f.read()


def write(path, text):
    with open(os.path.join(ROOT, path), "w", encoding="utf-8", newline="") as f:
        f.write(text)


def is_asset(p):
    return p.startswith(ASSET_PREFIXES)


def rewrite_attr(match):
    attr, value = match.group(1), match.group(2)
    if not value.startswith("/"):
        return match.group(0)
    p = value[1:]
    if p.startswith("#"):
        new = "#" + p[1:]
    elif p == "":
        new = "./"
    elif is_asset(p):
        new = "./" + p
    else:
        new = ORIGIN + value
    return f'{attr}="{new}"'


html = read("origin.html")

# Drop remote analytics beacons that are irrelevant offline.
for src in ["/analytics.js", "/_vercel/insights/script.js", "/_vercel/speed-insights/script.js"]:
    html = re.sub(r'<script[^>]*src="' + re.escape(src) + r'"[^>]*></script>\s*', "", html)

# Rewrite resource-bearing attributes.
html = re.sub(r'\b(href|src|data-src|poster|srcset)="(/[^"]*)"', rewrite_attr, html)
# Remaining /_astro/... entries inside srcset lists and escaped JSON strings.
html = html.replace(" /_astro/", " ./_astro/")
html = html.replace("&quot;/_astro/", "&quot;./_astro/")
html = html.replace(",/_astro/", ",./_astro/")
write("index.html", html)

# Stylesheets live in _astro/: make their url() references relative to that folder.
for css in ["_astro/index.Cv4m0nzG.css", "_astro/Layout.BbsKKxQo.css"]:
    s = read(css)
    s = s.replace("url(/_astro/", "url(").replace('url("/_astro/', 'url("')
    s = s.replace("url(/hacktron-", "url(../hacktron-").replace('url("/hacktron-', 'url("../hacktron-')
    write(css, s)

# Web manifest icons are in the site root.
s = read("site.webmanifest").replace('"/web-app-manifest-', '"./web-app-manifest-')
write("site.webmanifest", s)

# iframe documents: <base> and import maps must resolve locally.
hero = read("hero/index.html")
hero = hero.replace('<base href="/hero/">', '<base href="./">')
hero = hero.replace('"/scenes/shared/', '"../scenes/shared/')
write("hero/index.html", hero)

for name in ["red", "whitebox-home", "review-home"]:
    p = f"scenes/{name}/index.html"
    s = read(p).replace(f'<base href="/scenes/{name}/">', '<base href="./">')
    write(p, s)

print("wrote index.html", len(html), "bytes")
print("remaining absolute asset refs:", len(re.findall(r'["\']/(_astro|hero|scenes)/', html)))
