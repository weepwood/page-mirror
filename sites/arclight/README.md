# Arclight 落地页 1:1 镜像

## 基本信息

- 原站 URL：https://rbp-arclight-template.vercel.app/
- 复刻范围：首页完整长页面（Hero、Trusted by、Features、How it works、Integrations、Stats、Customers、Pricing、FAQ、CTA、Footer）及其全部静态资源。
- 状态：review
- 最近更新：2026-12-12
- 类型：Next.js 产出的静态快照，原样保留 HTML / CSS / JS，页面脚本在浏览器端完成交互。

## 运行方式

纯静态站点，不需要构建：

```bash
python3 -m http.server 8080 --directory .
```

打开 http://localhost:8080/ 即可。镜像内本地资源已全部写成相对路径，可直接在 GitHub Pages 的 `/page-mirror/sites/arclight/` 子路径下运行；统一构建脚本也会按需处理其余资源。

## 页面与交互清单

- [x] 首页全部区块与长页面内容
- [x] 顶部悬浮导航锚点跳转
- [x] 产品预览窗口（频道 / 消息 / Details 侧栏）
- [x] FAQ 手风琴展开收起
- [x] 深浅主题切换与刷新后保持
- [x] 移动端菜单按钮
- [x] 滚动入场动画与计数动画（原站脚本）

## 1:1 对照验收

- 对照视口：1440×1000
- 验收日期：2026-12-12
- 对照记录：与原站在 0 / 2000 / 3600 / 5200 / 7000 / 8800 / 10200 滚动位置逐屏截图比对，布局、字体、配色、图片与文案一致；差异仅为计数动画和输入动画的即时帧。
- 自动化：Playwright 加载无 pageerror；FAQ 展开与主题切换可用；首屏及长页面资源均返回 200。
- 视觉差异：无。
- 功能差异：无。
- 无法验证：原站 `https://app.arclight.example.com/sign-in` 等演示域名本身不可用，相关链接按原样保留。

## 素材与注意事项

- 字体（Geist / Geist Mono）、Logo、客户头像与照片均来自原站静态资源，已本地化到 `_next/` 与 `assets/`、`logos/`，断网可渲染。
- 原站站内导航（Sign in、Get started 之外的路由）与演示域名未单独收录，点击会离开镜像或落到统一 404 页；按仓库约定不改写镜像 HTML。
- 原站无外部统计或第三方 CDN 依赖；所有资源均在站点目录内。
- 为适配 Pages 子路径，做了三处必要的运行时修正：在 `<head>` 注入 `TURBOPACK_CHUNK_BASE_PATH="./_next/"`，让 Turbopack 能找到已本地化的 chunk；关闭 Next Image 的 `/_next/image` 优化，改用本地图片；把脚本里动态拼接的 Pexels 头像地址换成本地资源。原站的入场、滚动显现、计数、FAQ 与主题切换动画均保留。
- 字体、图片、商标与交互代码版权归原权利人，本镜像仅用于个人学习与研究。
