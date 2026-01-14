# 快速开始指南 🚀

## 5分钟快速部署

### 第一步：安装依赖

**Windows 用户（推荐）：**
```bash
start.bat
```

**Mac/Linux 用户：**
```bash
chmod +x start.sh
./start.sh
```

### 第二步：启动数据库

如果你安装了Docker：
```bash
docker-compose up -d
```

没有Docker？请查看 [DEPLOY.md](DEPLOY.md) 手动安装PostgreSQL。

### 第三步：配置环境变量

```bash
# 后端已经有默认配置，可以直接使用
# 如需自定义，编辑 backend/.env
```

### 第四步：启动服务

**开两个终端窗口：**

终端1 - 启动后端：
```bash
cd backend
npm run start:dev
```

终端2 - 启动前端：
```bash
cd frontend
npm run dev
```

### 第五步：访问应用

打开浏览器访问：**http://localhost:5173**

## 首次使用

1. 输入任意11位手机号（如：13800138000）
2. 点击"获取验证码"（会自动填充）
3. 点击"登录"
4. 开始使用！

## 主要功能

### 📝 添加任务
- 在顶部输入框输入任务标题
- 选择重要性（A-D）和紧急度（1-4）
- 点击"添加"按钮

### ✅ 管理任务
- 点击复选框标记完成/未完成
- 点击编辑图标修改任务详情
- 点击删除图标删除任务

### 🤖 AI建议
- 点击左侧"获取智能建议"按钮
- AI会分析你的任务并给出建议

### 🎨 切换主题
- 点击右上角太阳/月亮图标
- 在亮色和暗色主题间切换

## 配置AI功能（可选）

1. 注册智谱AI：https://open.bigmodel.cn/
2. 获取API Key
3. 编辑 `backend/.env`：
```env
ZHIPU_API_KEY=your_api_key_here
```
4. 重启后端服务

## 常见问题

### Q: 数据库连接失败？
A: 确保PostgreSQL已启动，或运行 `docker-compose up -d`

### Q: 端口被占用？
A: 修改 `backend/.env` 的 PORT 和 `frontend/vite.config.ts` 的端口

### Q: AI建议不工作？
A: 未配置API Key时使用模拟建议，功能正常

## 下一步

- 📖 查看 [FEATURES.md](FEATURES.md) 了解所有功能
- 📋 查看 [API.md](API.md) 了解API接口
- 🚢 查看 [DEPLOY.md](DEPLOY.md) 了解生产部署

## 技术支持

遇到问题？
- 检查终端错误信息
- 查看 [DEPLOY.md](DEPLOY.md) 常见问题部分
- 确保Node.js版本 >= 18.0.0

---

**祝使用愉快！** ✨
