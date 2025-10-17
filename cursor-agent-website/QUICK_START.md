# 快速启动指南

## 🚀 三步启动

### 方法一：使用启动脚本（推荐）

#### Windows 用户
双击运行 `start.bat` 文件

#### Mac/Linux 用户
```bash
chmod +x start.sh  # 首次运行需要添加执行权限
./start.sh
```

### 方法二：手动启动

```bash
# 1. 进入项目目录
cd cursor-agent-website

# 2. 安装依赖（首次运行）
npm install

# 3. 启动服务器
npm start
```

## 📱 访问应用

启动成功后，在浏览器中打开：
```
http://localhost:3000
```

## 🔑 获取 API Key

1. 联系您公司的 Cursor 管理员获取 API Key
2. 在网页界面顶部输入 API Key
3. API Key 会自动保存在浏览器本地，下次无需重新输入

## 💡 快速测试

1. 输入 API Key
2. 在文本框中输入：`帮我写一个 Python 的 Hello World 程序`
3. 点击"发送请求"按钮
4. 查看 AI 的回复

## ❓ 常见问题

### Q: 端口 3000 被占用怎么办？
**A:** 编辑 `.env` 文件，修改 `PORT=3000` 为其他端口号

### Q: 如何停止服务器？
**A:** 在终端中按 `Ctrl+C`

### Q: 忘记 API Key 怎么办？
**A:** 联系您公司的 Cursor 管理员重新获取

## 📞 需要帮助？

查看完整文档：[README.md](README.md)
