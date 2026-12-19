/* 全站左侧栏(站标、今日 / 移动端 App / GitHub / Chrome 插件 / 全部方向、配置 agent、底部登录和 GitHub;手机上收成顶栏 + 抽屉)。各页 <script src="/acct.js?v=N" defer> 引入(stringers.io 在 Cloudflare 后面,js 缓存 4 小时:改了这个文件就把各模板里的 v 加一),自己插样式和按钮。
   登录 = 手机号 + 短信验证码(/mcp/key/send、/mcp/key/verify,门 worth-mcp 管),拿到的专属 MCP 地址存在 localStorage。
   配置 agent = 一段写好地址的话,复制给用户自己的 agent,让它自己把 MCP 配好(不用用户进终端)。 */
(function () {
  var KEY = 'worth_acct';
  // 首次来访(2026-11-11):记下第一次落在哪页、从哪个站来、链接上带的 from,领地址时带给门(calls.jsonl 的 src),用来算哪类页面带来安装。只存路径和来源域名。
  var FT = 'worth_first', FROM = (/[?&]from=([\w.-]{1,40})/.exec(location.search) || [])[1] || '';
  try {
    if (!localStorage.getItem(FT)) {
      var rf = ''; try { rf = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
      if (/(^|\.)stringers\.io$/.test(rf)) rf = '';
      // 2026-11-26:ChatGPT 等 AI 的外链会清掉 referrer,只在地址上带 ?utm_source=chatgpt.com;没有来源站时拿它兜底(门的 src 白名单只收 p/r/f/l/h,所以放进 r)
      if (!rf) rf = ((/[?&]utm_source=([\w.-]{1,60})(?:[&#]|$)/i.exec(location.search) || [])[1] || '').toLowerCase();
      localStorage.setItem(FT, JSON.stringify({ p: location.pathname.slice(0, 120), r: rf.slice(0, 60), f: FROM, t: Math.floor(Date.now() / 1000) }));
    }
    if (FROM) sessionStorage.setItem('worth_from', FROM);
  } catch (e) {}
  function srcInfo() {
    var o = {}; try { o = JSON.parse(localStorage.getItem(FT) || '{}'); o.l = sessionStorage.getItem('worth_from') || ''; } catch (e) {}
    o.h = location.pathname.slice(0, 120); return o;
  }
  // 英文版(11-07):/en/… 是 articles/en.py 整页翻的,这个文件的中文串也由它翻成 /en/acct.js。英文页里站内链接加 /en;问一问、我的、接入页没有英文版,仍链中文
  var EN = /^en/.test(document.documentElement.lang || ''), LP = EN ? '/en' : '';
  function lp(h) { return LP + h; }
  function here() { return location.pathname.replace(/^\/en(?=\/)/, '').replace(/index\.html$/, ''); }
  // 右上角切换语言:记 cookie wl(Caddy 按它和浏览器语言决定第一次去哪个版本),跳到另一版同一页
  function langLink(cls) {
    var p = here(), en = /^\/($|all\.html|about\.html|today\.html|start\.html|(m|o|hot|apps|appdb|github|ext|web|news|plays|chat|me)\/)/.test(p);
    var to = EN ? p : (en ? '/en' + p : '/en/');
    return '<a class="' + cls + '" href="' + to + location.search.replace(/[?&]twclid=[^&]*/, '') + '" onclick="document.cookie=\'wl=' + (EN ? 'zh' : 'en') + ';path=/;max-age=31536000;samesite=lax\'">' + (EN ? '中文' : 'EN') + '</a>';
  }
  var css = '' +
    '.wa-menu{position:absolute;top:30px;right:0;min-width:140px;background:var(--bg,#fcfcfb);border:1px solid var(--line,#e6e5e0);border-top:2px solid var(--ink,#0b0b0b);padding:4px 0;display:none;box-shadow:0 8px 24px rgba(0,0,0,.08)}.wa-menu.on{display:block}' +
    '.wa-menu a{display:block;padding:9px 14px}.wa-menu a:hover{background:var(--chip,#f1f0ec)}' +
    '.wa-mask{position:fixed;inset:0;background:rgba(20,20,19,.45);z-index:100;display:flex;align-items:flex-start;justify-content:center;padding:12vh 16px 16px;overflow:auto}' +
    '.wa-box{width:100%;max-width:400px;background:var(--bg,#fcfcfb);color:var(--ink,#0b0b0b);border-top:3px solid var(--ink,#0b0b0b);border-radius:2px;padding:26px 28px 22px;box-shadow:0 20px 60px rgba(0,0,0,.22);position:relative;font:15px/1.6 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif}' +
    '.wa-box.wide{max-width:540px}' +
    '.wa-box h3{margin:0 0 4px;font-size:24px;font-weight:700;letter-spacing:.02em;font-family:"Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC",Georgia,serif}.wa-box .wa-sub{margin:0 0 20px;color:var(--ink2,#52514e);font-size:14px}' +
    '.wa-x{position:absolute;top:14px;right:16px;font-size:22px;line-height:1;cursor:pointer;color:var(--ink3,#8a8984);background:none;border:0}' +
    '.wa-f{position:relative;margin-bottom:12px}.wa-box input{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:16px;height:46px;padding:0 12px;border:1px solid var(--line,#e6e5e0);border-radius:3px;background:var(--card,#fff);color:inherit;outline:none}' +
    '.wa-box input:focus{border-color:var(--ink,#0b0b0b)}.wa-f.has-btn input{padding-right:110px}' +
    '.wa-f.has-cc{display:flex;gap:8px}.wa-f.has-cc .cc{flex:0 0 112px;height:46px;font:inherit;font-size:14px;border:1px solid var(--line,#e6e5e0);border-radius:3px;background:var(--card,#fff);color:inherit;padding:0 6px}.wa-f.has-cc input{flex:1;min-width:0}@media (max-width:640px){.wa-f.has-cc .cc{flex-basis:92px}}' +
    '.wa-in{position:absolute;right:6px;top:6px;height:34px;padding:0 10px;font:inherit;font-size:14px;color:var(--acc,#2a78d6);background:none;border:0;cursor:pointer;white-space:nowrap}.wa-in:disabled{color:var(--ink3,#8a8984);cursor:default}' +
    '.wa-btn{display:block;width:100%;font:inherit;font-size:16px;height:46px;border-radius:3px;border:0;background:var(--ink,#0b0b0b);color:var(--bg,#fcfcfb);cursor:pointer;letter-spacing:.1em}.wa-btn:disabled{opacity:.5;cursor:default}' +
    '.wa-btn.g{background:transparent;color:var(--ink,#0b0b0b);border:1px solid var(--line,#e6e5e0);height:36px;width:auto;display:inline-block;padding:0 14px;font-size:13.5px;letter-spacing:0}' +
    '.wa-msg{font-size:13px;color:var(--ink2,#52514e);min-height:20px;margin:-4px 0 8px}.wa-msg.e{color:#c2410c}' +
    '.wa-prompt{display:block;width:100%;box-sizing:border-box;height:200px;font:13px/1.65 ui-monospace,SFMono-Regular,Menlo,monospace;background:var(--chip,#f1f0ec);border:0;border-radius:3px;padding:12px 14px;color:inherit;resize:none;margin:0 0 12px}' +
    '.wa-works{font-size:12.5px;color:var(--ink3,#8a8984);margin:10px 0 16px}.wa-ask{font-size:14px;color:var(--ink2,#52514e);margin:0 0 14px;padding-top:14px;border-top:1px solid var(--line,#e6e5e0)}.wa-ask b{color:var(--ink,#0b0b0b);font-weight:500}' +
    '.wa-box details{font-size:13.5px;color:var(--ink2,#52514e);margin-bottom:10px}.wa-box summary{cursor:pointer}.wa-box details code{display:block;margin:8px 0;font:12.5px/1.5 ui-monospace,Menlo,monospace;background:var(--chip,#f1f0ec);border-radius:3px;padding:8px 10px;word-break:break-all;color:var(--ink,#0b0b0b)}' +
    '.wa-use{margin:0 0 18px;padding:0;list-style:none}.wa-use li{padding:10px 0;border-top:1px solid var(--line,#e6e5e0)}.wa-use li:first-child{border-top:0;padding-top:2px}.wa-use b{display:block;font-size:15px}.wa-use q{display:block;margin:3px 0 2px;color:var(--ink,#0b0b0b);font-size:14px}.wa-use q:before{content:"「"}.wa-use q:after{content:"」"}.wa-use span{font-size:13px;color:var(--ink2,#52514e)}' +
    '.wa-use.s li{padding:7px 0}.wa-use.s q{margin:0;font-size:13.5px}.wa-uh{font-size:13px;color:var(--ink3,#8a8984);margin:16px 0 4px;padding-top:14px;border-top:1px solid var(--line,#e6e5e0)}' +
    // 左侧栏(纸面:和页面同色,一道细线分开);900px 以下收成顶栏 + 抽屉
    'body{padding-left:var(--sbw)}html{--sbw:232px}' +
    '.wa-sb{position:fixed;left:0;top:0;bottom:0;width:var(--sbw);box-sizing:border-box;display:flex;flex-direction:column;font:13.5px/1.3 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;z-index:60;-webkit-font-smoothing:antialiased;background:var(--bg,#fcfcfb);border-right:1px solid var(--line,#e6e5e0);padding:20px 12px 14px}' +
    '.wa-sb a{text-decoration:none;cursor:pointer}.wa-sb svg{width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}' +
    '.wa-sb .wa-hd{display:flex;align-items:center;gap:10px;padding:0 8px 22px;color:var(--ink,#0b0b0b)}.wa-sb .wa-mk{width:30px;height:30px;border-radius:7px;flex:none}' +
    '.wa-sb .wa-hd b{display:block;font:700 16.5px/1.2 "Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC",Georgia,serif;letter-spacing:.03em}.wa-sb .wa-hd small{display:block;font-size:11.5px;color:var(--ink3,#8a8984);margin-top:3px}' +
    '.wa-sb .wa-nav{display:flex;flex-direction:column;gap:2px}.wa-sb .wa-sp{flex:1}' +
    '.wa-sb .wa-it{display:flex;align-items:center;gap:11px;height:34px;padding:0 10px;border-radius:7px;white-space:nowrap;color:var(--ink2,#52514e)}.wa-sb .wa-it svg{color:var(--ink3,#8a8984)}' +
    '.wa-sb .wa-it:hover{background:var(--chip,#f1f0ec);color:var(--ink,#0b0b0b)}.wa-sb .wa-it.on{background:var(--chip,#f1f0ec);color:var(--ink,#0b0b0b);font-weight:600}.wa-sb .wa-it.on svg{color:var(--ink,#0b0b0b)}' +
    '.wa-sb .wa-cta{margin-bottom:8px}.wa-sb .wa-cta .wa-it{border:1px solid var(--line,#e6e4de);background:var(--card,#fff);color:var(--ink,#0b0b0b);font-weight:600;height:38px}.wa-sb .wa-cta .wa-it svg{color:#0f7b58}.wa-sb .wa-cta .wa-it:hover{border-color:var(--ink,#0b0b0b)}.wa-sb .wa-cta .wa-it::after{content:"";width:6px;height:6px;border-radius:50%;background:#12b76a;box-shadow:0 0 0 3px rgba(18,183,106,.16);margin-left:auto}' +
    '.wa-sb .wa-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#e5484d;margin-left:7px;vertical-align:middle;position:relative;top:-1px}.wa-sb .wa-dot[hidden]{display:none}' +
    '.wa-sb button.wa-it{border:0;background:none;margin:0;font:inherit;cursor:pointer;width:100%;text-align:left;color:var(--ink3,#8a8984)}.wa-sb .wa-more em{font-style:normal;margin-left:auto;transition:transform .15s}.wa-sb .wa-more[aria-expanded=true] em{transform:rotate(90deg)}.wa-sb .wa-sub[hidden]{display:none}.wa-sb .wa-sub .wa-it{padding-left:20px;height:31px;font-size:13px}' +
    '.wa-sb .wa-lb{font-size:11.5px;color:var(--ink3,#8a8984);padding:22px 10px 7px;letter-spacing:.06em}' +
    '.wa-sb .wa-ft{display:flex;align-items:center;gap:6px;border-top:1px solid var(--line,#e6e5e0);padding-top:12px;margin:0 -2px}' +
    '.wa-sb .wa-me{flex:1;display:flex;align-items:center;gap:9px;height:36px;padding:0 8px;border-radius:7px;color:var(--ink2,#52514e);min-width:0}.wa-sb .wa-me:hover{background:var(--chip,#f1f0ec);color:var(--ink,#0b0b0b)}' +
    '.wa-sb .wa-av{width:24px;height:24px;border-radius:50%;background:var(--chip,#f1f0ec);border:1px solid var(--line,#e6e5e0);display:grid;place-items:center;color:var(--ink2,#52514e);font-size:10.5px;font-weight:600;flex:none}.wa-sb .wa-av svg{width:13px;height:13px}' +
    '.wa-sb .wa-gh{display:grid;place-items:center;width:34px;height:34px;border-radius:7px;color:var(--ink3,#8a8984)}.wa-sb .wa-gh:hover{background:var(--chip,#f1f0ec);color:var(--ink,#0b0b0b)}.wa-sb .wa-gh svg{fill:currentColor;stroke:none}' +
    '.wa-sb .wa-menu{top:auto;bottom:52px;left:0;right:auto;min-width:160px}' +
    '.wa-sb .sb-new{border:1px solid var(--line,#e6e5e0);margin-bottom:6px;color:var(--ink,#0b0b0b);font-weight:600}.wa-sb .wa-lb.l1{padding-top:10px}' +
    '@media(min-width:901px){.wa-sb:not(.wa-chat) .wa-nav:has(.sb-new),.wa-sb:not(.wa-chat) .wa-lb:has(+.sb-h){display:none}.wa-sb:not(.wa-chat) .sb-h{visibility:hidden}}' +
    '.wa-sb .sb-h{flex:1;min-height:40px;overflow-y:auto;display:flex;flex-direction:column;gap:1px;margin-right:-6px;padding-right:6px}' +
    '.wa-sb .sb-h a{display:block;flex:none;padding:7px 10px;border-radius:7px;color:var(--ink2,#52514e);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wa-sb .sb-h a:hover,.wa-sb .sb-h a.on{background:var(--chip,#f1f0ec);color:var(--ink,#0b0b0b)}' +
    '.wa-sb .sb-h .none{padding:6px 10px;color:var(--ink3,#8a8984);font-size:12.5px}.wa-sb .sb-u{flex:none;margin-bottom:10px}' +
    '@view-transition{navigation:auto}.wa-sb{view-transition-name:wa-sb}.wa-sbm{view-transition-name:wa-sbm}.wa-tb{view-transition-name:wa-tb}.wa-lg.fx{view-transition-name:wa-lg}::view-transition-old(root),::view-transition-new(root){animation-duration:.14s}' +
    '.wa-fq{position:fixed;right:24px;bottom:28px;z-index:55;display:flex;align-items:center;gap:8px;height:46px;padding:0 18px 0 14px;border-radius:999px;background:var(--ink,#0b0b0b);color:var(--bg,#fcfcfb);font:600 15px/1 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;text-decoration:none;box-shadow:0 8px 28px rgba(0,0,0,.22)}.wa-fq svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}@media (max-width:900px){.wa-fq{right:14px;bottom:calc(74px + env(safe-area-inset-bottom))}}' +
    '.wa-sbm{display:none}' +
    // 关注 X:电脑在侧栏底部,手机在正文末尾(页脚前)一行
    '.wa-sb .wa-xf{display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:9px 10px;border-radius:8px;color:var(--ink2,#52514e);line-height:1.35}.wa-sb .wa-xf:hover{background:var(--chip,#f1f0ec);color:var(--ink,#0b0b0b)}' +
    '.wa-sb .wa-xf svg,.wa-xl svg{fill:currentColor;stroke:none;flex:none}.wa-sb .wa-xf small{display:block;font-size:11.5px;color:var(--ink3,#8a8984)}.wa-sb .wa-xf b{font-weight:600;color:var(--ink,#0b0b0b)}' +
    '.wa-xl{display:none;max-width:760px;margin:28px auto 8px;padding:14px 16px;box-sizing:border-box;border-top:1px solid var(--line,#e6e5e0);border-bottom:1px solid var(--line,#e6e5e0);font:14.5px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;color:var(--ink2,#52514e);align-items:center;gap:10px}' +
    '.wa-xl a{color:var(--acc,#2a78d6);text-decoration:none;font-weight:600}.wa-xl svg{width:16px;height:16px;color:var(--ink,#0b0b0b)}' +
    '@media (max-width:900px){.wa-xl{display:flex}}' +
    // 手机:页面自己的顶栏(方向页、单品页的 header.top)和侧栏的顶栏重复,收掉;顶栏右边一个「关注」
    '@media (max-width:900px){body > header.top{display:none}}' +
    '.wa-lg{display:inline-flex;align-items:center;height:28px;padding:0 10px;border:1px solid var(--line,#e6e5e0);border-radius:999px;font:600 12px/1 -apple-system,BlinkMacSystemFont,sans-serif;color:var(--ink2,#52514e);text-decoration:none;letter-spacing:.02em}.wa-lg:hover{color:var(--ink,#0b0b0b)}' +
    '.wa-lg.fx{position:fixed;top:14px;right:18px;z-index:61;background:var(--bg,#fcfcfb)}@media (max-width:900px){.wa-lg.fx{display:none}}.wa-sbm .wa-lg{margin-left:auto;margin-right:8px;height:32px}.wa-sbm .wa-lg + .wa-xb{margin-left:0}' +
    '.wa-sbm .wa-xb{margin-left:auto;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:1px solid var(--line,#e6e5e0);border-radius:999px;font:500 13px/1 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;color:var(--ink,#0b0b0b);text-decoration:none}.wa-sbm .wa-xb svg{width:13px;height:13px;fill:currentColor;stroke:none}' +
    // 首页、方向页:「直接问」的输入框,发出去就到 /chat/
    '.wa-ask{margin:22px 0 6px;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif}.wa-ask b{display:block;font-size:14px;font-weight:600;margin:0 0 8px;color:var(--ink,#0b0b0b)}.wa-ask b span{font-weight:400;color:var(--ink3,#8a8984);margin-left:6px}' +
    '.wa-ask form{display:flex;gap:8px;align-items:center;border:1px solid var(--ink,#0b0b0b);border-radius:14px;padding:6px 6px 6px 14px;background:var(--card,#fff)}.wa-ask input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;font-size:16px;height:36px;color:var(--ink,#0b0b0b)}' +
    '.wa-ask button{flex:none;height:36px;padding:0 14px;border-radius:10px;border:0;background:var(--ink,#0b0b0b);color:var(--bg,#fcfcfb);font:inherit;font-size:14.5px;font-weight:600;cursor:pointer}' +
    '.wa-ask .ch{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.wa-ask .ch a{font-size:13px;color:var(--ink2,#52514e);border:1px solid var(--line,#e6e5e0);border-radius:999px;padding:4px 10px;text-decoration:none}.wa-ask .ch a:hover{color:var(--ink,#0b0b0b);border-color:var(--ink3,#8a8984)}' +
    // 方向页、单品页末尾:接着看三个方向
    '.wa-more{max-width:760px;margin:36px auto 0;padding:0 16px;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif}.wa-more h4{margin:0 0 6px;font-size:13px;font-weight:500;color:var(--ink3,#8a8984);letter-spacing:.06em}' +
    '.wa-more a{display:flex;gap:12px;align-items:flex-start;padding:14px 0;border-top:1px solid var(--line,#e6e5e0);color:var(--ink,#0b0b0b);text-decoration:none}.wa-more a:hover b{text-decoration:underline}' +
    '.wa-more i{flex:none;width:26px;height:26px;border-radius:6px;display:grid;place-items:center;font:700 14px/1 Georgia,serif;font-style:normal;background:var(--ink,#0b0b0b);color:var(--bg,#fcfcfb)}' +
    '.wa-more b{display:block;font-size:15.5px;line-height:1.5;font-weight:600}.wa-more span{display:block;font-size:13px;color:var(--ink2,#52514e);margin-top:3px;line-height:1.5}' +
    '@media (max-width:900px){html{--sbw:0px}.wa-sb{width:232px;transform:translateX(-102%);transition:transform .22s cubic-bezier(.2,.8,.2,1)}.wa-sb.open{transform:none;box-shadow:0 0 0 100vmax rgba(0,0,0,.28)}' +
    '.wa-sbm{display:flex;align-items:center;gap:10px;height:52px;padding:0 14px;border-bottom:1px solid var(--line,#e6e5e0);font:600 17px "Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC",Georgia,serif;position:sticky;top:0;background:var(--bg,#fcfcfb);z-index:50;color:var(--ink,#0b0b0b)}.wa-sbm img{width:24px;height:24px;border-radius:6px}' +
    '.wa-sbm button{display:flex;background:none;border:0;padding:6px;margin-left:-6px;color:var(--ink,#0b0b0b);cursor:pointer}.wa-sbm svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round}}' +
    '.wa-g{margin-top:16px}.wa-g.only{margin:4px 0 6px}.wa-gb{display:flex;justify-content:center;min-height:44px}.wa-or{display:flex;align-items:center;gap:12px;font-size:12px;color:var(--ink3,#8a8984);margin:0 0 14px}.wa-or:before,.wa-or:after{content:"";flex:1;height:1px;background:var(--line,#e6e5e0)}' +
    '.wa-tiny{font-size:12px;color:var(--ink3,#8a8984);margin:12px 0 0;text-align:center}.wa-tiny a{cursor:pointer}' +
    '@media (max-width:640px){.wa-box{padding:22px 20px 18px}.wa-mask{padding-top:8vh}}';

  function acct() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function save(a) { try { a ? localStorage.setItem(KEY, JSON.stringify(a)) : localStorage.removeItem(KEY); window.dispatchEvent(new Event('worth-acct')); } catch (e) {} }
  function post(p, b) {
    return fetch(p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })
      .then(function (r) { return r.json().catch(function () { return { error: '服务器没响应,稍后再试' }; }); });
  }
  function copy(text, btn) {
    var ok = function () { var t = btn.textContent; btn.textContent = '已复制 ✓'; setTimeout(function () { btn.textContent = t; }, 2000); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} ta.remove(); }
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstChild; }

  /* 登录埋点(2026-11-14):登录框里每一步发一条到 /mcp/key/lev(门写 login.jsonl);门那边在发码 / 验码 / Google 验证时再记结果。
     同一次打开登录框用一个 sid 串起来。不记手机号、邮箱、验证码、token。拉数:deploy/worth-mcp/loginstat.py */
  var LG = { sid: '' }, LC = { t: 0, el: null };
  document.addEventListener('click', function (e) { LC.t = Date.now(); LC.el = e.target; }, true);
  function lvid() { try { var v = localStorage.getItem('ws_v'); if (!v) { v = Math.random().toString(36).slice(2, 12); localStorage.setItem('ws_v', v); } return v; } catch (e) { return ''; } }
  function lmeta() {
    var o = { v: lvid(), sid: LG.sid, p: location.pathname.slice(0, 120), en: EN ? 1 : 0, dev: (innerWidth < 760 || /Mobi|Android|iPhone/i.test(navigator.userAgent)) ? 'm' : 'd' };
    if (navigator.webdriver) o.wd = 1; return o;
  }
  function lev(e, x) {
    if (!LG.sid) return;
    var d = lmeta(); d.e = e; d.s = Math.round((Date.now() - LG.t0) / 1000);
    for (var k in (x || {})) d[k] = x[k];
    if (/^(phone_|sms_|code_|google_click)/.test(e)) LG.last = e;
    try { if (navigator.sendBeacon) navigator.sendBeacon('/mcp/key/lev', JSON.stringify(d)); else fetch('/mcp/key/lev', { method: 'POST', body: JSON.stringify(d), keepalive: true }); } catch (e2) {}
  }
  function guessSrc() {      // 调 WorthAcct.login() 的页面没传来源时,看刚才点的是什么
    var e = LC.el; if (!e || Date.now() - LC.t > 3000 || !e.closest) return 'other';
    if (e.closest('.it')) return 'app_row';      // App 库列表里点了一行
    var b = e.closest('a,button,[onclick]'), t = b ? (b.textContent || '').replace(/\s+/g, '').slice(0, 30) : '';
    if (/查一下|Look ?up/i.test(t)) return 'ads_lookup';
    if (/复制|token|Copy/i.test(t)) return 'copy_token';
    if (/配置|agent|安装|Install|Set ?up/i.test(t)) return 'config';
    if (/登录后|看全部|解锁|更多|Sign in to|See all|Unlock|more/i.test(t)) return 'gate';
    if (e.closest('.wa-ft,.wa-top,.wa-mbar,header,nav')) return 'topbar';
    return 'other';
  }
  addEventListener('blur', function () {      // Google 按钮在它自己的 iframe 里,点下去时焦点落进 iframe、窗口失焦
    setTimeout(function () { var a = document.activeElement; if (LG.sid && !LG.gc && a && a.tagName === 'IFRAME' && mask && mask.contains(a)) { LG.gc = 1; lev('google_click'); } }, 0);
  });
  addEventListener('pagehide', function () { if (LG.sid && !LG.done) { lev('login_close', { last: LG.last || 'none', why: 'leave' }); LG.sid = ''; } });

  function promptFor(u) {
    return '请帮我把「什么值得做」接到你这里。它是一个远程 MCP 服务器(Streamable HTTP),名字叫 stringer,地址是下面单独这一行:\n\n' +
      u + '\n\n' +
      '地址请整行原样复制,不要重打,末尾不要带任何标点或引号(wt_ 开头的口令共 27 位)。\n\n' +
      '按你所在的客户端来加,已有的配置别覆盖:\n' +
      '- Claude Code:运行 claude mcp add --transport http --scope user stringer 后面跟上面的地址\n' +
      '- Cursor:在 ~/.cursor/mcp.json 的 mcpServers 里加一项 stringer,url 填上面的地址\n' +
      '- Codex:在 ~/.codex/config.toml 里加 [mcp_servers.stringer],url 填上面的地址\n' +
      '- 其他客户端(Trae、Windsurf……):按你自己的方式添加;如果你改不了自己的配置,告诉我该去哪里手动加\n\n' +
      '加好后如果要重启才生效,告诉我怎么做。接通后先随便调一次工具确认能查到数据,再简单说说我现在可以拿它问些什么。';
  }

  var REPO = 'https://github.com/komako-workshop/stringers';
  var GH = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

  var mask = null;
  function close() {
    if (LG.sid && !LG.done) lev('login_close', { last: LG.last || 'none' });
    LG.sid = '';
    if (mask) { mask.remove(); mask = null; }
  }
  function open(inner, wide) {
    if (mask) { mask.remove(); mask = null; }      // 换内容不算关掉登录框(登录框自己的打开 / 关闭在 loginView / close 里记)
    mask = el('<div class="wa-mask"><div class="wa-box' + (wide ? ' wide' : '') + '"><button class="wa-x" aria-label="关闭">×</button></div></div>');
    mask.firstChild.appendChild(inner);
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
    mask.querySelector('.wa-x').onclick = close;
    document.body.appendChild(mask);
  }

  var USES = [
    ['找方向', '我一个人做 iOS App，最近有哪些小团队能切进去的新机会？', '查热门赛道和刚冒头的早鸟，整理成一张能点开的清单页。'],
    ['扒竞品', '对比 Cal AI 和 BitePal：各赚多少、差评都在骂什么？', '并排看收入、广告和一星差评原话，找两家都没做好的地方。'],
    ['拆一个 App', '深扒一下 Wispr Flow：怎么起量的、靠什么收钱？', '收入、广告、差评、榜单一次拿全，你的 AI 再联网查它怎么起来的。'],
    ['学打法', '预算很少不想投广告，怎么拿到第一批付费用户？', '从真实起量案例里找对得上的做法：步骤、案例、什么时候不灵。']
  ];
  function usesHtml(small) {
    return '<ul class="wa-use' + (small ? ' s' : '') + '">' + USES.map(function (u) {
      return '<li>' + (small ? '' : '<b>' + u[0] + '</b>') + '<q>' + u[1] + '</q>' + (small ? '' : '<span>' + u[2] + '</span>') + '</li>';
    }).join('') + '</ul>';
  }

  function introView() {
    var v = el('<div><h3>接入你的 AI</h3>' +
      '<p class="wa-sub">把「什么值得做」的数据接进你平时用的 AI（Claude、Cursor、Codex、ChatGPT……）。接好以后用大白话问，它去查真实数据，回你一张清单页或一份拆解报告。比如：</p>' +
      usesHtml(false) +
      '<button class="wa-btn ok">登录，复制接入话术</button>' +
      '<p class="wa-tiny">' + (EN ? 'Sign in with Google · Open beta, no card needed · Setup is one paragraph you paste to your agent' : 'Google 或手机号登录 · 公测期无需绑卡 · 复制一段话发给你的 AI 就接好') + '</p></div>');
    v.querySelector('.ok').onclick = function () { loginView(true, false, 'config'); };
    open(v, true);
  }

  /* 全球手机号(2026-11-14,门的 WORTH_INTL_SMS 开关打开才出):手机号前面加区号选择,默认按访客所在国家预选 */
  var DIAL = [['86', '中国大陆', 'CN'], ['1', '美国 / 加拿大', 'US CA'], ['852', '中国香港', 'HK'], ['886', '中国台湾', 'TW'], ['81', '日本', 'JP'], ['65', '新加坡', 'SG'], ['60', '马来西亚', 'MY'], ['61', '澳大利亚', 'AU'], ['44', '英国', 'GB'],
    ['853', '中国澳门', 'MO'], ['82', '韩国', 'KR'], ['64', '新西兰', 'NZ'], ['49', '德国', 'DE'], ['33', '法国', 'FR'], ['31', '荷兰', 'NL'], ['34', '西班牙', 'ES'], ['39', '意大利', 'IT'], ['41', '瑞士', 'CH'], ['46', '瑞典', 'SE'],
    ['91', '印度', 'IN'], ['62', '印度尼西亚', 'ID'], ['63', '菲律宾', 'PH'], ['66', '泰国', 'TH'], ['84', '越南', 'VN'], ['971', '阿联酋', 'AE'], ['972', '以色列', 'IL'], ['55', '巴西', 'BR'], ['52', '墨西哥', 'MX'], ['7', '俄罗斯', 'RU'], ['90', '土耳其', 'TR']];
  function intlOn(v, cf) {
    var s = v.querySelector('.cc'), c = (cf.cc || '').toUpperCase(), pick = '86';
    DIAL.forEach(function (d) { if (d[2].split(' ').indexOf(c) >= 0 && pick === '86') pick = d[0]; });
    s.innerHTML = DIAL.map(function (d) { return '<option value="' + d[0] + '"' + (d[0] === pick ? ' selected' : '') + '>+' + d[0] + ' ' + d[1] + '</option>'; }).join('');
    s.hidden = false; v.querySelector('.wa-f.has-btn').classList.add('has-cc');
    var t = v.querySelector('.wa-tiny'); if (t) t.textContent = '未注册的手机号验证后自动创建账号 · 支持海外号码';
  }

  function loginView(then, reset, src) {
    close();
    LG = { sid: Math.random().toString(36).slice(2, 12), t0: Date.now(), last: '', src: src || guessSrc() };
    lev('login_open', { src: LG.src, reset: reset ? 1 : 0 });
    var viewSent = 0;
    function lview(m, g) { if (viewSent) return; viewSent = 1; lev('login_view', { m: m, g: g }); }
    var v = el('<div><h3>' + (reset ? '换一个新地址' : '登录') + '</h3>' +
      '<p class="wa-sub">' + (reset ? '验证后领到新地址,旧的立刻失效。' : (then ? '登录后就能把「什么值得做」接进你的 agent。' : '用手机号登录,不用设密码。')) + '</p>' +
      '<div class="wa-f has-btn"><select class="cc" hidden aria-label="国家或地区区号"></select><input class="p" type="tel" inputmode="numeric" maxlength="16" placeholder="手机号" autocomplete="tel"><button class="wa-in send">获取验证码</button></div>' +
      '<div class="wa-f"><input class="c" inputmode="numeric" maxlength="6" placeholder="验证码" autocomplete="one-time-code"></div>' +
      '<div class="wa-msg"></div>' +
      '<button class="wa-btn ok">' + (reset ? '换新地址' : '登录') + '</button>' +
      '<p class="wa-tiny">未注册的手机号验证后自动创建账号</p>' +
      '<div class="wa-g" hidden><div class="wa-or"><span>或者</span></div><div class="wa-gb"></div></div></div>');
    // Google 登录(2026-11-11):门那边配了 client id 才出按钮;英文页放在手机号上面。Google 的脚本在国内加载不了,加载不到就不显示
    fetch('/mcp/key/config').then(function (r) { return r.json(); }).catch(function () { return null; }).then(function (cf) {
      if (cf && cf.intl) intlOn(v, cf);
      if (!cf || !cf.google) return lview(['phone'], 'off');
      var gdone = 0, gt = setTimeout(function () { if (!gdone) { gdone = 1; lev('google_load_fail', { why: 'timeout' }); lview(EN && !(cf && cf.intl) ? [] : ['phone'], 'timeout'); } }, 8000);
      var g = v.querySelector('.wa-g'); if (EN && !cf.intl) { g.classList.add('only'); [].forEach.call(v.querySelectorAll('.wa-f,.wa-btn.ok,.wa-tiny,.wa-or'), function (x) { x.style.display = 'none'; }); v.querySelector('.wa-sub').textContent = reset ? 'Sign in again to get a new address. The old one stops working right away.' : 'Sign in with your Google account. No password to set.'; }      // 英文页只留 Google(大陆手机号海外收不了短信)
      var s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
      s.onerror = function () { if (gdone) return; gdone = 1; clearTimeout(gt); lev('google_load_fail', { why: 'script' }); lview(EN && !cf.intl ? [] : ['phone'], 'fail'); };
      s.onload = function () {
        if (gdone) return; gdone = 1; clearTimeout(gt);
        try {
          google.accounts.id.initialize({ client_id: cf.google, ux_mode: 'popup', callback: function (r) {
            say('');
            if (!LG.gc) { LG.gc = 1; lev('google_click', { via: 'callback' }); }
            post('/mcp/key/google', { credential: r.credential, reset: !!reset, src: srcInfo(), lg: lmeta() }).then(function (d) {
              if (d.error) return say(EN ? 'Google sign-in failed. Please try again.' : d.error, 1);
              LG.done = 1; save({ url: d.url, phone: d.email || 'Google' }); bar();
              if (then || reset) configView(); else close();
            });
          } });
          google.accounts.id.renderButton(g.querySelector('.wa-gb'), { theme: 'outline', size: 'large', width: Math.min(360, g.clientWidth || 320), text: 'continue_with', locale: EN ? 'en' : 'zh_CN' });
          g.hidden = false; setTimeout(function () { google.accounts.id.renderButton(g.querySelector('.wa-gb'), { theme: 'outline', size: 'large', width: Math.min(360, g.clientWidth || 320), text: 'continue_with', locale: EN ? 'en' : 'zh_CN' }); }, 0);
          setTimeout(function () { var ok = !!g.querySelector('.wa-gb iframe'); if (!ok) lev('google_load_fail', { why: 'render' }); lview((EN && !cf.intl ? [] : ['phone']).concat(ok ? ['google'] : []), ok ? 'ok' : 'norender'); }, 2500);
        } catch (e) { lev('google_load_fail', { why: 'init' }); lview(EN && !cf.intl ? [] : ['phone'], 'fail'); }
      };
      document.head.appendChild(s);
    });
    var q = function (s) { return v.querySelector(s); }, wait = 0, tm;
    function say(t, e) { q('.wa-msg').textContent = t; q('.wa-msg').className = 'wa-msg' + (e ? ' e' : ''); }
    function cc() { var s = q('.cc'); return s && !s.hidden ? s.value : '86'; }
    function phone() { var d = q('.p').value.replace(/\D/g, ''); return cc() === '86' ? d.replace(/^86(?=1\d{10}$)/, '') : d.replace(new RegExp('^' + cc() + '(?=\\d{6})'), '').replace(/^0+/, ''); }
    function okPhone(p) { return cc() === '86' ? /^1\d{10}$/.test(p) : /^\d{5,14}$/.test(p) && (cc() + p).length <= 15; }
    function badPhone() { var raw = q('.p').value.trim(), d = raw.replace(/\D/g, ''); lev('phone_invalid', { len: d.length, plus: raw.charAt(0) === '+' ? 1 : 0, non1: d.charAt(0) !== '1' ? 1 : 0, cc: cc() }); return say(cc() === '86' ? '请输入 11 位手机号' : '手机号格式不对', 1); }
    function pf() { if (!LG.pf) { LG.pf = 1; lev('phone_focus', { cc: cc() }); } }      // 打开时会自动聚焦,所以按「点了 / 按了键」算
    q('.p').addEventListener('pointerdown', pf); q('.p').addEventListener('keydown', function (e) { if (e.key && e.key.length === 1) pf(); });
    function tick() { var b = q('.send'); if (wait > 0) { b.disabled = true; b.textContent = (wait--) + ' 秒后重发'; } else { clearInterval(tm); b.disabled = false; b.textContent = '重新获取'; } }
    q('.send').onclick = function () {
      var p = phone(); if (!okPhone(p)) return badPhone();
      q('.send').disabled = true; say(''); lev('sms_send', { cc: cc() });
      post('/mcp/key/send', { phone: p, cc: cc(), lg: lmeta() }).then(function (d) {
        if (d.error) { q('.send').disabled = false; return say(d.error, 1); }
        say('验证码已发送,5 分钟内有效'); wait = 60; tick(); tm = setInterval(tick, 1000); q('.c').focus();
      });
    };
    q('.ok').onclick = function () {
      var p = phone(), c = q('.c').value.replace(/\D/g, '');
      if (!okPhone(p)) return badPhone();
      if (c.length < 4) return say('请输入验证码', 1);
      q('.ok').disabled = true; say(''); lev('code_submit', { cc: cc() });
      post('/mcp/key/verify', { phone: p, cc: cc(), code: c, reset: !!reset, src: srcInfo(), lg: lmeta() }).then(function (d) {
        q('.ok').disabled = false; if (d.error) return say(d.error, 1);
        LG.done = 1; save({ url: d.url, phone: cc() === '86' ? p.slice(0, 3) + '****' + p.slice(7) : '+' + cc() + ' ****' + p.slice(-4) }); bar();
        if (then || reset) configView(); else close();
      });
    };
    q('.c').addEventListener('keydown', function (e) { if (e.key === 'Enter') q('.ok').click(); });
    open(v); if (!EN) setTimeout(function () { q('.p').focus(); }, 50);
  }

  function configView() {
    var a = acct(); if (!a) return introView();
    var text = promptFor(a.url);
    var v = el('<div><h3>最后一步：把这段话发给你的 AI</h3>' +
      '<p class="wa-sub">复制下面这段话，粘贴到 Claude、Cursor 或 Codex 的对话框里发出去，它会自己接好。不用开终端，不用找配置文件。</p>' +
      '<textarea class="wa-prompt" readonly></textarea>' +
      '<button class="wa-btn cp">复制这段话</button>' +
      '<p class="wa-works">能改本机文件的 AI 都行：Claude Code、Cursor、Codex、Trae、Windsurf。</p>' +
      '<p class="wa-uh">接好以后，第一句可以这样问（点一下复制）：</p>' + usesHtml(true) +
      '<details><summary>我的客户端不能自己配（ChatGPT、Cherry Studio、网页版聊天……）</summary>' +
      '在它的设置里「添加 MCP 服务器」,类型选 Streamable HTTP(可流式传输的 HTTP),地址填:<code class="u"></code>' +
      '<button class="wa-btn g cu">复制地址</button></details>' +
      '<p class="wa-tiny" style="text-align:left">地址就是你的钥匙,别发到公开的地方。泄露了可以<a class="rs">换一个新地址</a>。</p>' +
      '<p class="wa-tiny" style="text-align:left;margin-top:6px">Claude Code 插件、skill 和命令行都开源在 <a href="' + REPO + '" target="_blank" rel="noopener">github.com/komako-workshop/stringers</a>。</p></div>');
    v.querySelector('.wa-prompt').value = text;
    v.querySelector('.u').textContent = a.url;
    v.querySelector('.cp').onclick = function () { copy(text, this); };
    v.querySelectorAll('.wa-use.s q').forEach(function (q) { q.style.cursor = 'pointer'; q.title = '点一下复制'; q.onclick = function () { var t = q.textContent; try { navigator.clipboard.writeText(t); } catch (e) {} q.style.opacity = '.45'; setTimeout(function () { q.style.opacity = ''; }, 700); }; });
    v.querySelector('.cu').onclick = function () { copy(a.url, this); };
    v.querySelector('.rs').onclick = function () { loginView(false, true, 'reset'); };
    open(v, true);
  }

  // 左侧栏:站标、问一问 / 今日 / 移动端 App / GitHub / Chrome 插件 / 全部方向(11-07 起爆款单品下掉)、配置 agent(/start.html:讲 MCP 能做什么、背后有哪些库);底部登录和 GitHub
  var IC = {
    chat: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-width="2.4"/>',
    today: '<path d="M4 4h12v16H6a2 2 0 0 1-2-2z"/><path d="M16 8h4v10a2 2 0 0 1-2 2h-2"/><path d="M8 8h4M8 12h4M8 16h2"/>',
    waves: '<path d="M3 17l5-5 4 4 9-9"/><path d="M15 7h6v6"/>',
    early: '<path d="M12 20V11"/><path d="M12 11C12 6.5 8 4 4 4c0 4 2.5 7 8 7z"/><path d="M12 14c0-3.5 3.2-6 8-6 0 3.5-2.5 6-8 6z"/>',
    all: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" stroke-width="2.6"/>',
    hot: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    app: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-6h4v6"/>',
    db: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
    ext: '<path d="M10 4.5a2 2 0 0 1 4 0V6h3a1 1 0 0 1 1 1v3h1.5a2 2 0 0 1 0 4H18v3a1 1 0 0 1-1 1h-3v-1.5a2 2 0 0 0-4 0V18H7a1 1 0 0 1-1-1v-3H4.5a2 2 0 0 1 0-4H6V7a1 1 0 0 1 1-1h3z"/>',
    agent: '<rect x="2.5" y="3.5" width="19" height="17" rx="2.5"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    game: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><path d="M15.5 11.5h.01M17.5 13.5h.01" stroke-width="2.4"/>',
    dir: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    design: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><circle cx="17" cy="17" r="3.5"/>',
    me: '<path d="M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z"/><path d="M4 21a8 8 0 0 1 16 0"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }
  var MARK = '/logos/brand.svg';
  var XH = EN ? 'stringershq' : 'stringers_cn', XU = 'https://x.com/' + XH, XI = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M18.9 1.2h3.7l-8 9.2 9.4 12.4h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9zm-1.3 19.4h2L6.5 3.3H4.3z"/></svg>';
  var sb = null;

  // 底部账号:没登录是「登录」,登录了是手机号,点开有配置 / 换地址 / 退出
  function bar() {
    if (!sb) return;
    var a = acct(), ft = sb.querySelector('.wa-ft');
    ft.innerHTML = '<a class="wa-me">' + (a ? '<span class="wa-av">' + a.phone.slice(-2) + '</span><span>' + a.phone + '</span>' : '<span class="wa-av">' + ic('login') + '</span><span>登录</span>') + '</a>' +
      '<a class="wa-gh" href="' + REPO + '" target="_blank" rel="noopener" title="GitHub 开源仓库(MIT):Claude Code 插件、skill、命令行" aria-label="GitHub 开源仓库">' + GH + '</a>' +
      (a ? '<div class="wa-menu"><a class="cfg2">接入我的 AI</a><a class="rs">换一个新地址</a><a class="out">退出登录</a></div>' : '');
    var me = ft.querySelector('.wa-me');
    if (!a) { me.onclick = function () { loginView(false, false, 'topbar'); }; return; }
    var m = ft.querySelector('.wa-menu');
    me.onclick = function (e) { e.stopPropagation(); m.classList.toggle('on'); };
    m.onclick = function () { m.classList.remove('on'); };
    ft.querySelector('.cfg2').onclick = configView;
    ft.querySelector('.rs').onclick = function () { loginView(false, true, 'reset'); };
    ft.querySelector('.out').onclick = function () { save(null); bar(); };
  }

  // 左栏的对话记录(2026-11-10):这个浏览器问过的对话,点了回到那一场;问一问页问出第一句后会再调一次
  function hist() {
    var box = document.querySelector('.wa-sb .sb-h'); if (!box) return;
    var uid = null, cur = null; try { uid = localStorage.getItem('worth_uid'); cur = new URLSearchParams(location.search).get('c'); } catch (e) {}
    var none = '<div class="none">' + (EN ? 'Your chats will show up here' : '问过的会留在这里') + '</div>';
    if (!uid) { box.innerHTML = none; return; }
    function draw(list) {
      if (!list || !list.length) { box.innerHTML = none; return; }
      box.innerHTML = '';
      list.forEach(function (c) { var a = document.createElement('a'); a.href = LP + '/chat/?c=' + encodeURIComponent(c.cid) + (c.about ? '&about=' + encodeURIComponent(c.about).replace(/%2F/g, '/') : ''); a.textContent = c.title; a.title = c.title; if (c.cid === cur) a.className = 'on'; box.appendChild(a); });
    }
    try { var old = JSON.parse(sessionStorage.getItem('wa_hl') || 'null'); if (old && old.uid === uid) draw(old.list); } catch (e) {}      // 先画上次取到的,换页不闪
    fetch('/chat/api/list?uid=' + encodeURIComponent(uid)).then(function (r) { return r.json(); }).then(function (d) {
      var list = (d.list || []).map(function (c) { return { cid: c.cid, about: c.about, title: c.title }; });
      draw(list); try { sessionStorage.setItem('wa_hl', JSON.stringify({ uid: uid, list: list.slice(0, 60) })); } catch (e) {}
    }).catch(function () { if (!box.firstChild) box.innerHTML = none; });
  }

  function side() {
    if (document.querySelector('.wa-sb')) return;
    var path = here();
    var D = new Date(), DATE = EN ? D.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : (D.getMonth() + 1) + ' 月 ' + D.getDate() + ' 日 · 星期' + '日一二三四五六'[D.getDay()];
    var BETA = location.hostname === 'beta.komako.io', MORE = /^\/(apps|github|minigame|ext|web|dir)\//.test(path);
    try { if (localStorage.getItem('worth_more') === '1') MORE = true; } catch (e) {}
    function item(href, name, icon, on, bv) { return '<a class="wa-it' + (on ? ' on" aria-current="page' : '') + '"' + (bv ? ' data-bv="' + bv + '"' : '') + ' href="' + href + '">' + ic(icon) + '<span>' + name + '</span></a>'; }
    // 中文版:赛道 / 早鸟 / App 库 各占一个入口,三个都是 App 库那张页面里的视图(#waves / #early / 无 hash)。英文版没有赛道数据,还是一个 App 库。
    var ADB = BETA ? '/' : '/appdb/', inAdb = BETA ? path === '/' : path.indexOf('/appdb/') === 0;
    var bv0 = inAdb ? (/^#waves?\b/.test(location.hash) ? 'waves' : /^#early\b/.test(location.hash) ? 'early' : 'appdb') : '';
    var mainNav = !EN
      ? item(ADB + '#waves', '赛道', 'waves', bv0 === 'waves', 'waves') + item(ADB + '#early', '早鸟', 'early', bv0 === 'early', 'early') + item(ADB, 'App 库', 'db', bv0 === 'appdb', 'appdb')
      : item(lp('/appdb/'), 'App 库', 'db', path.indexOf('/appdb/') === 0);
    sb = el('<nav class="wa-sb' + (/\/chat\//.test(location.pathname) ? ' wa-chat' : '') + '" aria-label="站内导航"><a class="wa-hd" href="' + lp('/') + '"><img class="wa-mk" src="' + MARK + '" alt=""><span><b>什么值得做</b><small>' + DATE + '</small></span></a>' +
      '<div class="wa-nav wa-cta">' + item(lp('/start.html'), '接入我的 AI', 'agent', path === '/start.html') + '</div>' +
      '<div class="wa-nav"><a class="wa-it sb-new" href="' + (EN ? LP + '/chat/' : BETA ? '/#new' : '/appdb/#new') + '">' + ic('chat') + '<span>' + (EN ? 'New chat' : '新对话') + '</span></a></div><div class="wa-nav">' + (EN || BETA ? '' : item('/', '首页', 'home', path === '/')) + mainNav + item(BETA ? 'https://stringers.io/feed/' : EN ? lp('/') : '/feed/', '市场动态', 'today', !BETA && path === (EN ? '/' : '/feed/')).replace('class="wa-it', 'class="wa-it wa-feed').replace('</span></a>', '<i class="wa-dot" hidden></i></span></a>') + item(lp('/plays/'), '打法', 'all', path.indexOf('/plays/') === 0) + item(lp('/styles/'), '设计', 'design', path.indexOf('/styles/') === 0) +
      '<button type="button" class="wa-it wa-more" aria-expanded="' + (MORE ? 'true' : 'false') + '">' + ic('all') + '<span>' + (EN ? 'More' : '更多') + '</span><em>›</em></button><div class="wa-nav wa-sub"' + (MORE ? '' : ' hidden') + '>' + item(lp('/github/'), 'GitHub', 'code', path.indexOf('/github/') === 0) + (EN ? '' : item('/minigame/', '小游戏', 'game', path.indexOf('/minigame/') === 0)) + item(lp('/ext/'), 'Chrome 插件', 'ext', path.indexOf('/ext/') === 0) + item(lp('/web/'), '网页端', 'web', path.indexOf('/web/') === 0) + (EN ? '' : item('/dir/', '方向', 'dir', path.indexOf('/dir/') === 0)) + '</div>' + '</div>' +
      '<div class="wa-lb">' + (EN ? 'Chats' : '对话记录') + '</div><div class="sb-h"></div>' +
      '<div class="sb-u"><div class="wa-lb">用数据</div><div class="wa-nav"></div></div>' +
      '<a class="wa-xf" href="' + XU + '" target="_blank" rel="noopener">' + XI + '<span><small>每天在 X 上推一个</small><b>关注 @' + XH + '</b></span></a><div class="wa-ft" style="position:relative"></div></nav>');
    document.body.appendChild(sb);
    // 赛道 / 早鸟 / App 库:已经在 App 库那张页面上就原地切视图,不整页刷新;页面切了视图回头叫 betaSyncNav 同步高亮
    window.betaSyncNav = function (v) {
      sb.querySelectorAll('[data-bv]').forEach(function (a) {
        var on = a.getAttribute('data-bv') === v;
        a.classList.toggle('on', on);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
    };
    sb.querySelectorAll('[data-bv]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        if (window.appdbNav) { ev.preventDefault(); sb.classList.remove('open'); window.appdbNav(a.getAttribute('data-bv')); }
      });
    });
    (function () {
      // 新对话:在 App 库页上直接清空右边的助手;别的页面跳到 App 库再打开
      var nb = sb.querySelector('.sb-new'); if (nb) nb.addEventListener('click', function (ev) { if (window.appdbNewChat) { ev.preventDefault(); window.appdbNewChat(); } });
      var mb = sb.querySelector('.wa-more'), sub = sb.querySelector('.wa-sub');
      mb.onclick = function () { var o = sub.hidden; sub.hidden = !o; mb.setAttribute('aria-expanded', o ? 'true' : 'false'); try { localStorage.setItem('worth_more', o ? '1' : '0'); } catch (e) {} };
      // 市场动态有新一期、而这个人还没点进去看过:亮红点
      var fd = sb.querySelector('.wa-feed'), dot = sb.querySelector('.wa-dot'), day = '';
      var seen = function () { try { if (day) localStorage.setItem('worth_feed_seen', day); } catch (e) {} dot.hidden = true; };
      fetch('/api/today.json').then(function (r) { return r.json(); }).then(function (j) {
        day = j && j.date || ''; if (!day) return;
        if (!BETA && path === (EN ? '/' : '/feed/')) return seen();
        var s = ''; try { s = localStorage.getItem('worth_feed_seen') || ''; } catch (e) {}
        if (s !== day) { dot.hidden = false; dot.title = day + ' 更新'; }
      }).catch(function () {});
      fd.addEventListener('click', seen);
    })();
    hist();
    document.body.appendChild(el(langLink('wa-lg fx')));
    bar();
    // 手机:顶栏 + 抽屉
    var m = el('<div class="wa-sbm"><button aria-label="菜单">' + ic('menu') + '</button><img src="' + MARK + '" alt=""><span>什么值得做</span>' + langLink('wa-lg') + '<a class="wa-xb" href="' + XU + '" target="_blank" rel="noopener">' + XI + '关注</a></div>');
    document.body.insertBefore(m, document.body.firstChild);
    m.querySelector('button').onclick = function (e) { e.stopPropagation(); sb.classList.add('open'); };
    document.addEventListener('click', function (e) {
      var mn = sb.querySelector('.wa-menu'); if (mn && !mn.contains(e.target)) mn.classList.remove('on');
      if (sb.classList.contains('open') && !sb.contains(e.target)) sb.classList.remove('open');
    });
    askBox(path);
    more(path);
    // 手机:正文末尾(页脚前)一行关注 X
    var xl = el('<div class="wa-xl">' + XI + '<span>每天在 X 上推一个 → <a href="' + XU + '" target="_blank" rel="noopener">关注 @' + XH + '</a></span></div>');
    var ftr = document.querySelector('body > footer, main + footer, footer.wrap'), mn = document.querySelector('main');
    if (ftr) ftr.parentNode.insertBefore(xl, ftr); else if (mn) mn.appendChild(xl); else document.body.appendChild(xl);
    if (!document.querySelector('link[rel~="icon"]')) document.head.appendChild(el('<link rel="icon" href="' + MARK + '">'));
  }

  // 方向页判断卡片下面:一个「直接问」的输入框,发出去到 /chat/(方向页带上编号)
  function askBox(path) {
    var m = path.match(/\/m\/(\d+)\.html$/);
    var pm = !m && path.match(/^\/(apps|github|ext|web)\/([\w.\-]{1,90})\.html$/);          // 产品页(11-09):about 传「板块/页名」,问一问按它去读这一篇的研究
    if (pm && pm[2] === 'index') pm = null;
    var at = m ? document.querySelector('main .box') : pm ? document.querySelector('.ap .ap-box') : null;          // 首页的提问框 11-06 撤掉了,只留方向页和产品页
    if (!at) return;
    var id = m ? m[1] : pm ? pm[1] + '/' + pm[2] : '';
    var pname = pm ? ((document.querySelector('.ap-h .by') || {}).textContent || '').split(' · ')[0].trim() || ((document.querySelector('.ap-h h1') || {}).textContent || '').trim() : '';
    var chips = pm ? [['我能跟吗', '这个产品我现在跟进还来得及吗?要具备什么条件?'], ['怎么获客的', '它的用户是从哪来的?我能照着做哪几步?'], ['同类还有谁', '同类产品还有哪些?各自做得怎么样?']] : m ? [['适合我吗', '这个方向适合我吗?'], ['谁在做、赚多少', '这个方向现在谁在做、各赚多少、怎么获客的?'], ['第一周做什么', '如果要做,第一周具体做什么?']]
      : [['我会后端,没预算', '我会后端,两个人,没预算,现在做什么最合适?'], ['最近冒头的 App', '最近一两个月上架、增长快、规模还不大的 App 有哪些?'], ['MCP 有没有搞头', '我想做一个给 Claude 用的 MCP 工具,有没有搞头?']];
    if (pm) {          // 产品页(2026-11-10):正文里的提问框撤掉,换成右下角悬浮的「问这篇」,新标签页开一场带这篇卡片的新对话
      var fq = el('<a class="wa-fq" target="_blank" href="' + LP + '/chat/?about=' + id + (pname ? '&t=' + encodeURIComponent(pname.slice(0, 60)) : '') + '&new=1">' + ic('chat') + '<span>' + (EN ? 'Ask about this' : '问这篇') + '</span></a>');
      document.body.appendChild(fq); return;
    }
    function url(q) { return LP + '/chat/?' + (id ? 'about=' + encodeURIComponent(id).replace(/%2F/g, '/') + '&' : '') + (pname ? 't=' + encodeURIComponent(pname.slice(0, 60)) + '&' : '') + 'new=1&q=' + encodeURIComponent(q); }
    var box = el('<div class="wa-ask"><b>' + (pm ? '对这个产品有问题?直接问' : m ? '对这个方向有问题?直接问' : '直接问:说说你的情况,帮你挑方向') + '<span>背后 52 万个 App 的数据</span></b><form><input placeholder="' + (pm ? '比如:我一个人,能做个类似的吗?' : m ? '比如:我会 Swift,一个人,能做吗?' : '比如:我会前端,一个人,做什么好?') + '" enterkeyhint="send"><button>问</button></form>' +
      '<div class="ch">' + chips.map(function (c) { return '<a href="' + url(c[1]) + '">' + c[0] + '</a>'; }).join('') + '</div></div>');
    box.querySelector('form').onsubmit = function (e) { e.preventDefault(); var q = box.querySelector('input').value.trim(); location.href = q ? url(q) : LP + '/chat/' + (id ? '?about=' + id + (pname ? '&t=' + encodeURIComponent(pname.slice(0, 60)) : '') : ''); };
    at.parentNode.insertBefore(box, at.nextSibling);
  }

  // 方向页 / 单品页末尾「接着看」:从 /api/all.json 挑三个——先挑和本页标签、标题里的英文词(Windows、iOS、MCP……)重合多的,再按评级
  function more(path) {
    var m = path.match(/\/m\/(\d+)\.html$/), hot = /\/hot\/.+\.html$/.test(path);
    if (!m && !hot) return;
    fetch(LP + '/api/all.json').then(function (r) { return r.json(); }).then(function (d) {
      var me = m && d.items.filter(function (x) { return x.id === m[1]; })[0], tags = (me && me.tags) || [];
      function words(t) { return ((t || '').match(/[A-Za-z][A-Za-z+.]{2,}/g) || []).map(function (w) { return w.toLowerCase(); }).filter(function (w) { return ['app', 'apps'].indexOf(w) < 0; }); }
      var tw = me ? words(me.title) : [];
      var G = { S: 0, A: 1, B: 2, C: 3, D: 4, E: 5 };
      var pick = d.items.filter(function (x) { return !x.retired && (!me || x.id !== me.id) && G[x.grade] <= 2; }).map(function (x) {
        var ov = (x.tags || []).filter(function (t) { return tags.indexOf(t) >= 0; }).length + words(x.title).filter(function (w) { return tw.indexOf(w) >= 0; }).length;
        return [x, -ov * 10 + G[x.grade]];
      }).sort(function (a, b) { return a[1] - b[1]; }).slice(0, 3);
      if (!pick.length) return;
      var box = el('<div class="wa-more"><h4>接着看</h4>' + pick.map(function (p) {
        var x = p[0], t = x.money && x.money.total, money = t ? t + (t.indexOf('/') < 0 ? '/月' : '') + ' · ' : '';
        return '<a href="' + lp('/m/') + x.id + '.html"><i>' + x.grade + '</i><div><b>' + x.title + '</b><span>' + money + (x.grade_note || '') + '</span></div></a>';
      }).join('') + '</div>');
      var xl = document.querySelector('.wa-xl');
      if (xl) xl.parentNode.insertBefore(box, xl); else document.body.appendChild(box);
    }).catch(function () {});
  }

  // 手机底部 tab(11-06 起默认打开;?tabs=0 关掉、?tabs=1 再打开,记在 localStorage):今日 · 方向 · 问一问 · 我的;开着时抽屉不用。11-07 起首页是在涨的产品,不再跳到方向,爆款下掉
  function tabsOn() {
    var t = /[?&]tabs=([01])/.exec(location.search);
    try { if (t) localStorage.setItem('wa_tabs', t[1]); return localStorage.getItem('wa_tabs') !== '0'; } catch (e) { return true; }
  }
  var TCSS = '.wa-tb{display:none}@media (max-width:900px){' +
    'body{padding-bottom:calc(58px + env(safe-area-inset-bottom))}.wa-sbm button{display:none}.wa-sbm{padding-left:16px}' +
    '.wa-tb{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;background:var(--bg,#fcfcfb);border-top:1px solid var(--line,#e6e5e0);padding:0 4px env(safe-area-inset-bottom)}' +
    '.wa-tb a{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 0 6px;font:500 11px/1.2 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;color:var(--ink3,#8a8984);text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.wa-tb a.on{color:var(--ink,#0b0b0b)}.wa-tb svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.wa-tb a.on svg{stroke-width:2}' +
    '.wa-tb a.ask span.b{width:46px;height:34px;border-radius:12px;background:var(--ink,#0b0b0b);color:var(--bg,#fcfcfb);display:grid;place-items:center;margin-top:-2px}.wa-tb a.ask svg{width:21px;height:21px;stroke-width:1.9}.wa-tb a.ask{color:var(--ink,#0b0b0b)}' +
    '.chat .bar{bottom:calc(58px + env(safe-area-inset-bottom))!important}.chat{min-height:calc(100dvh - 53px - 58px)!important}' +
    '';
  function tabs() {
    var path = here();
    var on = path === '/' || /^\/(apps|github|ext|web)\//.test(path) ? 'today' : path.indexOf('/chat/') === 0 ? 'chat' : path.indexOf('/me/') === 0 ? 'me' : path.indexOf('/plays/') === 0 ? 'plays' : path.indexOf('/styles/') === 0 ? 'styles' : '';   // 2026-11-12:第二格从「方向」换成「打法」(方向库冻结,/all.html 和 /m/ 还在,只是不再有入口)
    function t(k, href, name, icon) { return '<a class="' + (k === on ? 'on' : '') + (k === 'chat' ? ' ask' : '') + '"' + (href ? ' href="' + href + '"' : '') + ' data-k="' + k + '">' + (k === 'chat' ? '<span class="b">' + ic(icon) + '</span>' : ic(icon)) + '<span>' + name + '</span></a>'; }
    var tb = el('<nav class="wa-tb" aria-label="底部导航">' + t('today', lp('/'), '今日', 'today') + t('plays', lp('/plays/'), '打法', 'all') + t('chat', lp('/chat/'), '问一问', 'chat') + t('styles', lp('/styles/'), '设计', 'design') + t('me', lp('/me/'), '我的', 'me') + '</nav>');
    document.body.appendChild(tb);
  }
  function init() {
    var st = document.createElement('style'); st.textContent = css + (tabsOn() ? TCSS : ''); document.head.appendChild(st);
    side();
    if (tabsOn()) tabs();
    // 换页不闪(2026-11-10):鼠标停在站内链接上就让浏览器在后台把那一页先渲染好(Chrome / Edge 的 speculation rules),点下去直接换上;
    // 配合上面的 @view-transition,左栏看起来不动。带 q= 会自动发问的链接、新标签页的链接不预渲染。别的浏览器照旧整页加载。
    try {
      if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
        var sr = document.createElement('script'); sr.type = 'speculationrules';
        sr.textContent = JSON.stringify({ prerender: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/chat/api/*' } }, { not: { href_matches: '/demo/*' } }, { not: { selector_matches: '.wa-ask a, [target=_blank], [download], [href*="q="]' } }] }, eagerness: 'moderate' }] });
        document.head.appendChild(sr);
      }
    } catch (e) {}
    if (/[#&]agent\b/.test(location.hash)) configView();     // 链接带 #agent 直接打开配置
  }
  window.WorthAcct = { hist: hist, login: function (src) { loginView(false, false, typeof src === 'string' ? src : ''); }, config: configView, reset: function () { loginView(false, true, 'reset'); }, logout: function () { save(null); bar(); }, acct: acct, copy: copy, tabs: tabsOn };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* 下载 App 的入口(2026-11-11):桌面 = 侧栏「用数据」那组加一行「手机 App」,点开是带二维码的小卡片;
   手机 = 抽屉里同一行直接去 /app/,另外顶栏下面一条可以关掉的横幅(关掉 30 天不再出现)。下载页在 app/web/index.html。 */
(function () {
  var AS = 'https://apps.apple.com/app/id6831580003', PAGE = 'https://stringers.io/app/';
  var ua = navigator.userAgent || '', IOS = /iPhone|iPad|iPod/.test(ua), INAPP = /StringersApp\//.test(ua);
  if (INAPP || /^en/.test(document.documentElement.lang || '')) return;   // App 内嵌网页、英文版不放(App 只有中文)
  var QR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29"><path stroke="#0b0b0b" d="M2 2.5h7m1 0h1m2 0h1m1 0h1m4 0h7m-25 1h1m5 0h1m1 0h2m1 0h3m2 0h1m1 0h1m5 0h1m-25 1h1m1 0h3m1 0h1m4 0h1m1 0h1m1 0h2m1 0h1m1 0h3m1 0h1m-25 1h1m1 0h3m1 0h1m1 0h2m3 0h4m1 0h1m1 0h3m1 0h1m-25 1h1m1 0h3m1 0h1m6 0h4m1 0h1m1 0h3m1 0h1m-25 1h1m5 0h1m2 0h3m1 0h1m2 0h1m1 0h1m5 0h1m-25 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-17 1h2m1 0h2m2 0h1m-16 1h1m1 0h2m1 0h3m2 0h1m1 0h1m1 0h1m3 0h1m2 0h1m1 0h2m-24 1h1m2 0h2m2 0h4m1 0h1m2 0h2m1 0h1m3 0h1m-24 1h2m4 0h1m1 0h1m2 0h1m1 0h1m2 0h1m2 0h1m-19 1h1m3 0h1m1 0h4m2 0h2m4 0h1m1 0h2m-19 1h1m1 0h1m2 0h5m1 0h1m1 0h4m1 0h3m-23 1h4m1 0h2m1 0h2m1 0h4m1 0h3m3 0h1m-24 1h3m2 0h1m2 0h1m4 0h1m5 0h1m1 0h2m-24 1h1m1 0h2m4 0h1m1 0h1m1 0h1m1 0h1m1 0h1m2 0h2m3 0h1m-21 1h1m1 0h1m1 0h1m1 0h2m1 0h1m2 0h9m-17 1h1m1 0h1m2 0h1m2 0h1m3 0h1m1 0h1m1 0h1m-25 1h7m1 0h1m1 0h1m5 0h1m1 0h1m1 0h1m1 0h3m-25 1h1m5 0h1m1 0h3m1 0h1m2 0h2m3 0h1m-21 1h1m1 0h3m1 0h1m2 0h3m2 0h1m1 0h6m2 0h1m-25 1h1m1 0h3m1 0h1m1 0h2m1 0h2m1 0h5m1 0h5m-25 1h1m1 0h3m1 0h1m1 0h1m2 0h1m2 0h5m1 0h1m1 0h2m-24 1h1m5 0h1m2 0h2m2 0h1m4 0h1m1 0h1m1 0h1m-23 1h7m1 0h1m1 0h1m2 0h2m2 0h8"/></svg>';
  var PH = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>';
  var css = document.createElement('style');
  css.textContent =
    // 侧栏里的一行:右边一个绿点(和站标上的点同色)
    '.wa-sb .dl-it i{margin-left:auto;margin-right:2px;width:6px;height:6px;border-radius:50%;background:#3fb26f;box-shadow:0 0 0 3px rgba(63,178,111,.16)}' +
    // 桌面:纸面小卡片,和站内弹窗一个语言(顶上一道黑线、小圆角、宋体标题)
    '.dl-pop{position:fixed;z-index:80;width:292px;box-sizing:border-box;padding:20px 22px 8px;background:var(--bg,#fcfcfb);border:1px solid var(--line,#e6e5e0);border-top:3px solid var(--ink,#0b0b0b);border-radius:3px;box-shadow:0 24px 60px -12px rgba(0,0,0,.22),0 2px 8px rgba(0,0,0,.05);font:13.5px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;color:var(--ink,#0b0b0b);opacity:0;transform:translateX(-8px);pointer-events:none;transition:opacity .18s,transform .22s cubic-bezier(.2,.8,.2,1)}' +
    '.dl-pop.on{opacity:1;transform:none;pointer-events:auto}' +
    '.dl-pop .dl-hd{display:flex;gap:16px;align-items:center;margin-bottom:16px}.dl-pop .dl-q{flex:none;width:92px;padding:6px;background:#fff;border:1px solid var(--line,#e6e5e0);border-radius:3px}.dl-pop .dl-q svg{display:block;width:100%;height:auto}' +
    '.dl-pop h4{margin:0 0 5px;font:700 19px/1.3 "Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC",Georgia,serif;letter-spacing:.02em}.dl-pop p{margin:0;color:var(--ink2,#52514e);font-size:12.5px;line-height:1.6}' +
    '.dl-pop .dl-ls a{display:flex;align-items:center;gap:10px;height:46px;border-top:1px solid var(--line,#e6e5e0);color:var(--ink,#0b0b0b);text-decoration:none}.dl-pop .dl-ls svg{width:17px;height:17px;flex:none;fill:currentColor}' +
    '.dl-pop .dl-ls b{font-weight:600;font-size:14px}.dl-pop .dl-ls small{color:var(--ink3,#8a8984);font-size:12px;margin-left:auto;font-variant-numeric:tabular-nums}.dl-pop .dl-ls em{font-style:normal;color:var(--ink3,#8a8984);transition:transform .15s,color .15s}.dl-pop .dl-ls a:hover em{transform:translateX(3px);color:var(--ink,#0b0b0b)}' +
    // 手机:顶栏下面一条,纸面同色、一道细线;站标带一点投影,按钮是站内的黑色直角钮
    '.dl-bn{display:none}@media (max-width:900px){.dl-bn{display:flex;align-items:center;gap:12px;padding:10px 6px 10px 14px;background:var(--bg,#fcfcfb);border-bottom:1px solid var(--line,#e6e5e0);font:13px/1.3 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;color:var(--ink,#0b0b0b)}' +
    '.dl-bn img{width:38px;height:38px;border-radius:9px;flex:none;box-shadow:0 3px 10px rgba(0,0,0,.14)}.dl-bn span{flex:1;min-width:0}.dl-bn b{display:block;font:700 15px/1.3 "Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC",Georgia,serif;letter-spacing:.02em}.dl-bn small{display:block;margin-top:1px;color:var(--ink3,#8a8984);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.dl-bn a{flex:none;height:32px;padding:0 16px;border-radius:3px;background:var(--ink,#0b0b0b);color:var(--bg,#fcfcfb);text-decoration:none;font-weight:600;font-size:13px;letter-spacing:.08em;display:flex;align-items:center}' +
    '.dl-bn button{flex:none;width:34px;height:34px;border:0;background:none;color:var(--ink3,#8a8984);padding:0;cursor:pointer;display:grid;place-items:center}.dl-bn button svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}}';
  document.head.appendChild(css);

  var tries = 0;
  function go() {
    var nav = document.querySelector('.wa-sb .sb-u .wa-nav'); if (!nav) { if (++tries < 150) setTimeout(go, 80); return; }
    // 侧栏 / 抽屉里的一行
    var it = document.createElement('a'); it.className = 'wa-it dl-it'; it.href = PAGE; it.innerHTML = PH + '<span>手机 App</span><i></i>';
    nav.appendChild(it);
    var pop = document.createElement('div'); pop.className = 'dl-pop';
    pop.innerHTML = '<div class="dl-hd"><div class="dl-q">' + QR + '</div><div><h4>装进手机</h4><p>每天什么在涨、为什么涨。手机扫码安装。</p></div></div>' +
      '<div class="dl-ls"><a href="' + AS + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M16.6 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.800-.8-3-.8c-1.500 0-3 .9-3.700 2.300-1.600 2.800-.4 6.900 1.100 9.100.8 1.100 1.700 2.300 2.900 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3 .7 2-1.100 2.800-2.200c.9-1.300 1.200-2.500 1.200-2.600-.1 0-2.400-.9-2.400-3.700zM14.400 5.800c.6-.8 1-1.800.9-2.800-.9 0-2 .6-2.600 1.400-.6.7-1.100 1.700-.9 2.700 1 .1 2-.5 2.600-1.300z"/></svg><b>iPhone</b><small>App Store</small><em>→</em></a>' +
      '<a href="' + PAGE + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M7.2 9.6h9.600v7.300c0 .6-.5 1.100-1.100 1.100h-.6v2.300a1.100 1.100 0 0 1-2.200 0V18h-1.800v2.300a1.100 1.100 0 0 1-2.200 0V18h-.6c-.6 0-1.100-.5-1.100-1.100zM4.900 9.500c.6 0 1.100.5 1.100 1.100v4.500a1.100 1.100 0 0 1-2.200 0v-4.500c0-.6.5-1.100 1.100-1.100zm14.200 0c.6 0 1.100.5 1.100 1.100v4.500a1.100 1.100 0 0 1-2.200 0v-4.500c0-.6.5-1.100 1.100-1.100zM14.900 4.300l.9-1.400a.25.25 0 0 0-.4-.3l-1 1.500a5.600 5.600 0 0 0-4.800 0l-1-1.500a.25.25 0 0 0-.4.3l.9 1.400A4.500 4.500 0 0 0 7.200 8.600h9.600a4.500 4.500 0 0 0-1.900-4.300zM9.900 6.900a.6.6 0 1 1 0-1.200.6.6 0 0 1 0 1.200zm4.200 0a.6.6 0 1 1 0-1.200.6.6 0 0 1 0 1.200z"/></svg><b>安卓</b><small class="av">安装包</small><em>→</em></a></div>';
    fetch('/app/android/latest.json').then(function (r) { return r.json(); }).then(function (d) { pop.querySelector('.av').textContent = d.versionName + ' · ' + (d.size / 1048576).toFixed(1) + ' MB'; }).catch(function () {});
    document.body.appendChild(pop);
    function show() { var r = it.getBoundingClientRect(); pop.style.left = (r.right + 14) + 'px'; pop.style.top = Math.max(12, Math.min(r.bottom - pop.offsetHeight + 10, innerHeight - pop.offsetHeight - 12)) + 'px'; pop.classList.add('on'); }
    it.addEventListener('click', function (e) { if (innerWidth <= 900) return; e.preventDefault(); e.stopPropagation(); pop.classList.contains('on') ? pop.classList.remove('on') : show(); });
    pop.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { pop.classList.remove('on'); });
    // 手机:顶栏下面的细横幅
    var KEY = 'dl.bn.off', off = 0; try { off = +localStorage.getItem(KEY) || 0; } catch (e) {}
    if (Date.now() - off > 30 * 864e5 && location.pathname.indexOf('/chat') !== 0) {   // 问一问是整屏布局,不放横幅
      var bn = document.createElement('div'); bn.className = 'dl-bn';
      bn.innerHTML = '<img src="/logos/brand.svg" alt=""><span><b>什么值得做 App</b><small>每天什么在涨、为什么涨</small></span><a href="' + PAGE + '">' + (IOS ? '安装' : '下载') + '</a><button aria-label="关掉"><svg viewBox="0 0 14 14"><path d="M2 2l10 10M12 2 2 12"/></svg></button>';
      var top = document.querySelector('.wa-sbm'); if (top && top.parentNode) top.parentNode.insertBefore(bn, top.nextSibling);
      bn.querySelector('button').onclick = function () { bn.remove(); try { localStorage.setItem(KEY, Date.now()); } catch (e) {} };
    }
  }
  go();
})();

/* 微信交流群入口(2026-11-12,老板定:导进他已有的群):只在中文版。配置读 /wxg.json {img, until:"2026-11-19", name}——
   微信群码 7 天过期,过了 until 入口自动消失;老板发来新码后换掉服务器上的 /wxg.png 和 /wxg.json(不进仓库)。
   入口:侧栏「用数据」那组一行;页面里带 data-wxg 的元素(首页标题右边那行)显示出来,点了都是同一张居中的卡片。 */
(function () {
  if (/^en/.test(document.documentElement.lang || '') || /^\/en\//.test(location.pathname)) return;
  fetch('/wxg.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (c) {
    if (!c || !c.img || !c.until || new Date(c.until + 'T23:59:59+08:00') < new Date()) return;
    var css = document.createElement('style');
    css.textContent = '.wxg-k{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.38);display:none;align-items:center;justify-content:center;padding:20px}.wxg-k.on{display:flex}' +
      '.wxg-c{width:300px;max-width:100%;box-sizing:border-box;padding:22px 22px 18px;background:var(--bg,#fcfcfb);border:1px solid var(--line,#e6e5e0);border-top:3px solid var(--ink,#0b0b0b);border-radius:3px;box-shadow:0 24px 60px -12px rgba(0,0,0,.3);text-align:center;font:13.5px/1.6 -apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans CJK SC",sans-serif;color:var(--ink,#0b0b0b)}' +
      '.wxg-c h4{margin:0 0 4px;font:700 20px/1.3 "Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC",Georgia,serif;letter-spacing:.02em}.wxg-c p{margin:0;color:var(--ink2,#52514e);font-size:13px}' +
      '.wxg-c img{display:block;width:100%;height:auto;margin:14px 0 12px;background:#fff;border:1px solid var(--line,#e6e5e0);border-radius:3px}.wxg-c small{display:block;color:var(--ink3,#8a8984);font-size:12px;line-height:1.6}' +
      '.wa-sb .wxg-it svg{fill:none}';
    document.head.appendChild(css);
    var k = document.createElement('div'); k.className = 'wxg-k';
    var d = c.until.split('-');
    k.innerHTML = '<div class="wxg-c"><h4>微信交流群</h4><p>' + (c.name || '做独立开发、小产品的人在里面聊') + '</p><img src="' + c.img + '" alt="微信群二维码"><small>微信扫码进群' + (innerWidth <= 900 ? ';手机上长按图片保存,到微信里扫一扫' : '') + '<br>这张码 ' + (+d[1]) + ' 月 ' + (+d[2]) + ' 日前有效,过期会换新的</small></div>';
    document.body.appendChild(k);
    k.addEventListener('click', function (e) { if (e.target === k) k.classList.remove('on'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') k.classList.remove('on'); });
    function open(e) { if (e) e.preventDefault(); k.classList.add('on'); }
    [].forEach.call(document.querySelectorAll('[data-wxg]'), function (el) { el.hidden = false; el.addEventListener('click', open); });
    var tries = 0;
    (function go() {
      var nav = document.querySelector('.wa-sb .sb-u .wa-nav'); if (!nav) { if (++tries < 150) setTimeout(go, 80); return; }
      var it = document.createElement('a'); it.className = 'wa-it wxg-it'; it.href = '#';
      it.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4.5c-3.6 0-6.5 2.4-6.500 5.400 0 1.700.9 3.200 2.400 4.200l-.6 2 2.300-1.200c.7.2 1.500.3 2.300.3"/><path d="M21 14.800c0-2.500-2.400-4.500-5.300-4.500s-5.300 2-5.300 4.500 2.400 4.500 5.300 4.500c.6 0 1.200-.1 1.800-.3l1.900 1-.5-1.700c1.300-.800 2.100-2.100 2.100-3.500z"/></svg><span>微信交流群</span>';
      it.addEventListener('click', open); nav.appendChild(it);
    })();
  }).catch(function () {});
})();

/* 页面自己的统计(2026-11-13):这一页停了多久(只算标签页在前台的时间)、滚到多深、点了什么。
   页面隐藏 / 离开时 sendBeacon 给自己的服务器(/mcp/key/ev → ev.jsonl),不走第三方、不记输入内容。预渲染的页面等真显示出来才开始算。 */
(function () {
  if (navigator.webdriver || !navigator.sendBeacon) return;
  function start() {
    var LS; try { LS = localStorage; } catch (e) { return; }
    var isNew = 0, v = LS.getItem('ws_v'); if (!v) { v = Math.random().toString(36).slice(2, 12); isNew = 1; try { LS.setItem('ws_v', v); } catch (e) {} }
    var q = location.search, ref = ''; try { ref = document.referrer ? new URL(document.referrer).host : ''; } catch (e) {}
    var d = { v: v, pv: Math.random().toString(36).slice(2, 10), p: location.pathname, r: ref, ad: /[?&]twclid=/.test(q) ? 1 : 0,
              q: [(q.match(/[?&](ref|utm_source)=[\w.-]{1,30}/) || [''])[0].slice(1), (q.match(/[?&]utm_campaign=[\w.-]{1,40}/) || [''])[0].slice(1)].filter(Boolean).join('&'), w: innerWidth, 'new': isNew, t: 0, sc: 0, h: 0, n: 0, ck: [] };
    try { d['in'] = LS.getItem('worth_acct') ? 1 : 0; } catch (e) {}
    var on = document.visibilityState === 'visible' ? Date.now() : 0, acc = 0;
    function vis() { return acc + (on ? Date.now() - on : 0); }
    function scr() {
      var H = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
      d.h = H; d.sc = Math.max(d.sc, Math.min(H, Math.round((window.scrollY || 0) + innerHeight)));
    }
    function send(end) { scr(); d.t = Math.round(vis() / 1000); d.n++; if (end) d.end = 1; try { navigator.sendBeacon('/mcp/key/ev', JSON.stringify(d)); } catch (e) {} }
    addEventListener('scroll', scr, { passive: true });
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('a,button,[data-f],summary,input[type=submit]') : null; if (!el || d.ck.length >= 25) return;
      var href = el.getAttribute('href') || '', txt = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 24);
      d.ck.push([Math.round(vis() / 1000), href.replace(location.origin, '').slice(0, 80), txt]);
    }, true);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') { if (on) { acc += Date.now() - on; on = 0; } send(); } else if (!on) on = Date.now();
    });
    addEventListener('pagehide', function () { send(1); });
    setTimeout(function () { send(); }, 15000);      /* 有的手机浏览器直接杀进程,不给隐藏事件:15 秒时先报一条 */
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true }); else start();
})();

/* App Store 链接(2026-11-27):苹果按访问者的 IP 定区——大陆 IP 打开任何非 /cn/ 的链接(带不带 /us/、带不带应用名都一样)都会被转到中国区 App Store 首页,
   只有 /cn/app/id<id> 能打开,而且要这个 App 在中国区上架(没上架是 404)。所以人在大陆时(按时区判断;挂代理的人苹果常常还是直连),点 App Store 链接先问苹果
   这个 App 中国区有没有:有 → 开中国区那页;没有 → 说明一句再给美区链接(挂了代理才打得开)。iPhone / iPad 不管:点链接直接进 App Store App,按 Apple ID 的区走。全站的 App Store 链接都经这里,不用各页自己拼。 */
(function () {
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  if (!/^(Asia\/(Shanghai|Urumqi|Chongqing|Harbin|Kashgar|Chungking)|PRC)$/.test(tz)) return;
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return;
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en', known = {}, n = 0;
  function ask(id, cb) {
    if (id in known) return cb(known[id]);
    var fn = '__asq' + (++n), s = document.createElement('script'), done = 0;
    function fin(v) { if (done) return; done = 1; if (v !== null) known[id] = v; try { delete window[fn]; } catch (e) {} s.remove(); cb(v); }
    window[fn] = function (d) { fin(!!(d && d.resultCount)); };
    s.onerror = function () { fin(null); };
    s.src = 'https://itunes.apple.com/lookup?id=' + id + '&country=cn&callback=' + fn;
    document.head.appendChild(s);
    setTimeout(function () { fin(null); }, 3000);
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button) return;
    var a = e.target && e.target.closest && e.target.closest('a[href*="apps.apple.com/"]'); if (!a) return;
    var m = /^https?:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[^\/?#]+\/)?id(\d+)/.exec(a.href); if (!m) return;
    var id = m[1], cn = 'https://apps.apple.com/cn/app/id' + id, us = 'https://apps.apple.com/us/app/id' + id;
    var w = window.open('', '_blank'); if (!w) return;      /* 弹窗被拦:照原样走 */
    e.preventDefault();
    try { w.opener = null; w.document.title = 'App Store'; } catch (er) {}
    ask(id, function (ok) {
      if (ok !== false) { w.location.replace(cn); return; }   /* 有,或没问到(当它有) */
      try {
        w.document.body.innerHTML = '<div style="max-width:520px;margin:18vh auto 0;padding:0 24px;font:15px/1.7 -apple-system,BlinkMacSystemFont,\'PingFang SC\',sans-serif;color:#222">' +
          (EN ? '<p>This app is not on the China mainland App Store. From a mainland network Apple sends every other link to the China store home page.</p><p>With a proxy that also covers apple.com, open the US page:</p>'
              : '<p>这个 App 没在中国区 App Store 上架。大陆网络下,苹果会把其它区的链接一律转到中国区首页,所以直接点开看不到它。</p><p>挂了代理(苹果的域名也要走代理)可以开美区页面:</p>') +
          '<p><a href="' + us + '" style="color:#06c">' + us + '</a></p></div>';
      } catch (er) { w.location.replace(us); }
    });
  }, true);
})();
