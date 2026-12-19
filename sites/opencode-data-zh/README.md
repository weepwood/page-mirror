# OpenCode 数据页（/zh/data）静态复制品

一比一还原 [opencode.ai/zh/data](https://opencode.ai/zh/data) 的 AI 模型使用排名数据页。

- 提取原始服务端渲染（SSR）正文、图表 SVG（含世界地图）、排名与数据面板
- 配对原始 CSS、IBM Plex Mono 字体与 lab-logo sprite，全部本地化
- 默认深色主题，纯静态、零构建步骤

## 本地预览

直接用浏览器打开 `index.html` 即可，或：

```bash
npx serve .
```

## 在线预览

**站点地址：** https://opencode-data-zh.netlify.app

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/weepwood/opencode-data-zh)

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/opencode-data-zh`（`master@20f755e28b7d`，源提交日期 2026-07-09）
- 导入日期：2026-12-20
- 统一仓库：`weepwood/page-mirror` → `sites/opencode-data-zh/`
- 状态：`review`（尚未完成逐屏对照验收）
- 迁入时修复：`assets/shell.css` 中 4 处 IBM Plex Mono 字体路径由 `assets/fonts/…` 改为 `fonts/…`。原写法相对 CSS 文件解析为 `assets/assets/fonts/…` 而 404（来源仓库的 Netlify 部署同样如此），页面实际一直使用后备等宽字体。
- 已知差异：模型详情链接（`/zh/data/<provider>/<model>`）是原站根绝对路由，快照未收录，点击会落到 404 页。
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/opencode-data-zh/` 内进行。
