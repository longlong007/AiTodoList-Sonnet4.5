# 部署指南

## 本地开发环境部署

### 前置要求

1. **Node.js**: >= 18.0.0
2. **PostgreSQL**: >= 12.0 (或使用Docker)
3. **npm** 或 **yarn**

### 方式一：使用Docker（推荐）

#### 1. 启动数据库

```bash
# 使用docker-compose启动PostgreSQL
docker-compose up -d

# 查看数据库状态
docker-compose ps
```

#### 2. 安装依赖并启动

**Windows用户：**
```bash
# 运行一键启动脚本
start.bat
```

**Mac/Linux用户：**
```bash
# 给脚本执行权限
chmod +x start.sh

# 运行一键启动脚本
./start.sh
```

#### 3. 分别启动前后端

**终端1 - 启动后端：**
```bash
cd backend
npm run start:dev
```

**终端2 - 启动前端：**
```bash
cd frontend
npm run dev
```

### 方式二：手动安装PostgreSQL

#### 1. 安装PostgreSQL

**Windows:**
- 下载：https://www.postgresql.org/download/windows/
- 安装后创建数据库：
```sql
CREATE DATABASE todolist;
```

**Mac (使用Homebrew):**
```bash
brew install postgresql@14
brew services start postgresql@14
createdb todolist
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo -u postgres createdb todolist
```

#### 2. 配置环境变量

复制 `backend/.env.example` 为 `backend/.env`，并修改数据库配置：

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=你的密码
DATABASE_NAME=todolist

JWT_SECRET=你的密钥
ZHIPU_API_KEY=你的智谱API密钥（可选）
```

#### 3. 安装依赖

```bash
# 后端
cd backend
npm install

# 前端
cd frontend
npm install
```

#### 4. 启动服务

```bash
# 后端 (终端1)
cd backend
npm run start:dev

# 前端 (终端2)
cd frontend
npm run dev
```

## 访问应用

- 前端地址：http://localhost:5173
- 后端API：http://localhost:3000

## 配置智谱AI（可选）

1. 注册智谱AI账号：https://open.bigmodel.cn/
2. 获取API Key
3. 在 `backend/.env` 中配置：
```env
ZHIPU_API_KEY=your_api_key_here
```

如果不配置AI Key，系统会使用模拟建议功能。

## 生产环境部署

### 1. 构建前端

```bash
cd frontend
npm run build
```

构建产物在 `frontend/dist` 目录。

### 2. 构建后端

```bash
cd backend
npm run build
```

### 3. 使用PM2部署（推荐）

```bash
# 安装PM2
npm install -g pm2

# 启动后端
cd backend
pm2 start dist/main.js --name todolist-backend

# 使用nginx或其他web服务器托管前端静态文件
```

### 4. Nginx配置示例

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态文件
    location / {
        root /path/to/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # 后端API代理
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 常见问题

### 1. 数据库连接失败

- 检查PostgreSQL是否正在运行
- 检查 `.env` 配置是否正确
- 确认数据库已创建

### 2. 端口被占用

修改端口：
- 后端：`backend/.env` 中的 `PORT`
- 前端：`frontend/vite.config.ts` 中的 `server.port`

### 3. AI建议不可用

这是正常的，AI功能是可选的。配置 `ZHIPU_API_KEY` 即可启用。

## 性能优化

1. **数据库索引**：已在实体中配置
2. **API响应缓存**：可使用Redis
3. **前端构建优化**：Vite自动处理
4. **CDN加速**：部署静态资源到CDN

## 安全建议

1. 修改 `JWT_SECRET` 为强密码
2. 使用HTTPS协议
3. 配置CORS白名单
4. 定期更新依赖包
5. 生产环境关闭 TypeORM 的 `synchronize`

## 监控和日志

推荐使用：
- **日志**: Winston + ELK
- **监控**: PM2 + Prometheus
- **错误追踪**: Sentry

## 备份策略

```bash
# 数据库备份
pg_dump -U postgres todolist > backup_$(date +%Y%m%d).sql

# 恢复
psql -U postgres todolist < backup_20260114.sql
```
