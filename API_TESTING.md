# API测试文档

## 测试准备

### 1. 启动后端服务器

```bash
cd /Users/zishen/Desktop/1231231/backend
npm install
npm run dev
```

服务器应该运行在 `http://localhost:5000`

### 2. 设置环境变量

确保 `backend/.env` 文件包含：
```env
MONGO_URI=mongodb+srv://your-connection-string
JWT_SECRET=your-secret-key
PORT=5000
NODE_ENV=development
```

### 3. 使用的测试工具

- **Postman** - 推荐用于API测试
- **VS Code REST Client** - 使用 backend/test-api.http 文件
- **cURL** - 命令行测试
- **前端应用** - 实际使用测试

## 完整测试流程

### 测试步骤 1：用户注册

**请求：**
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "password123"
  }'
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "username": "admin",
    "email": "admin@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**测试要点：**
- ✅ 状态码 201
- ✅ 返回用户信息
- ✅ 返回 JWT token
- ✅ 密码已加密（不返回密码）

**保存token** 到环境变量供后续测试使用。

---

### 测试步骤 2：用户登录

**请求：**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "username": "admin",
    "email": "admin@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**测试要点：**
- ✅ 状态码 200
- ✅ 正确的凭证返回token
- ✅ 错误的凭证返回401错误

---

### 测试步骤 3：获取当前用户（受保护）

**请求：**
```bash
curl -X GET http://localhost:5000/api/users/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "username": "admin",
    "email": "admin@example.com",
    "createdAt": "2025-11-27T...",
    "updatedAt": "2025-11-27T..."
  }
}
```

**测试要点：**
- ✅ 有token返回200和用户数据
- ✅ 无token返回401错误
- ✅ 无效token返回401错误

---

### 测试步骤 4：创建项目（受保护）

**请求：**
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "全栈电商平台",
    "description": "使用MERN技术栈构建的完整电商解决方案，包含用户认证、购物车、支付集成等功能",
    "imageUrl": "https://images.unsplash.com/photo-1557821552-17105176677c?w=800",
    "repoUrl": "https://github.com/username/ecommerce",
    "liveUrl": "https://ecommerce-demo.vercel.app"
  }'
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "全栈电商平台",
    "description": "使用MERN技术栈构建...",
    "imageUrl": "https://...",
    "repoUrl": "https://github.com/...",
    "liveUrl": "https://...",
    "user": "...",
    "createdAt": "2025-11-27T...",
    "updatedAt": "2025-11-27T..."
  }
}
```

**测试要点：**
- ✅ 状态码 201
- ✅ 返回完整项目数据
- ✅ user字段关联到当前用户
- ✅ 无token返回401

---

### 测试步骤 5：获取所有项目（公开）

**请求：**
```bash
curl -X GET http://localhost:5000/api/projects
```

**预期响应：**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "...",
      "title": "全栈电商平台",
      "description": "...",
      "user": {
        "_id": "...",
        "username": "admin",
        "email": "admin@example.com"
      },
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

**测试要点：**
- ✅ 状态码 200
- ✅ 返回项目数组
- ✅ user字段已populate
- ✅ 无需认证即可访问

---

### 测试步骤 6：获取单个项目（公开）

**请求：**
```bash
curl -X GET http://localhost:5000/api/projects/PROJECT_ID
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "全栈电商平台",
    "description": "...",
    "user": {
      "_id": "...",
      "username": "admin"
    }
  }
}
```

**测试要点：**
- ✅ 状态码 200
- ✅ 返回单个项目
- ✅ 无效ID返回500或404

---

### 测试步骤 7：更新项目（受保护）

**请求：**
```bash
curl -X PUT http://localhost:5000/api/projects/PROJECT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "全栈电商平台 - 已更新",
    "description": "增加了支付宝和微信支付集成"
  }'
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "全栈电商平台 - 已更新",
    "description": "增加了支付宝和微信支付集成",
    "updatedAt": "2025-11-27T..."
  }
}
```

**测试要点：**
- ✅ 状态码 200
- ✅ 数据已更新
- ✅ 无token返回401

---

### 测试步骤 8：删除项目（受保护）

**请求：**
```bash
curl -X DELETE http://localhost:5000/api/projects/PROJECT_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**预期响应：**
```json
{
  "success": true,
  "data": {}
}
```

