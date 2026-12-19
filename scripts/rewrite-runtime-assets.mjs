import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// rewriteLocalAssetUrls() in build-site.mjs covers HTML attributes and CSS url()
// values. These rules cover the URLs that only exist inside built bundles and
// framework runtime config; they resolve against the domain root on GitHub Pages
// and 404 unless they are moved under the repository sub-path.
//
// Every rule is conservative on purpose:
// - a path is only rewritten when the target file really exists in the site;
// - a path the pages load from another origin is left alone: app code composes
//   it with that origin at runtime (see ABSOLUTE_URL);
// - framework rules match the exact signature of the generated runtime code;
// - targets become root-absolute under `sitePrefix` (`/page-mirror/sites/<slug>/`),
//   which is correct for both module-relative and document-relative consumers.

const ASSET_EXT = /\.(?:js|mjs|css|json|map|xml|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|eot|wasm|glb|gltf|hdr|ktx2|dds|mp3|mp4|webm|ogg|srt|bin)$/i;
const QUOTED_ROOT_PATH = /(["'`])(\/[A-Za-z0-9_\-@.()[\]/]+\.[A-Za-z0-9]{2,5})\1/g;
// The same paths unquoted, inside a page's inline data (Next.js flight payload, JSON
// islands). %5B-style escapes are kept as written; existence is checked after decoding.
const HTML_ROOT_TOKEN = /(?<![\w./:-])(\/[A-Za-z0-9_\-@.()[\]/%]+\.[A-Za-z0-9]{2,5})(?![\w./-])/g;
// webpack runtime: `o.p="/_next/"` is prefixed to every lazily loaded chunk and stylesheet.
const WEBPACK_PUBLIC_PATH = /([A-Za-z_$][\w$]*)\.p="\/_next\/"/g;
// Vite's generated preload helper (quote style varies by Vite version). `assetsURL`
// feeds <link rel="modulepreload"> and CSS preloads; it is recognised by the preload
// function that immediately follows it, so an unrelated `return "/"+x` is never touched.
const VITE_ASSETS_URL = /(function\(([A-Za-z_$][\w$]*)\)\{return)(["'`])\/\3\+\2\}(?=,[^;]{0,80}?=function\([A-Za-z_$][\w$]*,[A-Za-z_$][\w$]*,[A-Za-z_$][\w$]*\)\{let [A-Za-z_$][\w$]*=Promise\.resolve\(\))/g;
// Nuxt serialises its runtime config into the SSR payload; the router base is read
// from it at runtime. buildAssetsDir stays as built: Nuxt's own requests join it with
// baseURL, so prefixing both would double the path.
const NUXT_BASE_URL = /\bbaseURL:(["'])\/\1/g;
// Template literals that build a URL from one directory of the site (image lists,
// icon sets): only the directory prefix is a literal, the file name is interpolated.
const TEMPLATE_DIR = /(`)(\/[A-Za-z0-9_\-@.()[\]/]+\/)\$\{/g;
// CSS-in-JS: `maskImage:"url(/icon.svg)"` carries the address inside a string.
const CSS_URL_IN_JS = /url\((["']?)(\/[A-Za-z0-9_\-@.()[\]/%]+\.[A-Za-z0-9]{2,5})\1\)/g;
// Absolute URLs in a page that point at the app's CDN. A path referenced that way is
// composed with that origin by app code, so the same path in a bundle is not a
// same-origin URL and must be left alone. On the site's own origin an absolute URL is
// just a root-absolute reference and says nothing about how a bundle loads the file.
const ABSOLUTE_URL = /(https?:\/\/[a-z0-9.-]+(?::\d+)?)(\/[A-Za-z0-9_\-@.()[\]/~%]+\.[A-Za-z0-9]{2,5})(?![\w./-])/gi;
// A conditional picks between two variants of one file (desktop / mobile): when one
// branch is an externally hosted path, the other is loaded the same way.
const CONDITIONAL = /\?(["'`])(\/[A-Za-z0-9_\-@.()[\]/%]+\.[A-Za-z0-9]{2,5})\1\s*:\s*(["'`])(\/[A-Za-z0-9_\-@.()[\]/%]+\.[A-Za-z0-9]{2,5})\3/g;
const NONE = new Set();

function isLocalAsset(siteRoot, path, externallyHosted) {
  if (externallyHosted.has(path)) return false;
  const segments = path.split('/');
  // "/index.txt" is Next.js's own constant for RSC payload requests, not an asset URL.
  if (segments.length === 1 && /\.txt$/i.test(path)) return false;
  if (segments.includes('..') || !ASSET_EXT.test(path)) return false;
  // Nuxt composes its manifest and payload URLs from the configured base itself.
  if (path.startsWith('_nuxt/builds/')) return false;
  try {
    return existsSync(join(siteRoot, decodeURIComponent(path)));
  } catch {
    return false;
  }
}

function prefixLiteral(source, siteRoot, sitePrefix, externallyHosted) {
  return source.replace(QUOTED_ROOT_PATH, (all, quote, path) =>
    isLocalAsset(siteRoot, path.slice(1), externallyHosted) ? quote + sitePrefix + path.slice(1) + quote : all);
}

function prefixTemplateDir(source, siteRoot, sitePrefix) {
  return source.replace(TEMPLATE_DIR, (all, quote, dir) => {
    try {
      return statSync(join(siteRoot, dir.slice(1))).isDirectory() ? quote + sitePrefix + dir.slice(1) + '${' : all;
    } catch {
      return all;
    }
  });
}

/**
 * Paths of a site that its pages reference through an absolute URL on an origin other
 * than `ownOrigin`, and that really exist in the site.
 */
export function collectExternallyHostedPaths(siteRoot, ownOrigin = '') {
  const hosted = new Set();
  const visit = dir => readdirSync(dir, { withFileTypes: true }).forEach(entry => {
    const abs = join(dir, entry.name);
    if (entry.isDirectory()) return visit(abs);
    if (!/\.html?$/i.test(entry.name)) return;
    for (const [, origin, ref] of readFileSync(abs, 'utf8').matchAll(ABSOLUTE_URL)) {
      if (origin.toLowerCase() === ownOrigin) continue;
      const path = ref.slice(1);
      try {
        if (existsSync(join(siteRoot, decodeURIComponent(path)))) hosted.add(path);
      } catch { /* malformed escape */ }
    }
  });
  visit(siteRoot);
  return hosted;
}

/** Rewrite asset URLs inside one published JS/MJS bundle of a site. */
export function rewriteJsAssetUrls(source, { siteRoot, sitePrefix, externallyHosted = NONE }) {
  const hosted = new Set(externallyHosted);
  for (const [, , whenTrue, , whenFalse] of source.matchAll(CONDITIONAL)) {
    if (hosted.has(whenFalse.slice(1))) hosted.add(whenTrue.slice(1));
    if (hosted.has(whenTrue.slice(1))) hosted.add(whenFalse.slice(1));
  }
  let output = source;
  if (existsSync(join(siteRoot, '_next'))) {
    output = output.replace(WEBPACK_PUBLIC_PATH, (all, name) => `${name}.p="${sitePrefix}_next/"`);
  }
  output = output.replace(VITE_ASSETS_URL, (all, head, arg, quote) => `${head}${quote}${sitePrefix}${quote}+${arg}}`);
  output = prefixLiteral(output, siteRoot, sitePrefix, hosted);
  output = output.replace(CSS_URL_IN_JS, (all, quote, path) =>
    isLocalAsset(siteRoot, path.slice(1), hosted) ? `url(${quote}${sitePrefix}${path.slice(1)}${quote})` : all);
  return prefixTemplateDir(output, siteRoot, sitePrefix);
}

/**
 * Rewrite root-absolute asset paths that remain in a page after its attributes were
 * made relative: they live in inline payloads and are turned into URLs at runtime.
 * The same applies to the icon paths of a web app manifest.
 */
export function rewriteHtmlAssetTokens(html, { siteRoot, sitePrefix }) {
  return html.replace(HTML_ROOT_TOKEN, (all, path) =>
    isLocalAsset(siteRoot, path.slice(1), NONE) ? sitePrefix + path.slice(1) : all);
}

/** Rewrite framework runtime config that is embedded in a published HTML page. */
export function rewriteRuntimeConfigUrls(html, { siteRoot, sitePrefix }) {
  if (!existsSync(join(siteRoot, '_nuxt'))) return html;
  return html.replace(NUXT_BASE_URL, (all, quote) => `baseURL:${quote}${sitePrefix}${quote}`);
}
