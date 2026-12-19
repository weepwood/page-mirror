# Claude Code Unpacked — 1:1 复刻

对 [Claude Code Unpacked](https://ccunpacked.dev/) 的本地 1:1 静态复刻，保留全部视觉与交互（Agent Loop 动画、架构树、工具/命令目录、隐藏功能等）。

> 说明：本站为原站构建产物的镜像托管（Astro 站点），仅用于学习与研究，版权归原作者所有。

## 本地预览

```bash
node serve.js
# 打开 http://localhost:4173/
```

## 部署

纯静态站点，无构建步骤，发布目录为仓库根目录（`.`）。

在线预览：https://ccunpacked-replica.netlify.app

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/ccunpacked-replica`（`master@2cef8697b520`）
- 导入日期：2026-07-09
- 统一仓库：`weepwood/page-mirror` → `sites/ccunpacked/`
- 状态：`review`（尚未完成逐屏对照验收）
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/ccunpacked/` 内进行。

## 线上加载修复（2026-12-20）

- 症状：整页黑屏，Hero、查询可视化等交互区块不出现，`/_astro/*.js` 404。
- 原因：`<astro-island>` 的 `component-url` / `renderer-url` 是根绝对地址，island 无法水合。
- 处理：统一仓库构建期改写 island 属性，本目录源码未改动。
- 已知差异：无新增。
