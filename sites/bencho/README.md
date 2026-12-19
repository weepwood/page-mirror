# Bencho — 静态镜像

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/bencho-mirror`（`main@6219a5d70627`）
- 导入日期：2026-10-24
- 统一仓库：`weepwood/page-mirror` → `sites/bencho/`
- 状态：`review`（尚未完成逐屏对照验收）
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/bencho/` 内进行。

## 线上加载修复（2026-12-20）

- 症状：首页 logo、卡片配图裂开，懒加载的组件演示分块 404。
- 原因：Vite 产物的预加载助手与分块内的 `/assets/…` 地址在仓库子路径下解析到域名根。
- 处理：统一仓库构建期改写（`scripts/rewrite-runtime-assets.mjs`），本目录源码未改动。
- 已知差异：在线人数等实时数据仍请求原站的 Supabase 接口。
