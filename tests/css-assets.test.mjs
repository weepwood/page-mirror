import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {scanCssAssets,formatCssReport} from '../scripts/audit-css-assets.mjs';
import {rewriteInlineStyleAssetUrls} from '../scripts/rewrite-inline-assets.mjs';

test('产物 CSS 审计区分缺失文件、外部资源和可修复根路径',t=>{
  const dir=mkdtempSync(join(tmpdir(),'mirror-css-audit-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const site=join(dir,'sites','demo');
  mkdirSync(join(site,'assets'),{recursive:true});
  writeFileSync(join(site,'assets','font.woff2'),'font');
  writeFileSync(join(site,'index.html'),
    '<style>@font-face{src:url(/assets/font.woff2)}.a{background:url(./missing.png)}</style>'+
    '<script>const foo="url(/assets/font.woff2)"</script>');
  writeFileSync(join(site,'assets','style.css'),
    '.a{background:url(https://cdn.example/logo.svg)} .b{background:url(/absent.png)}');
  const result=scanCssAssets(dir);
  assert.equal(result.totals.rootFixable,1);
  assert.equal(result.totals.missingRelative,1);
  assert.equal(result.totals.missingRoot,1);
  assert.match(formatCssReport(result),/demo/);
  const source='<style>@font-face{src:url(/assets/font.woff2)}</style>';
  const updated=rewriteInlineStyleAssetUrls(source,site,join(site,'index.html'));
  writeFileSync(join(site,'index.html'),updated);
  const rescanned=scanCssAssets(dir);
  assert.equal(rescanned.totals.rootFixable,0);
});

test('CSS 审计不把评论、data URL 或脚本字符串当成本地资源',t=>{
  const dir=mkdtempSync(join(tmpdir(),'mirror-css-safe-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const site=join(dir,'sites','demo');
  mkdirSync(site,{recursive:true});
  writeFileSync(join(site,'index.html'),
    '<style>/* url(/fake.png) */ .x{background:url(data:image/png;base64,abc)}</style>'+
    '<script>let x="url(/fake.png)"</script>');
  assert.deepEqual(scanCssAssets(dir).sites[0].problems,[]);
});

test('CSS 审计先还原 style 属性里的 HTML 实体再比对文件',t=>{
  const dir=mkdtempSync(join(tmpdir(),'mirror-css-entities-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const site=join(dir,'sites','demo');
  mkdirSync(join(site,'_astro'),{recursive:true});
  writeFileSync(join(site,'_astro','logo.svg'),'<svg/>');
  writeFileSync(join(site,'index.html'),
    '<li style="mask-image:url(&quot;./_astro/logo.svg&quot;)"></li>'+
    '<li style="mask-image:url(&#x27;./_astro/absent.svg&#x27;)"></li>');
  const {problems}=scanCssAssets(dir).sites[0];
  assert.deepEqual(problems.map(p=>[p.category,p.url]),[['relative-missing',"'./_astro/absent.svg'"]]);
});

test('CSS 审计忽略脚本正文里的 style 字符串与文档内 SVG 片段引用',t=>{
  const dir=mkdtempSync(join(tmpdir(),'mirror-css-script-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const site=join(dir,'sites','demo');
  mkdirSync(site,{recursive:true});
  writeFileSync(join(site,'index.html'),
    '<script>const data={markup:"<i style=\\"background:url(./ghost.png)\\">"};</script>'+
    '<svg><path style="clip-path:url(%23clip0_88_19)"/></svg>');
  assert.deepEqual(scanCssAssets(dir).sites[0].problems,[]);
});

test('CSS 审计按构建根解析已发布的仓库子路径前缀',t=>{
  const dir=mkdtempSync(join(tmpdir(),'mirror-css-own-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const site=join(dir,'sites','demo');
  mkdirSync(join(site,'assets'),{recursive:true});
  writeFileSync(join(site,'assets','font.woff2'),'font');
  writeFileSync(join(site,'assets','style.css'),
    '@font-face{src:url(/page-mirror/sites/demo/assets/font.woff2)} .b{background:url(/page-mirror/sites/demo/absent.png)}');
  const result=scanCssAssets(dir);
  assert.equal(result.totals.rootFixable,0);
  assert.equal(result.totals.missingRelative,0);
  assert.equal(result.totals.missingRoot,1);
});
