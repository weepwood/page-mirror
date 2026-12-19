# Icon Museum Mirror

[icon.museum](https://icon.museum/) 的 1:1 静态镜像复刻版。

一个精选应用图标展示画廊，包含 228 个精心设计的 iOS/macOS 应用图标。

## 在线预览

**站点地址：** [https://icon-museum-mirror.netlify.app](https://icon-museum-mirror.netlify.app)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/weepwood/icon-museum-mirror)

## 技术栈

- 纯静态 Vite 构建产物
- 通过 Netlify 部署，自动 SPA 路由回退

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/icon-museum-mirror`（`main@2a5c3993cf62`）
- 导入日期：2026-07-10
- 统一仓库：`weepwood/page-mirror` → `sites/icon-museum/`
- 状态：`review`（尚未完成逐屏对照验收）
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/icon-museum/` 内进行。

## 线上加载修复（2026-12-20）

- 症状：页面提示 `Failed to load site data (404)`。
- 原因：`/data/site.json` 与 `/assets/*.js` 由分块以根绝对地址请求；资源恢复后 React Router 的默认 `basename` 是 `/`，匹配不到首页路由。
- 处理：资源地址与 `site.webmanifest` 的图标路径由统一仓库构建期改写；默认 `basename` 在 `assets/utils-CnrKoOXK.js` 就地改为 `/page-mirror/sites/icon-museum`。
- 已知差异：`/api/subscribers/today` 没有本地数据，订阅人数不显示。快照只收录了首页及其数据，`/about`、`/press`、`/wall` 等页面只能经站内导航进入（直接打开会落到统一 404 页），press 页的配图 `/press/*` 未收录。
