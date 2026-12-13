# STAPI

面向 SillyTavern 的 **酒馆助手（Tavern Helper / JS-Slash-Runner）** 远程热更新 API 管理器。

## 特性
- **远程热更新**：采用 IndexedDB 主存缓存 + GitHub Commit SHA 锁定 + 多 CDN 节点并发竞速，支持面板内一键原地无感热更新。
- **现代自定义 UI**：彻底屏蔽 SillyTavern 原生丑陋输入框、下拉框、复选框与滑动条样式，内置自定义下拉菜单、主题跟随弹窗与高对比度卡片。
- **实时状态顶栏**：弹窗顶部实时展示当前所用渠道（简写胶囊）与完整模型名称（不截断）。
- **修复模型选择退出卡死**：在模型选择界面直接关闭整体弹窗后，自动清理所有子遮罩与状态，再次打开零卡死。
- **魔法棒菜单精简命名**：在魔法棒菜单中显示为 `API`。

## 安装（酒馆助手）
1. 在 SillyTavern 的 **酒馆助手（JS-Slash-Runner）** 中导入 `loader/stapi-loader.json`（或新建脚本粘贴 `loader/loader.js` 内容）。
2. 启用脚本即可自动从 `cone97218-alt/STAPI` 拉取最新版本并启用热更新。

## 本地构建
```bash
npm install
npm run build
```
构建产物位于 `dist/stapi.bundle.js`、`dist/version.json`，同时自动同步 `loader/stapi-loader.json`。
