<p align="center">
  <img src="app/assets/logo.png" width="132" alt="Trey 纸张标志">
</p>

<h1 align="center">Trey</h1>

<p align="center">
  <strong>从一个想法开始。</strong><br>
  一张无限延伸的白板，给自由生长的想法。
</p>

<p align="center">
  <a href="https://github.com/treethree-studio/Trey/releases/download/v0.3.1-alpha-trey/Trey-Setup-0.3.1-alpha-x64.exe"><strong>下载 Windows 安装包（x64）</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/treethree-studio/Trey/releases/tag/v0.3.1-alpha-trey">版本说明</a>
  &nbsp; · &nbsp;
  <a href="#从源码运行">从源码运行</a>
</p>

Trey 是一款可以离线使用的 Windows 无限白板。把一张照片、一句随手记下的话和一幅草图放在一起，拖动它们，画条线，看看彼此有什么联系。无需注册，打开就能写，白板自动保存在你的电脑上。

<p align="center">
  <img src="Trey-Home.png" width="860" alt="Trey 启动页，可新建白板、打开本地白板或继续最近的工作">
</p>

## 开始使用

1. 下载并运行 `Trey-Setup-0.3.1-alpha-x64.exe`，按提示完成安装。
2. 打开 Trey，点 **新建白板**，写下第一个想法。已有 `.treeboard` 文件可以直接用 **打开白板** 继续编辑。
3. 下次打开 Trey，在 **最近使用** 里就能找到这张白板。

全新安装时，白板默认保存在「文档」下的 `Trey` 文件夹，可在首页的 **设置** 中更改。首次从旧版升级时，Trey 会读取原先的保存位置和最近记录，已有白板留在原处。

## 在一张白板上

| 想做什么 | 可以这样做 |
| --- | --- |
| 收集灵感 | 贴便签、写文字、随手画草图，或一次导入多张参考图。 |
| 理清关系 | 用带文字的连接线串起想法，按主题组合、对齐或锁定内容。 |
| 找回细节 | 缩放和平移画布，用小地图查看全局，按 `Ctrl + F` 搜索便签和文字。 |
| 分享成果 | 把整张白板或选中的部分导出为 PNG 或 PDF。需要继续编辑时，保留 `.treeboard` 原文件。 |

白板和导入的素材保存在本地。Trey 不提供云同步，重要文件请自行备份。

## 从源码运行

在 Windows 上安装 Node.js 22.12 或更高版本，下载源码并解压，在项目根目录打开 PowerShell。

```powershell
cd app
npm ci
npm start
```

如需生成安装包，关闭应用后在 `app` 目录运行以下命令。

```powershell
npm run dist:win
```

打包前会自动校验 [Trey 图标与标志](app/assets/README.md)。安装包输出到 `app/dist`。如需免安装运行，请保留整个 `win-unpacked` 文件夹，双击里面的 `Trey.exe`。

[产品说明](docs/PRODUCT.md) · [软件架构](docs/ARCHITECTURE.md) · [更新日志](docs/CHANGELOG.md)
