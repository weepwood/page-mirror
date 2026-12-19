import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { collectExternallyHostedPaths, rewriteHtmlAssetTokens, rewriteJsAssetUrls, rewriteRuntimeConfigUrls } from '../scripts/rewrite-runtime-assets.mjs';

const PREFIX = '/page-mirror/sites/demo/';
const options = siteRoot => ({ siteRoot, sitePrefix: PREFIX });

function site(t, extraDirs = []) {
  const root = mkdtempSync(join(tmpdir(), 'mirror-runtime-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const dir of ['assets', 'data', 'testimonials', ...extraDirs]) mkdirSync(join(root, dir), { recursive: true });
  for (const file of ['assets/chunk-abc.js', 'assets/site.css', 'soc2-logo.png', 'index.txt', 'testimonials/index.html']) {
    writeFileSync(join(root, file), '');
  }
  writeFileSync(join(root, 'data', 'site.json'), '{}');
  return root;
}
const addFile = (root, file) => {
  mkdirSync(join(root, file, '..'), { recursive: true });
  writeFileSync(join(root, file), '');
};

test('JS 里的根绝对资源地址只在站点内确实存在时改写到子路径', t => {
  const root = site(t);
  const source = 'fetch(`/data/site.json`);import("/assets/chunk-abc.js");load("/assets/missing.png")' +
    ';u("/index.txt");logo("/soc2-logo.png");go("https://x.dev/a.js");r("/data/site.json?x=1");p("./assets/chunk-abc.js")';
  // "/index.txt" 是框架自己的常量，即使文件存在也不改写；根级图片则是真实地址。
  const expected = 'fetch(`/page-mirror/sites/demo/data/site.json`);import("/page-mirror/sites/demo/assets/chunk-abc.js")' +
    ';load("/assets/missing.png");u("/index.txt");logo("/page-mirror/sites/demo/soc2-logo.png")' +
    ';go("https://x.dev/a.js");r("/data/site.json?x=1");p("./assets/chunk-abc.js")';
  assert.equal(rewriteJsAssetUrls(source, options(root)), expected);
});

test('模板字面量的目录前缀与 Nuxt 自行拼接的载荷地址', t => {
  const root = site(t, ['_nuxt/builds/meta']);
  addFile(root, '_nuxt/builds/meta/abc.json');
  const source = 'img(`/testimonials/${a}.jpg`);route(`/blog/${slug}`);manifest("/_nuxt/builds/meta/abc.json");asset("/_nuxt/x.js")' +
    ';style:{maskImage:"url(/soc2-logo.png)",background:`url("/assets/site.css")`}';
  addFile(root, '_nuxt/x.js');
  const expected = 'img(`/page-mirror/sites/demo/testimonials/${a}.jpg`);route(`/blog/${slug}`)' +
    ';manifest("/_nuxt/builds/meta/abc.json");asset("/page-mirror/sites/demo/_nuxt/x.js")' +
    ';style:{maskImage:"url(/page-mirror/sites/demo/soc2-logo.png)",background:`url("/page-mirror/sites/demo/assets/site.css")`}';
  assert.equal(rewriteJsAssetUrls(source, options(root)), expected);
});

test('webpack 公共路径只在该站点存在 _next 目录时改写', t => {
  const source = 'o.u=e=>"static/chunks/"+e,o.p="/_next/",f={};x.p="/_next/"';
  const patched = 'o.u=e=>"static/chunks/"+e,o.p="/page-mirror/sites/demo/_next/",f={};x.p="/page-mirror/sites/demo/_next/"';
  assert.equal(rewriteJsAssetUrls(source, options(site(t, ['_next']))), patched);
  assert.equal(rewriteJsAssetUrls(source, options(site(t))), source);
});

test('Vite 预加载助手按紧随其后的预加载函数签名识别', t => {
  const vite = 'const a=function(t){return"/"+t},Mv={},Zj=function(e,n,i){let r=Promise.resolve();';
  assert.equal(
    rewriteJsAssetUrls(vite, options(site(t))),
    'const a=function(t){return"/page-mirror/sites/demo/"+t},Mv={},Zj=function(e,n,i){let r=Promise.resolve();');
  // 不同 Vite 版本用反引号生成同一助手。
  const ticked = 'var e=function(e){return`/`+e},t={},n=function(n,r,i){let a=Promise.resolve();';
  assert.equal(
    rewriteJsAssetUrls(ticked, options(site(t))),
    'var e=function(e){return`/page-mirror/sites/demo/`+e},t={},n=function(n,r,i){let a=Promise.resolve();');
  // 别处同样形状的 return "/"+x 不是预加载助手，保持原样。
  const unrelated = 'join=function(t){return"/"+t};route("/data/site.json")';
  assert.equal(
    rewriteJsAssetUrls(unrelated, options(site(t))),
    'join=function(t){return"/"+t};route("/page-mirror/sites/demo/data/site.json")');
});

test('Nuxt 运行时配置只改路由基准，且只在该站点存在 _nuxt 目录时生效', t => {
  const html = '<script>window.__NUXT__={config:{app:{baseURL:"/",buildAssetsDir:"/_nuxt/",cdnURL:""}}}</script>';
  const patched = '<script>window.__NUXT__={config:{app:{baseURL:"/page-mirror/sites/demo/",buildAssetsDir:"/_nuxt/",cdnURL:""}}}</script>';
  assert.equal(rewriteRuntimeConfigUrls(html, options(site(t, ['_nuxt']))), patched);
  assert.equal(rewriteRuntimeConfigUrls(html, options(site(t))), html);
});

test('页面用外部域名绝对 URL 引用的路径，分块里的同一路径不改写', t => {
  const root = site(t);
  addFile(root, 'assets/chunk-abc.js');
  writeFileSync(join(root, 'index.html'),
    '<img src="https://cdn.example.com/assets/chunk-abc.js?x=1"><img src="https://cdn.example.com/data/gone.json">');
  const hosted = collectExternallyHostedPaths(root, 'https://demo.dev');
  assert.deepEqual([...hosted], ['assets/chunk-abc.js']);
  // 页面自己引用的 /data/site.json 不受影响；分块里被 CDN 接管的路径保持原样。
  const source = 'import("/assets/chunk-abc.js");fetch("/data/site.json")';
  assert.equal(
    rewriteJsAssetUrls(source, { ...options(root), externallyHosted: hosted }),
    'import("/assets/chunk-abc.js");fetch("/page-mirror/sites/demo/data/site.json")');
});

test('原站自身域名的绝对 URL 不算外部托管；同一条件表达式的两个分支按同一方式加载', t => {
  const root = site(t);
  writeFileSync(join(root, 'index.html'), '<meta property="og:image" content="https://demo.dev/soc2-logo.png">');
  assert.deepEqual([...collectExternallyHostedPaths(root, 'https://demo.dev')], []);
  // 没有传入原站域名时保持保守：任何绝对 URL 引用都视为外部托管。
  assert.deepEqual([...collectExternallyHostedPaths(root)], ['soc2-logo.png']);
  addFile(root, 'data/mobile.json');
  writeFileSync(join(root, 'about.html'), '<img src="https://cdn.example.com/data/site.json">');
  const hosted = collectExternallyHostedPaths(root, 'https://demo.dev');
  const source = 'logo("/soc2-logo.png");load(mobile?"/data/mobile.json":"/data/site.json")';
  assert.equal(
    rewriteJsAssetUrls(source, { ...options(root), externallyHosted: hosted }),
    'logo("/page-mirror/sites/demo/soc2-logo.png");load(mobile?"/data/mobile.json":"/data/site.json")');
});

test('页面内联数据里的根绝对资源路径同样改写，并按解码后的路径判断文件', t => {
  const root = site(t);
  addFile(root, join('_next', 'static', 'chunks', 'app', 'templates', '[id]', 'live', 'page-abc.js'));
  addFile(root, join('_next', 'static', 'css', 'f081.css'));
  addFile(root, 'assets/font-abc.eot');
  const html = '<script>self.__next_f.push([1,"3:{\\"href\\":\\"/_next/static/css/f081.css\\"},' +
    '{\\"href\\":\\"/_next/static/css/missing.css\\"}"])</script>' +
    '<script src="/_next/static/chunks/app/templates/%5Bid%5D/live/page-abc.js"></script>' +
    '<script>fetch("/assets/font-abc.eot?#iefix");go("https://x.dev/assets/chunk-abc.js");p("./assets/chunk-abc.js")</script>';
  const expected = '<script>self.__next_f.push([1,"3:{\\"href\\":\\"/page-mirror/sites/demo/_next/static/css/f081.css\\"},' +
    '{\\"href\\":\\"/_next/static/css/missing.css\\"}"])</script>' +
    '<script src="/page-mirror/sites/demo/_next/static/chunks/app/templates/%5Bid%5D/live/page-abc.js"></script>' +
    '<script>fetch("/page-mirror/sites/demo/assets/font-abc.eot?#iefix");go("https://x.dev/assets/chunk-abc.js");p("./assets/chunk-abc.js")</script>';
  assert.equal(rewriteHtmlAssetTokens(html, options(root)), expected);
  // Web App Manifest 的图标路径同理：只改写站点内确实存在的文件。
  const manifest = '{"icons":[{"src":"/soc2-logo.png"},{"src":"/missing-192.png"}]}';
  assert.equal(rewriteHtmlAssetTokens(manifest, options(root)),
    '{"icons":[{"src":"/page-mirror/sites/demo/soc2-logo.png"},{"src":"/missing-192.png"}]}');
});
