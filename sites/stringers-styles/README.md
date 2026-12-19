# Stringers Styles — 界面风格库镜像

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/stringers-styles-mirror`（`main@399c31e05cca`，源提交日期 2026-11-28）
- 导入日期：2026-12-20
- 统一仓库：`weepwood/page-mirror` → `sites/stringers-styles/`
- 状态：`review`（尚未完成逐屏对照验收）
- 已知差异：页面内联脚本以根绝对路径加载原站全站侧栏脚本 `/acct.js` 与 `/favicon.ico`，在 Pages 子路径下会落到域名根而取不到（`/favicon.ico` 会命中用户根站点的图标）。页面本体自包含，卡片与筛选不依赖这两项；按「不改写内联 JS」的决议保留原样。
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/stringers-styles/` 内进行。