**测试要点：**
- ✅ 状态码 200
- ✅ 项目已从数据库删除
- ✅ 无token返回401

---

### 测试步骤 9：创建博客文章（受保护）

**请求：**
```bash
curl -X POST http://localhost:5000/api/blog \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "React Hooks完全指南",
    "content": "React Hooks彻底改变了我们编写React组件的方式。本文将深入探讨最常用的hooks及其使用场景。\n\nuseState是最基础的hook，它让函数组件也能拥有状态管理能力。与类组件相比，使用useState可以让代码更简洁直观。\n\nuseEffect是另一个强大的hook，它取代了生命周期方法如componentDidMount和componentDidUpdate。通过useEffect，你可以在组件中执行副作用操作。\n\n掌握这些hooks，你就能写出更干净、更易维护的React代码。"
  }'
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "React Hooks完全指南",
    "content": "...",
    "author": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**测试要点：**
- ✅ 状态码 201
- ✅ author关联到当前用户
- ✅ 无token返回401

---

### 测试步骤 10：获取所有博客文章（公开）

**请求：**
```bash
curl -X GET http://localhost:5000/api/blog
```

**预期响应：**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "...",
      "title": "React Hooks完全指南",
      "content": "...",
      "author": {
        "_id": "...",
        "username": "admin",
        "email": "admin@example.com"
      },
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

**测试要点：**
- ✅ 状态码 200
- ✅ 返回文章数组
- ✅ author已populate
- ✅ 按创建时间倒序排列

---

### 测试步骤 11：获取单篇博客（含评论）

**请求：**
```bash
curl -X GET http://localhost:5000/api/blog/BLOG_POST_ID
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "React Hooks完全指南",
    "content": "...",
    "author": {
      "_id": "...",
      "username": "admin"
    },
    "comments": [
      {
        "_id": "...",
        "body": "很棒的文章！",
        "author": {
          "username": "user2"
        },
        "createdAt": "..."
      }
    ],
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**测试要点：**
- ✅ 状态码 200
- ✅ 包含comments数组
- ✅ author已populate

---

### 测试步骤 12：更新博客文章（受保护，仅作者）

**请求：**
```bash
curl -X PUT http://localhost:5000/api/blog/BLOG_POST_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "React Hooks完全指南 - 2025版",
    "content": "更新的内容..."
  }'
```

**测试要点：**
- ✅ 作者可以更新，返回200
- ✅ 非作者返回403
- ✅ 无token返回401

---

### 测试步骤 13：删除博客文章（受保护，仅作者）

**请求：**
```bash
curl -X DELETE http://localhost:5000/api/blog/BLOG_POST_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**测试要点：**
- ✅ 作者可以删除，返回200
- ✅ 删除文章时，相关评论也被删除
- ✅ 非作者返回403
- ✅ 无token返回401

---

### 测试步骤 14：创建评论（受保护）

**请求：**
```bash
curl -X POST http://localhost:5000/api/blog/BLOG_POST_ID/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "body": "非常有帮助的文章！感谢分享。"
  }'
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "body": "非常有帮助的文章！感谢分享。",
    "author": {
      "_id": "...",
      "username": "admin",
      "email": "admin@example.com"
    },
    "post": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**测试要点：**
- ✅ 状态码 201
- ✅ author已populate
- ✅ 关联到正确的post
- ✅ 无token返回401

---

### 测试步骤 15：获取文章的所有评论（公开）

**请求：**
```bash
curl -X GET http://localhost:5000/api/blog/BLOG_POST_ID/comments
```

