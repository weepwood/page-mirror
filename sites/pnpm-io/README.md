# pnpm.io — 首页镜像

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/pnpm-io-mirror`（`main@89fd19f6bf63`）
- 导入日期：2026-10-09
- 统一仓库：`weepwood/page-mirror` → `sites/pnpm-io/`
- 状态：`review`（尚未完成逐屏对照验收）
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/pnpm-io/` 内进行。

## 线上加载修复（2026-12-20）

- 症状：首屏被应用自己的 “404 Page not found” 替换。
- 原因：React Router v5 的 `BrowserRouter` 没有设置 `basename`，按 `/page-mirror/sites/pnpm-io/` 匹配不到首页路由；另外语言列表等运行时数据 `docs-data/manifest.json`、`docs-data/en/site.json` 当初未收录。
- 处理：`assets/index-CbWv8D7r.js` 就地加上 `basename: "/page-mirror/sites/pnpm-io"`；补录上述两份 JSON（2026-12-20 取自 pnpm.io，SHA-256 前 12 位分别为 `823edad4966c`、`9fd63a815df0`）。
- 已知差异：文档页、博客及其数据（`docs-data/**` 的其余部分）未收录，站内导航到这些页面不可用。
