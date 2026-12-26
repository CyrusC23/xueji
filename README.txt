学迹 PWA 部署说明

1. 将本目录所有文件原样上传到支持 HTTPS 的静态网站空间（如 GitHub Pages、Cloudflare Pages）。保持 assets 目录结构。无需后端。
2. 打开 HTTPS 网页，Android Chrome 菜单中选择安装应用/添加到主屏幕；iOS Safari 分享菜单中选择添加到主屏幕。首次联网打开并完成缓存后，可离线启动。
3. 本地测试：在本目录运行 python -m http.server 8000，然后访问 http://localhost:8000。直接双击 HTML 不支持 Service Worker。
4. 数据仍使用原来的 localStorage。APK 与浏览器、不同域名间不会自动共享数据，请在原应用导出备份后在 PWA 导入。清理网站数据可能删除成绩。
5. 更新时替换全部文件，并更新 sw.js 中的 CACHE 版本号。关闭所有应用窗口后重新打开以激活新 worker。
6. 图标沿用 APK 原始标志，安装名称使用学迹；页面内原名分迹未修改。
