学迹 PWA 安装修复版
所有文件均在同一级目录，不要创建 assets 子目录。
上传全部文件到同一个 HTTPS 网站目录，打开 index.html 或网站目录首页。
确保 manifest.webmanifest 返回 JSON（application/manifest+json 或 application/json），sw.js 返回 JavaScript，而非网站的 HTML 回退页。
Android Chrome：菜单 → 安装应用/添加到主屏幕。iOS Safari：分享 → 添加到主屏幕，若有“作为网页 App 打开”选项请开启。
更新旧版时覆盖同名文件，刷新页面，关闭旧应用窗口并重新打开。不要清除网站数据，以免丢失成绩。建议先导出备份。
首次联网加载完成后可离线运行。file:// 和普通非 localhost HTTP 不支持 Service Worker。
