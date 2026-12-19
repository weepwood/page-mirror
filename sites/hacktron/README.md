# Hacktron — 首页静态复刻

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/hacktron-clone`（`main@33813ca36c76`，源提交日期 2026-11-10）
- 导入日期：2026-12-20
- 统一仓库：`weepwood/page-mirror` → `sites/hacktron/`
- 状态：`review`（尚未完成逐屏对照验收）
- 迁入时调整：来源仓库根目录的 `_build/`（抓取与本地化脚本、原始 HTML、URL 清单）移入 `reference/_build/`，该目录不随 Pages 发布；站点页面未引用它。
- 已知差异：首页保留了原站的 Vercel 统计脚本（`/_vercel/insights/script.js`、`/analytics.js`）与 `/sitemap-index.xml` 的根绝对引用，在 Pages 子路径下 404；导航里指向原站的路由未收录。以上均不影响首页渲染。
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/hacktron/` 内进行。
