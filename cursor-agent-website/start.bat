@echo off
chcp 65001 > nul
title Cursor Agent 网站启动

echo ================================
echo   Cursor Agent 网站启动脚本
echo ================================
echo.

REM 检查 Node.js 是否已安装
where node > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误: Node.js 未安装
    echo 请访问 https://nodejs.org/ 下载并安装 Node.js
    pause
    exit /b 1
)

echo ✅ Node.js 版本:
node -v
echo ✅ npm 版本:
npm -v
echo.

REM 检查是否需要安装依赖
if not exist "node_modules" (
    echo 📦 首次运行，正在安装依赖...
    call npm install
    echo.
)

REM 检查 .env 文件
if not exist ".env" (
    echo ⚠️  提示: 未找到 .env 文件
    echo 📝 正在从 .env.example 创建 .env 文件...
    copy .env.example .env > nul
    echo ✅ .env 文件已创建，您可以根据需要进行修改
    echo.
)

REM 启动服务器
echo 🚀 正在启动服务器...
echo.
call npm start
