# shaders-mirror

1:1 镜像复刻 [shaders.com](https://shaders.com/) —— 基于 Nuxt 的 WebGPU 着色器组件站。

## 这是什么

本仓库是 shaders.com 的**构建产物镜像**：下载了站点的静态资源（HTML、JS chunk、CSS、图片、字体），并用一个本地服务器做"静态优先 + 反向代理兜底"：

- 本地已有的文件（`/_nuxt/`、`/_fonts/`、`/images/`、`index.html` 等）直接由本地副本提供，MIME 正确；
- 本地缺失的（路由 payload、未下载资源、深层 chunk）实时反向代理到 `https://shaders.com`，保证任意子路由 / 动态数据与原站一致。

## 目录结构

```
index.html            # 首页（Nuxt SSR 产物）
server.mjs            # 本地镜像服务器（静态优先 + 反向代理）
_nuxt/                # 659 个 JS chunk + CSS + jpg + svg
_fonts/               # 41 个 woff2 字体
images/  testimonials/ # 根级图片
icon.svg  cursor.svg  # 根级 SVG
crawl.py / download*.py / localize.py / validate.mjs  # 抓取与校验脚本
```

## 运行本地镜像

需要 Node.js（推荐 22+）：

```bash
node server.mjs
```

启动后控制台会打印 `SHADERS_MIRROR_PORT=xxxx`，浏览器打开 `http://localhost:<端口>/` 即可。

## 限制（与原站一致）

- 后端 `data.shaders.com`（Supabase 数据 / 缩略图）仍走真实服务，公开内容、编辑器依赖它；
- `clerk.shaders.com`（登录鉴权）因**域名绑定**，镜像站无法复用登录态（公开浏览 / WebGPU 编辑器不受影响）；
- PostHog / Sentry 埋点在镜像环境下会报错，属正常。

## 校验

使用 Playwright 无头加载真实页面校验：本地资源 `LOCAL_FAILED=0`、`LOCAL_404=0`，标题与内容正常渲染。

```bash
MIRROR_PORT=<端口> node validate.mjs
```

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/shaders-mirror`（`main@6816f2235e9d`）
- 导入日期：2026-10-24
- 统一仓库：`weepwood/page-mirror` → `sites/shaders/`
- 状态：`review`（尚未完成逐屏对照验收）
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/shaders/` 内进行。

## 线上加载修复（2026-12-20）

- 症状：打开后地址栏被改写到仓库根站点 `https://weepwood.github.io/`，部分图片 404。
- 原因：Nuxt 运行时配置里的路由基准是 `baseURL:"/"`；分块里的 `/images/…`、`/testimonials/…`、`/icon.svg` 等地址在仓库子路径下解析到域名根。特性图的地址还会经原站的 CDN 辅助函数拼上 `https://static.shaders.com`，该函数只对自己的预发域名返回站内路径。
- 处理：统一仓库构建期改写 `baseURL`、字面量与模板目录前缀；CDN 辅助函数 `_nuxt/DvSPVsiY.js` 就地补充一条规则——已挪到 `/page-mirror/sites/shaders/` 下的路径原样返回。2026-12-20 核对时上游 CDN 已删除其中 5 张图，改用本地快照后全部恢复显示。
- 已知差异：`_nuxt/builds/meta/*.json`、`api/v`、`api/geo` 不在快照内，Nuxt 会在控制台报 “Error fetching app manifest”，不影响渲染。仅移动端首屏图 `product-hero-mobile.jpg` 未收录，仍指向 CDN（上游亦为 404）；其余移动端的 `*-mobile.webp` 取自本地快照，可正常显示。`clerk.shaders.com` 鉴权接口返回 400。
