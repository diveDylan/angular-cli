#!/bin/bash

# Cursor Agent 网站启动脚本

echo "================================"
echo "  Cursor Agent 网站启动脚本"
echo "================================"
echo ""

# 检查 Node.js 是否已安装
if ! command -v node &> /dev/null
then
    echo "❌ 错误: Node.js 未安装"
    echo "请访问 https://nodejs.org/ 下载并安装 Node.js"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"
echo "✅ npm 版本: $(npm -v)"
echo ""

# 检查是否需要安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 首次运行，正在安装依赖..."
    npm install
    echo ""
fi

# 检查 .env 文件
if [ ! -f ".env" ]; then
    echo "⚠️  提示: 未找到 .env 文件"
    echo "📝 正在从 .env.example 创建 .env 文件..."
    cp .env.example .env
    echo "✅ .env 文件已创建，您可以根据需要进行修改"
    echo ""
fi

# 启动服务器
echo "🚀 正在启动服务器..."
echo ""
npm start
