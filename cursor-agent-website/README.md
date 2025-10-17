# Cursor Agent 调用平台

一个美观易用的 Web 应用，用于调用 Cursor AI Agent API 来完成各种编程任务。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)

## ✨ 特性

- 🎨 **现代化 UI** - 美观的渐变设计和流畅的交互体验
- 🚀 **快速集成** - 简单配置即可开始使用 Cursor AI Agent
- 💾 **本地存储** - 自动保存 API Key，无需重复输入
- 📝 **示例模板** - 内置常用任务示例，一键填充
- 🔒 **安全可靠** - API Key 仅存储在本地浏览器
- 🌐 **响应式设计** - 完美支持桌面和移动设备

## 📋 前置要求

- Node.js >= 14.0.0
- npm 或 yarn
- Cursor API Key（从贵公司的 Cursor 服务获取）

## 🚀 快速开始

### 1. 安装依赖

```bash
cd cursor-agent-website
npm install
```

### 2. 配置环境变量（可选）

复制 `.env.example` 为 `.env` 并根据需要修改：

```bash
cp .env.example .env
```

默认配置：
```env
PORT=3000
NODE_ENV=development
CURSOR_API_ENDPOINT=https://api.cursor.sh/v1/chat/completions
```

### 3. 启动服务器

```bash
# 生产模式
npm start

# 或开发模式（自动重启）
npm run dev
```

### 4. 访问应用

打开浏览器访问：`http://localhost:3000`

## 📖 使用说明

### 基本使用流程

1. **输入 API Key**
   - 在页面顶部输入您的 Cursor API Key
   - API Key 会自动保存在浏览器本地存储中

2. **描述任务**
   - 在文本框中描述您想要 AI 完成的任务
   - 可以点击示例任务快速填充

3. **发送请求**
   - 点击"发送请求"按钮
   - 或使用快捷键 Ctrl+Enter

4. **查看结果**
   - AI 处理完成后会显示结果
   - 结果区域支持滚动查看完整内容

### 示例任务

```
✅ 帮我创建一个 Python 函数，用于计算斐波那契数列
✅ 写一个 JavaScript 函数来验证邮箱格式
✅ 生成一个响应式的登录页面 HTML/CSS
✅ 帮我优化这段代码的性能
```

## 🏗️ 项目结构

```
cursor-agent-website/
├── public/
│   └── index.html          # 前端页面
├── server.js               # Express 服务器
├── package.json            # 项目配置
├── .env.example            # 环境变量示例
├── .gitignore             # Git 忽略文件
└── README.md              # 项目文档
```

## 🔌 API 端点

### POST /api/cursor-agent

调用 Cursor AI Agent 处理任务

**请求体：**
```json
{
  "apiKey": "your-cursor-api-key",
  "prompt": "你的任务描述",
  "model": "claude-3.5-sonnet"  // 可选，默认使用 claude-3.5-sonnet
}
```

**响应：**
```json
{
  "success": true,
  "response": "AI 的回复内容",
  "usage": {
    "prompt_tokens": 100,
    "completion_tokens": 200,
    "total_tokens": 300
  },
  "model": "claude-3.5-sonnet"
}
```

### GET /api/models

获取支持的 AI 模型列表

**响应：**
```json
{
  "models": [
    {
      "id": "claude-3.5-sonnet",
      "name": "Claude 3.5 Sonnet",
      "description": "最新最强大的模型"
    }
  ]
}
```

### GET /health

健康检查端点

**响应：**
```json
{
  "status": "ok",
  "timestamp": "2025-10-17T10:00:00.000Z"
}
```

## 🔧 配置选项

### 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `PORT` | 服务器端口 | `3000` |
| `NODE_ENV` | 运行环境 | `development` |
| `CURSOR_API_ENDPOINT` | Cursor API 地址 | `https://api.cursor.sh/v1/chat/completions` |

### 支持的 AI 模型

- **claude-3.5-sonnet** - 最新最强大的模型（推荐）
- **claude-3-opus** - 高级模型
- **claude-3-sonnet** - 平衡性能
- **gpt-4** - OpenAI 模型

## 🐛 故障排除

### 问题：无法连接到服务器

**解决方案：**
1. 确认 Node.js 版本 >= 14.0.0
2. 检查端口 3000 是否被占用
3. 查看控制台错误日志

### 问题：API Key 无效

**解决方案：**
1. 确认从正确渠道获取 API Key
2. 检查 API Key 是否过期
3. 联系管理员确认权限

### 问题：请求超时

**解决方案：**
1. 检查网络连接
2. 尝试简化请求内容
3. 稍后重试

## 🚢 部署

### Docker 部署（可选）

```bash
# 构建镜像
docker build -t cursor-agent-website .

# 运行容器
docker run -d -p 3000:3000 \
  -e CURSOR_API_ENDPOINT=your_endpoint \
  --name cursor-agent \
  cursor-agent-website
```

### 传统部署

```bash
# 安装依赖
npm install --production

# 使用 PM2 启动
npm install -g pm2
pm2 start server.js --name cursor-agent

# 或使用 systemd
sudo systemctl enable cursor-agent
sudo systemctl start cursor-agent
```

## 📝 开发指南

### 添加新功能

1. Fork 本项目
2. 创建特性分支：`git checkout -b feature/new-feature`
3. 提交更改：`git commit -am 'Add new feature'`
4. 推送分支：`git push origin feature/new-feature`
5. 提交 Pull Request

### 代码规范

- 使用 ES6+ 语法
- 遵循 ESLint 规则
- 添加必要的注释
- 编写清晰的提交信息

## 🔐 安全建议

1. **不要在代码中硬编码 API Key**
2. **使用 HTTPS** - 生产环境建议配置 SSL 证书
3. **限制 API 调用频率** - 避免滥用
4. **定期更新依赖** - 修复安全漏洞
5. **监控日志** - 及时发现异常行为

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📮 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 GitHub Issue
- 发送邮件至技术支持

## 🙏 致谢

- [Express.js](https://expressjs.com/) - Web 框架
- [Cursor](https://cursor.sh/) - AI 编程助手
- [Axios](https://axios-http.com/) - HTTP 客户端

---

**注意：** 本项目需要有效的 Cursor API Key 才能使用。请确保您的公司已经购买了 Cursor 服务并获得了相应的 API 访问权限。
