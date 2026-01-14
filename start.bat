@echo off
chcp 65001 >nul
echo 🚀 启动智能TodoList应用...
echo.

REM 检查Docker是否安装
docker --version >nul 2>&1
if %errorlevel% == 0 (
    echo 📦 启动PostgreSQL数据库...
    docker-compose up -d
    echo ⏳ 等待数据库启动...
    timeout /t 5 /nobreak >nul
) else (
    echo ⚠️  未检测到Docker，请确保PostgreSQL已手动启动
)

echo.
echo 📥 安装依赖...

REM 安装后端依赖
echo   ^> 安装后端依赖...
cd backend
call npm install
cd ..

REM 安装前端依赖
echo   ^> 安装前端依赖...
cd frontend
call npm install
cd ..

echo.
echo ✅ 依赖安装完成！
echo.
echo 🎯 启动说明：
echo   1. 后端服务: cd backend ^&^& npm run start:dev
echo   2. 前端服务: cd frontend ^&^& npm run dev
echo.
echo 📝 访问地址：
echo   前端: http://localhost:5173
echo   后端: http://localhost:3000
echo.
pause
