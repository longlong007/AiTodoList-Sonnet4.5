# 命令速查表 ⚡

## 快速启动

### Windows
```bash
start.bat
```

### Mac/Linux
```bash
chmod +x start.sh && ./start.sh
```

---

## 数据库管理

### 启动数据库（Docker）
```bash
docker-compose up -d
```

### 停止数据库
```bash
docker-compose down
```

### 查看数据库状态
```bash
docker-compose ps
```

### 进入数据库
```bash
docker exec -it todolist-postgres psql -U postgres -d todolist
```

### 常用SQL
```sql
-- 查看所有表
\dt

-- 查看用户表
SELECT * FROM users;

-- 查看任务表
SELECT * FROM tasks;

-- 清空任务表
TRUNCATE tasks CASCADE;
```

---

## 后端命令

### 安装依赖
```bash
cd backend
npm install
```

### 开发模式启动
```bash
npm run start:dev
```

### 生产模式构建
```bash
npm run build
```

### 生产模式启动
```bash
npm run start:prod
```

### 代码检查
```bash
npm run lint
```

---

## 前端命令

### 安装依赖
```bash
cd frontend
npm install
```

### 开发模式启动
```bash
npm run dev
```

### 生产模式构建
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

---

## 根目录命令

### 安装所有依赖
```bash
npm run setup
# 或分别
npm run setup:backend
npm run setup:frontend
```

### 启动数据库
```bash
npm run db:up
```

### 停止数据库
```bash
npm run db:down
```

---

## Git命令

### 初始化仓库
```bash
git init
git add .
git commit -m "Initial commit: Smart TodoList App"
```

### 推送到远程
```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

---

## 生产部署（使用PM2）

### 安装PM2
```bash
npm install -g pm2
```

### 启动后端
```bash
cd backend
npm run build
pm2 start dist/main.js --name todolist-backend
```

### PM2管理命令
```bash
# 查看进程
pm2 list

# 查看日志
pm2 logs todolist-backend

# 重启
pm2 restart todolist-backend

# 停止
pm2 stop todolist-backend

# 删除
pm2 delete todolist-backend

# 保存配置
pm2 save

# 开机自启
pm2 startup
```

---

## 测试命令

### API测试（使用curl）

#### 发送验证码
```bash
curl -X POST http://localhost:3000/auth/send-code \
  -H "Content-Type: application/json" \
  -d "{\"phone\":\"13800138000\"}"
```

#### 登录
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"phone\":\"13800138000\",\"code\":\"123456\"}"
```

#### 获取任务列表（需要Token）
```bash
curl http://localhost:3000/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### 创建任务
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"title\":\"测试任务\",\"importance\":\"A\",\"urgency\":1}"
```

#### 获取AI建议
```bash
curl http://localhost:3000/ai/suggestion \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 数据库备份与恢复

### 备份数据库
```bash
# 使用Docker
docker exec todolist-postgres pg_dump -U postgres todolist > backup.sql

# 本地PostgreSQL
pg_dump -U postgres todolist > backup.sql
```

### 恢复数据库
```bash
# 使用Docker
cat backup.sql | docker exec -i todolist-postgres psql -U postgres todolist

# 本地PostgreSQL
psql -U postgres todolist < backup.sql
```

---

## 端口配置

### 查看端口占用（Windows）
```bash
netstat -ano | findstr :3000
netstat -ano | findstr :5173
```

### 查看端口占用（Mac/Linux）
```bash
lsof -i :3000
lsof -i :5173
```

### 杀死进程（Windows）
```bash
taskkill /PID <PID> /F
```

### 杀死进程（Mac/Linux）
```bash
kill -9 <PID>
```

---

## 日志查看

### 后端日志（开发模式）
自动在终端显示

### PM2日志（生产模式）
```bash
pm2 logs todolist-backend
pm2 logs todolist-backend --lines 100
```

### Docker日志
```bash
docker-compose logs -f postgres
```

---

## 清理命令

### 清理node_modules
```bash
# Windows
rmdir /s /q backend\node_modules frontend\node_modules

# Mac/Linux
rm -rf backend/node_modules frontend/node_modules
```

### 清理构建产物
```bash
# Windows
rmdir /s /q backend\dist frontend\dist

# Mac/Linux
rm -rf backend/dist frontend/dist
```

### 清理Docker
```bash
# 停止并删除容器
docker-compose down -v

# 删除镜像
docker rmi postgres:14-alpine
```

---

## 环境变量检查

### 检查后端环境变量
```bash
cd backend
cat .env
```

### 设置临时环境变量（Windows）
```bash
set DATABASE_HOST=localhost
set PORT=3000
```

### 设置临时环境变量（Mac/Linux）
```bash
export DATABASE_HOST=localhost
export PORT=3000
```

---

## 故障排查

### 数据库连接失败
```bash
# 1. 检查Docker是否运行
docker ps

# 2. 重启数据库
docker-compose restart

# 3. 查看日志
docker-compose logs postgres
```

### 端口被占用
```bash
# 1. 查找占用进程
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # Mac/Linux

# 2. 杀死进程或更改端口
```

### 依赖安装失败
```bash
# 清除缓存重新安装
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 性能监控

### 查看Node进程
```bash
# Windows
tasklist | findstr node

# Mac/Linux
ps aux | grep node
```

### 查看数据库连接
```sql
-- 在PostgreSQL中执行
SELECT * FROM pg_stat_activity;
```

---

## 快捷操作脚本

### 一键重启全部服务（Mac/Linux）
```bash
#!/bin/bash
pkill -f "nest start"
pkill -f "vite"
cd backend && npm run start:dev &
cd frontend && npm run dev &
```

### 一键清理并重装（Windows）
```bash
@echo off
rmdir /s /q backend\node_modules frontend\node_modules
rmdir /s /q backend\dist frontend\dist
cd backend && npm install
cd ..\frontend && npm install
echo 完成！
```

---

## 有用的别名（可选）

### 添加到 ~/.bashrc 或 ~/.zshrc
```bash
alias todo-start='cd ~/project/todolist && docker-compose up -d'
alias todo-backend='cd ~/project/todolist/backend && npm run start:dev'
alias todo-frontend='cd ~/project/todolist/frontend && npm run dev'
alias todo-logs='pm2 logs todolist-backend'
```

---

**提示**：将常用命令保存为脚本可以提高效率！
