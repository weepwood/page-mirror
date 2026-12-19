import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

// rewriteLocalAssetUrls() in build-site.mjs covers HTML attributes and CSS url()
// values. These rules cover the URLs that only exist inside built bundles and
// framework runtime config; they resolve against the domain root on GitHub Pages
// and 404 unless they are moved under the repository sub-path.
//
// Every rule is conservative on purpose:
// - a path is only rewritten when the target file really exists in the site;
// - framework rules match the exact signature of the generated runtime code;
// - targets become root-absolute under `sitePrefix` (`/page-mirror/sites/<slug>/`),
//   which is correct for both module-relative and document-relative consumers.

const ASSET_EXT = /\.(?:js|mjs|css|json|map|xml|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|eot|wasm|glb|gltf|hdr|ktx2|dds|mp3|mp4|webm|ogg|srt|bin)$/i;
const QUOTED_ROOT_PATH = /(["'`])(\/[A-Za-z0-9_\-@.()[\]/]+\.[A-Za-z0-9]{2,5})\1/g;
// The same paths unquoted, inside a page's inline data (Next.js flight payload, JSON
// islands). %5B-style escapes are kept as written; existence is checked after decoding.
const HTML_ROOT_TOKEN = /(?<![\w./:-])(\/[A-Za-z0-9_\-@.()[\]/%]+\.[A-Za-z0-9]{2,5})(?![\w./-])/g;
// Next.js <Image> pre-renders optimizer URLs. The optimizer is a server route that a
// static host does not have, so the URL resolves to the original file instead.
const NEXT_IMAGE_URL = /\/_next\/image\?url=([^&"'<>\s]+?)&(?:amp;)?w=\d+&(?:amp;)?q=\d+/g;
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
const NONE = new Set();

function isLocalAsset(siteRoot, path) {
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

function prefixLiteral(source, siteRoot, sitePrefix) {
  return source.replace(QUOTED_ROOT_PATH, (all, quote, path) =>
    isLocalAsset(siteRoot, path.slice(1)) ? quote + sitePrefix + path.slice(1) + quote : all);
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

/** Rewrite asset URLs inside one published JS/MJS bundle of a site. */
export function rewriteJsAssetUrls(source, { siteRoot, sitePrefix }) {
  let output = source;
  if (existsSync(join(siteRoot, '_next'))) {
    output = output.replace(WEBPACK_PUBLIC_PATH, (all, name) => `${name}.p="${sitePrefix}_next/"`);
  }
  output = output.replace(VITE_ASSETS_URL, (all, head, arg, quote) => `${head}${quote}${sitePrefix}${quote}+${arg}}`);
  output = prefixLiteral(output, siteRoot, sitePrefix);
  output = output.replace(CSS_URL_IN_JS, (all, quote, path) =>
    isLocalAsset(siteRoot, path.slice(1)) ? `url(${quote}${sitePrefix}${path.slice(1)}${quote})` : all);
  return prefixTemplateDir(output, siteRoot, sitePrefix);
}

/**
 * Rewrite root-absolute asset paths that remain in a page after its attributes were
 * made relative: they live in inline payloads and are turned into URLs at runtime.
 * The same applies to the icon paths of a web app manifest.
 */
export function rewriteHtmlAssetTokens(html, { siteRoot, sitePrefix }) {
  return html
    .replace(HTML_ROOT_TOKEN, (all, path) => (isLocalAsset(siteRoot, path.slice(1)) ? sitePrefix + path.slice(1) : all))
    .replace(NEXT_IMAGE_URL, (all, ref) => {
      try {
        const path = decodeURIComponent(ref).slice(1);
        return isLocalAsset(siteRoot, path) ? sitePrefix + path : all;
      } catch {
        return all;
      }
    });
}

/** Rewrite framework runtime config that is embedded in a published HTML page. */
export function rewriteRuntimeConfigUrls(html, { siteRoot, sitePrefix }) {
  if (!existsSync(join(siteRoot, '_nuxt'))) return html;
  return html.replace(NUXT_BASE_URL, (all, quote) => `baseURL:${quote}${sitePrefix}${quote}`);
}
