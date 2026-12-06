# 月见自习室 · BLUE HOUR

视觉升级版（GitHub Pages + Firebase Realtime Database）。

## 更新
- 深海蓝 / 电光青原创游戏化界面：倾斜标题、对比强烈的菜单卡片和渐变背景
- 手机端固定导航：专注、伙伴、任务、聊天
- 手机端优先显示番茄钟，大按钮、信息层级和安全区适配
- 保留原版所有 Firebase 实时通信逻辑、数据结构和 DOM ID
- 无需 npm、Node.js 或构建工具

## 部署
1. 备份原来的 `index.html`。
2. 将这个 ZIP 里的 `index.html` 和 `firebase-config.js` 上传至 GitHub 仓库 `Study-Room` 根目录，覆盖旧文件。
3. GitHub Pages 发布后访问 https://yue-qian44.github.io/Study-Room/ 。
4. 若出现 Permission denied，检查 Firebase Realtime Database 的安全规则是否与现有应用逻辑匹配。**不要**将规则改为全公开 `true`。
5. 用手机及电脑两个独立浏览器验证创建房间、邀请、聊天、计时、严格模式和断线重连。

## 注意
Firebase Realtime Database 规则没有包含在本视觉包中，保留你当前已经运行成功的规则，不要覆盖。
本版参考游戏界面的视觉设计原则，不包含官方游戏角色、美术素材或标识。
