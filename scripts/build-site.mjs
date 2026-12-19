import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import { execFileSync, execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { loadSources, root } from './mirror-config.mjs';
import { shouldPublish } from './site-assets.mjs';
import { buildSitemap, resolveHomepage } from './sitemap.mjs';
import { rewriteInlineStyleAssetUrls } from './rewrite-inline-assets.mjs';
import { collectExternallyHostedPaths, rewriteJsAssetUrls, rewriteHtmlAssetTokens, rewriteRuntimeConfigUrls } from './rewrite-runtime-assets.mjs';

const out = resolve(root, '.site-build');
const registryPath = resolve(root, 'sites/registry.json');
const sources = new Map(loadSources().map(item => [item.slug, item]));
const registry = JSON.parse(readFileSync(registryPath, 'utf8'));

const onlyArg = process.argv.slice(2).find(arg => arg.startsWith('--only='));
const only = onlyArg ? onlyArg.slice('--only='.length).split(',').filter(Boolean) : null;
if (only) {
  if (!only.length) throw new Error('--only 需要至少一个站点 slug');
  for (const slug of only) {
    if (!registry.sites.some(site => site.slug === slug)) throw new Error('未知站点 slug：' + slug);
  }
}

function copyStatic(source, dest) {
  cpSync(source, dest, { recursive: true, filter: path => shouldPublish(source, path) });
}
// Windows resolves npm through npm.cmd, which execFileSync cannot spawn directly.
function runNpm(args, cwd) {
  if (process.platform === 'win32') {
    execSync(['npm', ...args].join(' '), { cwd, stdio: 'inherit', shell: true });
  } else {
    execFileSync('npm', args, { cwd, stdio: 'inherit' });
  }
}
function rewriteLocalAssetUrls(siteRoot, sitePrefix, ownOrigin) {
  // Collected before any page is rewritten, from the absolute URLs the pages carry
  // on origins other than the site's own.
  const externallyHosted = collectExternallyHostedPaths(siteRoot, ownOrigin);
  function visit(dir) {
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const abs = join(dir, ent.name);
      if (ent.isDirectory()) { visit(abs); continue; }
      if (!ent.isFile()) continue;
      const ext = extname(abs).toLowerCase();
      const isPage = ext === '.html' || ext === '.htm';
      if (!isPage && !['.css', '.js', '.mjs', '.webmanifest'].includes(ext)) continue;
      const input = readFileSync(abs, 'utf8');
      let output = input;
      if (isPage) {
        // component-url / renderer-url are Astro's island hydration imports.
        output = output.replace(/\b(src|href|poster|action|component-url|renderer-url)=(["'])\/(?!\/)([^"'?#]+)([^"']*)\2/gi, (all, attr, q, path, extra) => {
          if (!existsSync(join(siteRoot, path))) return all;
          const prefix = relative(dirname(abs), siteRoot).split(sep).join('/');
          const dest = (prefix ? prefix + '/' : './') + path + extra;
          return attr + '=' + q + dest + q;
        });
        // 仅改写 CSS 中实际存在的本地资源，不改内联 JS、导航 URL 或数据 URI。
        output = rewriteInlineStyleAssetUrls(output, siteRoot, abs);
        output = rewriteRuntimeConfigUrls(output, { siteRoot, sitePrefix });
        output = rewriteHtmlAssetTokens(output, { siteRoot, sitePrefix });
      } else if (ext === '.css') {
        // 字体地址常带 ?#iefix 之类的后缀：按去掉查询串与片段后的路径判断文件是否存在。
        output = output.replace(/url\(\s*(["']?)\/(?!\/)([^)'"]+)\1\s*\)/gi, (all, q, ref) => {
          const [path, ...suffix] = ref.split(/(?=[?#])/);
          if (!existsSync(join(siteRoot, path))) return all;
          let p = relative(dirname(abs), join(siteRoot, path)).split(sep).join('/');
          if (!p.startsWith('.')) p = './' + p;
          return 'url(' + q + p + suffix.join('') + q + ')';
        });
      } else if (ext === '.webmanifest') {
        // 浏览器按域名根解析 Web App Manifest 里的图标路径。
        output = rewriteHtmlAssetTokens(input, { siteRoot, sitePrefix });
      } else {
        // 动态 import、fetch 以及 webpack / Vite 运行时里的资源地址只存在于分块内部；
        // 仅改写站点内确实存在的文件与框架运行时签名，其余字符串保持原样。
        output = rewriteJsAssetUrls(input, { siteRoot, sitePrefix, externallyHosted });
      }
      if (output !== input) writeFileSync(abs, output);
    }
  }
  visit(siteRoot);
}

// Full builds wipe the output; targeted builds keep the other sites intact.
if (!only) rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'sites'), { recursive: true });
// Root-level Pages assets: a custom 404, crawler hints, a static favicon and the
// sitemap generated from the registry (never maintained by hand).
for (const file of ['index.html', '404.html', 'robots.txt', 'favicon.svg']) {
  cpSync(resolve(root, file), join(out, file));
}
const homepage = resolveHomepage(root);
cpSync(registryPath, join(out, 'sites/registry.json'));
writeFileSync(join(out, '.nojekyll'), '');

let built = 0;
for (const site of registry.sites) {
  if (only && !only.includes(site.slug)) continue;
  const path = resolve(root, 'sites', site.slug);
  if (!existsSync(path)) throw new Error('站点目录不存在：' + site.slug);
  const dest = join(out, 'sites', site.slug);
  rmSync(dest, { recursive: true, force: true });
  const source = sources.get(site.slug);
  if (source?.kind === 'vite') {
    // Skip a full reinstall when node_modules already matches the lockfile.
    // CI runners always start clean, so they still run npm ci (served by the npm cache).
    const lockPath = join(path, 'package-lock.json');
    const stampPath = join(path, 'node_modules', '.page-mirror-lock');
    const lockHash = existsSync(lockPath)
      ? createHash('sha256').update(readFileSync(lockPath)).digest('hex')
      : 'no-lock';
    const installed = existsSync(join(path, 'node_modules')) && existsSync(stampPath) &&
      readFileSync(stampPath, 'utf8') === lockHash;
    if (!installed) {
      runNpm(['ci', '--ignore-scripts', '--no-audit', '--no-fund'], path);
      mkdirSync(join(path, 'node_modules'), { recursive: true });
      writeFileSync(stampPath, lockHash);
    }
    runNpm(['run', 'build'], path);
    if (!existsSync(join(path, 'dist/index.html'))) throw new Error('Vite 产物缺少 index.html：' + site.slug);
    cpSync(join(path, 'dist'), dest, { recursive: true });
  } else {
    copyStatic(path, dest);
    const sitePrefix = new URL(homepage).pathname.replace(/\/+$/, '') + '/sites/' + site.slug + '/';
    rewriteLocalAssetUrls(dest, sitePrefix, new URL(site.sourceUrl).origin);
  }
  if (!existsSync(join(dest, 'index.html'))) throw new Error('站点缺少 index.html：' + site.slug);
  built++;
}

// Sitemap is written after the loop so it only advertises sites that really exist
// in this build (a --only build intentionally keeps previously built sites).
const availableSlugs = new Set(readdirSync(join(out, 'sites'), { withFileTypes: true })
  .filter(ent => ent.isDirectory() && existsSync(join(out, 'sites', ent.name, 'index.html')))
  .map(ent => ent.name));
writeFileSync(join(out, 'sitemap.xml'), buildSitemap(registry, homepage, availableSlugs));

const missing = only ? registry.sites.filter(site => !existsSync(join(out, 'sites', site.slug, 'index.html'))) : [];
console.log(`部署目录已生成：${out}；本次构建 ${built}/${registry.sites.length} 个站点` + (only ? `（--only=${only.join(',')}）` : '（全量）'));
console.log(`sitemap.xml：${availableSlugs.size + 1} 个 URL（根目录 + ${availableSlugs.size} 个已发布站点），base=${homepage}`);
if (missing.length) {
  console.warn(`注意：另有 ${missing.length} 个站点未包含在当前产物中，部署前请运行不带 --only 的全量构建。`);
}
