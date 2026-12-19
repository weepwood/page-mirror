# Railcode — 静态镜像

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/railcode-mirror`（`main@aacc0ef11e01`）
- 导入日期：2026-10-20
- 统一仓库：`weepwood/page-mirror` → `sites/railcode/`
- 状态：`review`（尚未完成逐屏对照验收）
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/railcode/` 内进行。

## 线上加载修复（2026-12-20）

- 症状：首屏以下的客户 logo、人物头像等图片 404（`/assets/*.png|svg`、`/soc2-logo.png`）。
- 原因：这些地址只存在于分块内部（含 CSS-in-JS 的 `url()`），在仓库子路径下解析到域名根。
- 处理：统一仓库构建期改写（`scripts/rewrite-runtime-assets.mjs`），本目录源码未改动。
- 已知差异：无新增。
