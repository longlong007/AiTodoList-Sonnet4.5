#!/bin/bash

echo "🚀 启动智能TodoList应用..."
echo ""

# 检查是否安装了Docker
if command -v docker &> /dev/null; then
    echo "📦 启动PostgreSQL数据库..."
    docker-compose up -d
    echo "⏳ 等待数据库启动..."
    sleep 5
else
    echo "⚠️  未检测到Docker，请确保PostgreSQL已手动启动"
fi

echo ""
echo "📥 安装依赖..."

# 安装后端依赖
echo "  > 安装后端依赖..."
cd backend
npm install
cd ..

# 安装前端依赖
echo "  > 安装前端依赖..."
cd frontend
npm install
cd ..

echo ""
echo "✅ 依赖安装完成！"
echo ""
echo "🎯 启动说明："
echo "  1. 后端服务: cd backend && npm run start:dev"
echo "  2. 前端服务: cd frontend && npm run dev"
echo ""
echo "📝 访问地址："
echo "  前端: http://localhost:5173"
echo "  后端: http://localhost:3000"
echo ""
