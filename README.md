# BodyOS V1.0（iPhone PWA）

## 包含内容
- 首页、训练计划、动作库、逐组训练记录、训练历史统计
- 饮食/营养手动记录、饮水记录、照片本地预览
- 身体测量记录、报告汇总
- 深浅色切换、JSON 备份与恢复
- Service Worker 离线缓存

## 重要说明
当前版本不包含真正的 AI 食物视觉识别，也不读取 Apple Health。照片选择仅做本地预览；可手动填写食物和营养数据。接入视觉模型需要外部 API 和安全代理，可能产生费用。
数据保存在当前浏览器 IndexedDB。请定期导出 JSON 备份。iOS 对 PWA 本地存储和后台能力有系统限制。
备份提醒采用“打开应用时检查”的方式，不是后台推送通知。

## 部署到 GitHub Pages
1. 在 GitHub 创建一个公开仓库，例如 bodyos。
2. 将本目录全部文件上传到仓库根目录。
3. Settings -> Pages -> Deploy from a branch -> main / root -> Save。
4. 等待 Pages 给出网址。
5. iPhone 用 Safari 打开网址，点分享 -> 添加到主屏幕。
6. 从主屏幕图标打开使用。

必须通过 HTTPS 网站打开，Service Worker 才能工作。不要直接从“文件”应用打开 index.html。
