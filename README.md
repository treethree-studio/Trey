# Trey

> 从一个想法开始。

一个极简、本地优先的 Windows 无限白板工具。

## 产品原则

- Windows 桌面应用
- 无账号、无服务器、无云同步
- 所有白板数据保存在本地
- 专属项目文件格式：`.treeboard`
- 单窗口模式
- 默认保存位置支持自定义
- 自动保存
- 导出 PNG + PDF

## 当前能力

- 无限画布、缩放与平移
- 便签、文字、基础图形
- 画笔与橡皮擦
- 连接线与连接线文字
- 图片批量导入，支持透明 PNG / WebP
- 多选、组合、锁定
- 对齐、分布、等宽 / 等高 / 等尺寸
- 图层顺序、撤销 / 重做
- Mini Map
- 本地 `.treeboard` 保存

## 当前阶段

当前仓库处于 `v0.3.1-alpha` 阶段，用于 Windows 本地版的持续开发与测试。

- 品牌：**Trey**
- 首页文案：**从一个想法开始**
- 当前实现：Electron Windows alpha

> 1.0 的目标是稳定、克制、好用，而不是堆叠功能。

## Windows 构建

使用 Node.js 22.12 或更高版本，在项目根目录运行以下命令。

```powershell
cd app
npm ci
npm run dist:win
```

安装包位于 `app/dist`，免安装程序位于 `app/dist/win-unpacked/Trey.exe`。复制免安装版时请保留整个文件夹。

构建前会校验 [Trey 图标和 Logo](app/assets/README.md)。Windows 图标包含不同尺寸的专用图案。

## 目录

```text
app/         桌面应用源码
installer/   Windows 安装 / 卸载脚本
docs/        产品定义、决策与更新记录
app/dist/    本地构建产物
```

## 数据与隐私

应用不要求登录，不连接业务服务器。白板数据与导入素材默认保存在用户电脑中。

Trey 首次启动时会复制旧版的默认保存位置和最近使用记录。已有的 `.treeboard` 文件保留在原位置。全新安装默认将白板保存到文档目录下的 `Trey` 文件夹。