**预期响应：**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "...",
      "body": "非常有帮助的文章！",
      "author": {
        "username": "admin"
      },
      "createdAt": "..."
    }
  ]
}
```

**测试要点：**
- ✅ 状态码 200
- ✅ 返回评论数组
- ✅ 按时间倒序排列

---

### 测试步骤 16：提交联系表单（公开）

**请求：**
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "张三",
    "email": "zhangsan@example.com",
    "message": "您好，我对您的项目很感兴趣，希望能进一步沟通合作事宜。"
  }'
```

**预期响应：**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "张三",
    "email": "zhangsan@example.com",
    "message": "您好，我对您的项目很感兴趣...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**测试要点：**
- ✅ 状态码 201
- ✅ 消息已保存到数据库
- ✅ 无需认证

---

### 测试步骤 17：获取所有联系消息（受保护）

**请求：**
```bash
curl -X GET http://localhost:5000/api/contact \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**预期响应：**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "...",
      "name": "张三",
      "email": "zhangsan@example.com",
      "message": "您好...",
      "createdAt": "..."
    }
  ]
}
```

**测试要点：**
- ✅ 需要认证才能访问
- ✅ 返回所有消息
- ✅ 按时间倒序

---

## 错误场景测试

### 1. 重复注册
```bash
# 尝试使用相同的email或username注册
# 应返回 400 错误
```

### 2. 错误的登录凭证
```bash
# 使用错误的密码
# 应返回 401 错误
```

### 3. 无效的Token
```bash
# 使用过期或无效的token访问受保护路由
# 应返回 401 错误
```

### 4. 无效的ObjectId
```bash
# 使用无效的MongoDB ObjectId
# 应返回 404 或 500 错误
```

### 5. 未授权的更新/删除
```bash
# 用户A尝试更新用户B创建的博客文章
# 应返回 403 错误
```

### 6. 缺少必填字段
```bash
# 创建项目时不提供title
# 应返回 400 错误和验证信息
```

---

## 测试检查清单

### 用户认证 (3/3)
- [ ] 用户注册成功
- [ ] 用户登录成功
- [ ] 获取当前用户信息

### 项目管理 (5/5)
- [ ] 创建项目（需认证）
- [ ] 获取所有项目（公开）
- [ ] 获取单个项目（公开）
- [ ] 更新项目（需认证）
- [ ] 删除项目（需认证）

### 博客管理 (5/5)
- [ ] 创建文章（需认证）
- [ ] 获取所有文章（公开）
- [ ] 获取单篇文章（公开）
- [ ] 更新文章（需认证+作者）
- [ ] 删除文章（需认证+作者）

### 评论功能 (2/2)
- [ ] 创建评论（需认证）
- [ ] 获取文章评论（公开）

### 联系表单 (2/2)
- [ ] 提交消息（公开）
- [ ] 获取所有消息（需认证）

### 错误处理 (6/6)
- [ ] 重复注册返回400
- [ ] 错误凭证返回401
- [ ] 无token访问受保护路由返回401
- [ ] 无效ID返回404
- [ ] 未授权操作返回403
- [ ] 缺少必填字段返回400

---

## 使用Postman批量测试

1. 导入 `backend/postman_collection.json`
2. 设置环境变量：
   - `baseUrl`: http://localhost:5000/api
   - `token`: 从登录响应中获取
3. 按顺序运行Collection
4. 检查所有测试通过

---

## 前端集成测试

启动前端后，测试以下流程：

1. **访客流程**
   - 浏览首页
   - 查看项目列表
   - 查看博客列表
   - 阅读博客文章
   - 提交联系表单

2. **用户流程**
   - 注册新账号
   - 登录
   - 在博客文章下发表评论

3. **管理员流程**
   - 登录管理员账号
   - 进入管理后台
   - 创建项目
   - 编辑项目
   - 删除项目
   - 创建博客文章
   - 编辑博客文章
   - 删除博客文章
   - 退出登录

所有功能应该正常工作，没有错误！
