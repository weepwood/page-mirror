# Arc CRM — 静态镜像

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/arc-crm-mirror`（`main@477bd2493617`）
- 导入日期：2026-10-24
- 统一仓库：`weepwood/page-mirror` → `sites/arc-crm/`
- 状态：`review`（尚未完成逐屏对照验收）
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/arc-crm/` 内进行。

## 线上加载修复（2026-12-20）

- 症状：GitHub Pages 上首屏没有样式、停在启动画面，控制台报 `ChunkLoadError`；资源恢复后预览表格里的头像不显示。
- 原因：Next.js 静态导出的 webpack 公共路径 `/_next/`、内联 RSC 载荷里的 `/_next/…` 地址在仓库子路径下解析到域名根而 404。头像走 `next/image` 的优化接口 `/_next/image`，那是服务端路由，静态托管上不存在。
- 处理：资源地址由统一仓库构建期改写，预渲染的 `/_next/image?url=…` 直接指回原图；`next/image` 的客户端配置 `unoptimized` 在 `_next/static/chunks/38437-5e648cf52a220849.js` 与 `93519-2a9c60719c4fd177.js` 中就地改为 `true`（Next.js 静态导出的标准配置）。
- 已知差异：首屏预览是 `<iframe src="./templates/arc-crm/preview">`，GitHub Pages 会把该目录地址 301 到带斜杠的地址，线上正常；本地 `npm run preview` 不模拟这个跳转，会看到内嵌的统一 404 页。快照没有 `templates/arc-crm/` 的 index 页（上游有），应用对该路由的 RSC 预取为 404，不影响预览显示。`manifest.webmanifest` 不在快照内（404，不影响页面）；`clerk.uiarc.dev` 鉴权接口在镜像域名下返回 400，登录相关功能不可用。
