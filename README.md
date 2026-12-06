# 🌙 月见自习室 Moonlit Study Room

一个面向两人实时共学的动漫风响应式网页，适合部署到 **GitHub Pages**。

## 主要功能

- 两人房间：创建随机 8 位房间码、邀请链接加入、第三人无法占用房间席位
- Firebase 匿名身份认证；不要求注册账号
- 实时状态：在线 / 离线 / 当前页面 / 后台，断线时自动更新在线状态
- 同步番茄钟：开始、暂停、重置、跳阶段、修改专注/休息时长
- 严格模式：在专注倒计时进行时，切到其他标签页或将网页切到后台会计一次离开次数，并在返回后提醒；宽松模式不计次数
- 聊天室：房间消息实时同步，默认仅载入最新 100 条消息
- 学习任务与每日统计：保存在各自浏览器中（`localStorage`）；当前待办目标同步给另一方
- 手机端友好：响应式单栏、触控按钮、无需打包框架

## 1. 创建 Firebase 项目（免费额度可先用于个人试用）

1. 打开 https://console.firebase.google.com/ ，创建项目。
2. 在 **项目设置 → 你的应用** 中创建 Web 应用，复制 Firebase 配置对象。
3. 打开本项目的 `firebase-config.js`，将 `YOUR_...` 项替换为自己的项目配置。
4. Firebase 控制台 → **Authentication → Sign-in method**，启用 **匿名** 登录。
5. Firebase 控制台 → **Realtime Database**，创建数据库（选择靠近用户的区域），复制实时数据库 URL，填入 `databaseURL`。
6. 在 Realtime Database 的 **规则 (Rules)** 中粘贴 `database.rules.json` 的内容，发布规则。
7. 在 Firebase 控制台 Authentication → Settings → **Authorized domains** 检查部署域名。若浏览器报未授权域名，请添加 `你的用户名.github.io`（Firebase 项目配置可能需要手动添加）。

> `firebase-config.js` 中的是 Firebase Web 应用公开配置，**不是管理员密钥**。真正保护数据的是数据库安全规则和身份认证。不要上传 Service Account JSON 或其他私钥。

## 2. 部署 GitHub Pages

1. 在 GitHub 创建仓库，例如 `moonlit-study-room`。
2. 上传以下文件到仓库根目录：`index.html`、`firebase-config.js`、`database.rules.json`、`README.md`。
3. 打开仓库 **Settings → Pages**。
4. 在 **Build and deployment → Source** 选择 **Deploy from a branch**，分支 `main`、目录 `/(root)`，保存。
5. 部署后访问：`https://你的用户名.github.io/moonlit-study-room/`。
6. 在网页输入昵称，留空房间码并点击进入，即可创建房间。复制邀请链接发给朋友，对方输入昵称即可加入。

## 3. 重要行为与限制

- **GitHub Pages 仅托管静态文件。实时同步是 Firebase Realtime Database 实现的。** 必须联网。
- **严格模式不是系统级防作弊。** 浏览器只能感知自身网页是否被切后台/隐藏，无法获知其他 App 的具体内容；多窗口、分屏、系统省电、断网、网页休眠等情况会影响检测结果。客户端上报次数无法作为高可信监考数据。
- 房间码是访问凭证的一部分；知道房间码的已登录匿名用户可能读取房间聊天数据。**不要聊天发送密码、证件号或敏感个人信息。** 这是轻量双人学习网站，不是端到端加密聊天工具。
- 房间限制为 **1 名房主 + 1 名伙伴**。房主离开时保留房间席位（可以重新进入）；伙伴点击“离开房间”会释放伙伴席位。浏览器突然关闭时席位仍保留，可用原浏览器/匿名登录身份重新进入。
- 匿名账户身份保存在浏览器中。清除网站数据或换设备可能失去原身份。如果朋友不小心关闭页面，请尽量用同一浏览器重新打开邀请链接。
- 任务、每日统计按浏览器保存；清除浏览器数据会丢失。任务不会同步整个列表，**仅同步第一条未完成任务的文字**。
- 番茄钟在双方网页打开时以服务器校准时间展示；阶段结束会由在线客户端尝试推进。双方都离线时，在下次上线后推进。
- 聊天历史保存于 Firebase；界面载入最近 100 条。需要长期使用时，应再增加清理旧消息策略，避免数据持续增长。
- 若要将它用于公开、较大流量的站点，建议增加 Cloud Functions / App Check / 消息限速和过期房间清理机制。

## 4. 本地预览

不要直接双击 HTML 文件（浏览器可能阻止 ES Module 加载）。在项目文件夹内运行：

```bash
python -m http.server 8080
```

浏览器访问 `http://localhost:8080/`。需要先完成 Firebase 配置。

## 5. 自定义

直接在 `index.html` 中修改文字、配色（CSS 顶部 `:root` 变量）和内嵌 SVG 插画。没有构建步骤，不依赖 Node/npm。

设计主题：软粉、薰衣草紫、月光、插画、两人专属空间。

---

Made with 🌸 for two study buddies.
