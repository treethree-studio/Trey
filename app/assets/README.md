# Trey 视觉资源

- 首页使用原始矢量图 `logo.svg`，对应 Trey-Paper.svg。
- `logo.png` 是 3072 像素的 Trey-Paper.png，供需要位图的场景使用。
- Windows 应用、安装包、快捷方式和白板文件共用 `app.ico`，对应原始 Trey.ico。小尺寸使用 T，大尺寸保留完整的 Trey 字样。
- 标题栏的 `mark.png` 直接取自 ICO 中的 48 像素图层。

构建时运行 `npm run check:brand`，检查图标和校验值。保留图标中针对不同尺寸的设计，避免从单张图片重新生成 ICO。
