# BodyOS V1.1 · iPhone PWA

## 本版本更新
- 修复未录入体重时显示 `undefined kg` 的问题。
- 日期使用设备本地日期，避免 UTC 日期偏移。
- 正在进行的训练会写入 IndexedDB，重新打开页面可恢复。
- 新增正面/背面肌群训练分布图，支持主要训练/辅助参与视图；统计基于训练中标记为完成的组数。
- 新增 Kimi 食物照片识别前端与安全代理 Worker。识别后先填入营养表单，必须由用户核对并手动保存。
- 新增 AI 代理 URL 设置，不在网页保存 API Key。
- 原有本地饮食、饮水、身体档案、报告、JSON 导入导出和主题切换保留。

## 文件
- `index.html`, `app.js`, `muscle-ai.js`: PWA 前端
- `worker.js`: Cloudflare Worker 服务端代理（Kimi API Key 只放 Worker Secret）
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: PWA 配置

## 部署前端（GitHub Pages）
1. 将本目录所有文件上传到原 GitHub 仓库根目录，覆盖旧版同名文件，并新增 `muscle-ai.js`。
2. 保持 Pages 来源为 `main / (root)`。
3. GitHub Pages 只托管静态 HTML/CSS/JS，不能运行服务端代码；因此 `worker.js` **不要**放进 GitHub 仓库公开发布，建议在 Cloudflare Dashboard 中单独创建 Worker 并粘贴其内容。
4. Pages 发布后，在 iPhone Safari 打开原网址；若旧版缓存未更新，完全关闭主屏幕 BodyOS 后重新打开，仍未更新时清除该站点缓存后再访问。数据存储在该站点 IndexedDB，更新前先导出 JSON 备份。

## 配置 Kimi AI 代理（需要单独的 Cloudflare 账户/Worker）
1. 在 Cloudflare 创建一个 Worker，将 `worker.js` 内容部署为 Worker。
2. 为 Worker 创建一个 KV namespace，并绑定变量名 `RATE_LIMIT_KV`。
3. 在 Worker Settings → Variables and Secrets 中添加 Secret：`KIMI_API_KEY`。不要把 Key 发到聊天、写进网页、写进 GitHub 或截图中。
4. 添加普通变量 `ALLOWED_ORIGIN`，值为你的完整 GitHub Pages 来源（例如 `https://账号名.github.io`，项目站点路径不写在 origin 中）。
5. 可选变量：`KIMI_BASE_URL`（国际平台默认 `https://api.moonshot.ai/v1`；如果你的 Key 属于中国大陆平台，请按账户后台文档设置对应 API 地址）、`KIMI_MODEL`（默认 `kimi-k2.6`）、`DAILY_LIMIT`（默认每个来源 IP 每日 12 次）。
6. 部署 Worker 后复制其 `https://...workers.dev` 地址。
7. 打开 BodyOS → 我的 → AI 服务连接，填入 Worker 地址并保存。然后到饮食页面选照片，点击“Kimi AI 识别照片”。

**费用与隐私：** Kimi API 按实际 API 用量计费，不保证免费额度或永久免费。图片会发送给你配置的代理，再转发给 Kimi 进行识别；不要上传包含人脸、住址、票据等私人信息的照片。AI 识别的份量和营养值只是估算，需自行核对。Worker 的每日限额是基础保护，若公开分享站点，应进一步配置 Cloudflare 的 WAF/Rate Limiting。

## 数据与兼容性
- 训练、饮食、饮水、身体数据默认保存在当前站点的 IndexedDB，不需要注册账号。
- 备份/恢复使用 JSON；建议定期导出，尤其在更新站点前。
- iOS PWA 不保证后台执行和推送提醒；备份提醒仅在打开应用时检查。
- 不读取 Apple Health/HealthKit。

## 本地验证
使用现代浏览器通过 HTTPS 或 localhost 打开 `index.html`。本包进行了 JavaScript 语法检查；iPhone 实机上的相机选择、PWA 缓存、IndexedDB 和外部 Worker 请求仍需按下方测试清单逐项验收。
