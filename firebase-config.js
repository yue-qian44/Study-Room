// 1) Firebase 控制台 -> 项目设置 -> 你的应用 -> Web 应用 -> SDK 设置和配置
// 2) 将下面的占位值替换成你自己项目的配置（不是服务器密钥）
// 3) Firebase Authentication -> 登录方法 -> 开启「匿名」
// 4) Realtime Database -> 规则 -> 粘贴 database.rules.json 并发布
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
