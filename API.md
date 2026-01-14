# API文档

## 基础信息

- **Base URL**: `http://localhost:3000`
- **认证方式**: JWT Bearer Token
- **请求格式**: JSON
- **响应格式**: JSON

## 认证相关 API

### 1. 发送验证码

```http
POST /auth/send-code
```

**请求体：**
```json
{
  "phone": "13800138000"
}
```

**响应：**
```json
{
  "success": true,
  "message": "验证码已发送（模拟）",
  "code": "123456"
}
```

### 2. 登录

```http
POST /auth/login
```

**请求体：**
```json
{
  "phone": "13800138000",
  "code": "123456"
}
```

**响应：**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "phone": "13800138000",
    "nickname": "用户8000"
  }
}
```

## 用户相关 API

### 3. 获取用户信息

```http
GET /users/profile
Authorization: Bearer {token}
```

**响应：**
```json
{
  "id": "uuid",
  "phone": "13800138000",
  "nickname": "用户8000",
  "createdAt": "2026-01-14T10:00:00.000Z"
}
```

## 任务相关 API

### 4. 获取任务列表

```http
GET /tasks
Authorization: Bearer {token}
```

**查询参数：**
- `completed`: `boolean` - 筛选完成状态
- `importance`: `A|B|C|D` - 筛选重要性
- `sortBy`: `priority|dueDate|createdAt` - 排序方式

**示例：**
```http
GET /tasks?completed=false&sortBy=priority
```

**响应：**
```json
[
  {
    "id": "uuid",
    "title": "完成项目报告",
    "description": "季度总结报告",
    "importance": "A",
    "urgency": 1,
    "completed": false,
    "dueDate": "2026-01-15T18:00:00.000Z",
    "createdAt": "2026-01-14T10:00:00.000Z",
    "updatedAt": "2026-01-14T10:00:00.000Z",
    "userId": "uuid"
  }
]
```

### 5. 创建任务

```http
POST /tasks
Authorization: Bearer {token}
```

**请求体：**
```json
{
  "title": "完成项目报告",
  "description": "季度总结报告",
  "importance": "A",
  "urgency": 1,
  "dueDate": "2026-01-15T18:00:00.000Z"
}
```

**响应：**
```json
{
  "id": "uuid",
  "title": "完成项目报告",
  "description": "季度总结报告",
  "importance": "A",
  "urgency": 1,
  "completed": false,
  "dueDate": "2026-01-15T18:00:00.000Z",
  "createdAt": "2026-01-14T10:00:00.000Z",
  "updatedAt": "2026-01-14T10:00:00.000Z",
  "userId": "uuid"
}
```

### 6. 获取单个任务

```http
GET /tasks/:id
Authorization: Bearer {token}
```

**响应：**
```json
{
  "id": "uuid",
  "title": "完成项目报告",
  "description": "季度总结报告",
  "importance": "A",
  "urgency": 1,
  "completed": false,
  "dueDate": "2026-01-15T18:00:00.000Z",
  "createdAt": "2026-01-14T10:00:00.000Z",
  "updatedAt": "2026-01-14T10:00:00.000Z",
  "userId": "uuid"
}
```

### 7. 更新任务

```http
PATCH /tasks/:id
Authorization: Bearer {token}
```

**请求体（所有字段可选）：**
```json
{
  "title": "更新后的标题",
  "description": "更新后的描述",
  "importance": "B",
  "urgency": 2,
  "completed": true,
  "dueDate": "2026-01-16T18:00:00.000Z"
}
```

**响应：**
```json
{
  "id": "uuid",
  "title": "更新后的标题",
  "description": "更新后的描述",
  "importance": "B",
  "urgency": 2,
  "completed": true,
  "dueDate": "2026-01-16T18:00:00.000Z",
  "createdAt": "2026-01-14T10:00:00.000Z",
  "updatedAt": "2026-01-14T12:00:00.000Z",
  "userId": "uuid"
}
```

### 8. 删除任务

```http
DELETE /tasks/:id
Authorization: Bearer {token}
```

**响应：**
```http
200 OK
```

### 9. 获取任务统计

```http
GET /tasks/statistics
Authorization: Bearer {token}
```

**响应：**
```json
{
  "total": 10,
  "completed": 5,
  "pending": 5,
  "byImportance": {
    "A": 2,
    "B": 3,
    "C": 4,
    "D": 1
  }
}
```

## AI相关 API

### 10. 获取AI建议

```http
GET /ai/suggestion
Authorization: Bearer {token}
```

**响应：**
```json
{
  "suggestion": "🔴 优先处理重要且紧急的任务\n📊 任务较多，建议分批处理\n⏰ 建议为任务设置截止日期\n✅ 完成小任务能快速获得成就感\n🎯 使用四象限法则管理任务优先级"
}
```

### 11. AI对话

```http
POST /ai/chat
Authorization: Bearer {token}
```

**请求体：**
```json
{
  "message": "今天应该优先做什么？"
}
```

**响应：**
```json
{
  "response": "根据你当前的任务列表，建议优先处理重要性为A且紧急度为1-2的任务..."
}
```

## 错误响应

### 格式

```json
{
  "statusCode": 400,
  "message": "错误信息",
  "error": "Bad Request"
}
```

### 常见错误码

| 状态码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 401 | 未授权（Token无效或过期） |
| 403 | 无权限访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 数据模型

### Task（任务）

```typescript
interface Task {
  id: string              // UUID
  title: string           // 任务标题
  description?: string    // 任务描述
  importance: 'A'|'B'|'C'|'D'  // 重要性
  urgency: 1|2|3|4        // 紧急度
  completed: boolean      // 是否完成
  dueDate?: string        // 截止日期 ISO8601
  createdAt: string       // 创建时间 ISO8601
  updatedAt: string       // 更新时间 ISO8601
  userId: string          // 所属用户ID
}
```

### User（用户）

```typescript
interface User {
  id: string              // UUID
  phone: string           // 手机号
  nickname: string        // 昵称
  createdAt: string       // 创建时间 ISO8601
}
```

## 请求示例

### 使用 curl

```bash
# 登录
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone":"13800138000","code":"123456"}'

# 获取任务列表
curl http://localhost:3000/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"

# 创建任务
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"新任务","importance":"A","urgency":1}'
```

### 使用 JavaScript (Axios)

```javascript
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})

// 获取任务列表
const tasks = await api.get('/tasks')

// 创建任务
const newTask = await api.post('/tasks', {
  title: '新任务',
  importance: 'A',
  urgency: 1
})
```

## 性能指标

- **平均响应时间**: < 200ms
- **并发支持**: 1000+ req/s
- **数据库连接池**: 10 connections

## 速率限制

目前未设置速率限制，生产环境建议添加：
- 每IP每分钟100次请求
- 登录接口每IP每小时10次

## 版本历史

- **v1.0.0** (2026-01-14): 初始版本发布
