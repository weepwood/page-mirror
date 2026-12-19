# Stripe Press — 镜像入口

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/stripe-press-mirror`（`main@72bef0b52b9b`，源提交日期 2026-11-23）
- 导入日期：2026-12-20
- 统一仓库：`weepwood/page-mirror` → `sites/stripe-press/`
- 状态：`review`（尚未完成逐屏对照验收）
- 本目录只是入口页：访问时跳转到 https://weepwood.github.io/，镜像本体（678 MB / 7873 个文件）在 `weepwood/weepwood.github.io`。
- 跳转脚本中的路径前缀由 `/stripe-press-mirror` 改写为 `/page-mirror/sites/stripe-press`，其余内容与来源仓库一致。
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/stripe-press/` 内进行。
