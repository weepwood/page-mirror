# Filament · 织物实验室 — 本地镜像

1:1 离线镜像，来源：<https://play.liyue.io/filament/>

页面为自包含的 Three.js / WebGL 应用，CSS、JS 与主要贴图均内联在 `index.html` 中。
外部资源已一并保存：

- `favicon.ico`
- `apple-touch-icon.png`
- `support-qr.png`
- `audio/night-blues.96d3f876c9ee.mp3`

## 本地预览

```bash
python3 -m http.server 8765
```

然后访问 <http://localhost:8765/>。WebGL 与音频需要在浏览器中加载，不建议直接以 `file://` 打开。

此仓库仅用于私人备份、研究与二次修改。

---

## 统一仓库迁移记录

- 来源仓库：`weepwood/filament-clone`（`main@6c23179d56d7`，源提交日期 2026-11-28）
- 导入日期：2026-12-20
- 统一仓库：`weepwood/page-mirror` → `sites/filament/`
- 状态：`review`（尚未完成逐屏对照验收）
- 原仓库 README 将其标注为私人备份；迁入公开仓库须经仓库所有者确认。
- 已知差异：内联脚本保留了原站的 Cloudflare 检测片段，会向域名根请求 `/cdn-cgi/challenge-platform/…`，在 Pages 上 404，不影响场景渲染。
- 原仓库保留历史；迁入后的改动请在本仓库 `sites/filament/` 内进行。
