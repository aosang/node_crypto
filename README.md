# Node Crypto Demo

一个前后端数据加密传输的示例项目，使用 crypto-js 实现 AES 加密。

## 项目结构

```
node_crypto/
├── crypto/          # 前端项目 (Vue 3 + Vite)
└── server/          # 后端项目 (Node.js + Express)
```

## 功能特性

- ✅ 前后端数据加密传输
- ✅ 使用 crypto-js 进行 AES 加密
- ✅ 请求/响应拦截器自动加解密
- ✅ 环境变量管理密钥

## 快速开始

### 1. 安装依赖

```bash
# 前端
cd crypto
pnpm install

# 后端
cd server
pnpm install
```

### 2. 配置环境变量

#### 前端 (`crypto/.env`)
```bash
VITE_SECRET_KEY=mySecretKey123456
```

#### 后端 (`server/.env`)
```bash
SECRET_KEY=mySecretKey123456
```

**注意：** 前后端密钥必须一致！

### 3. 启动项目

```bash
# 启动后端 (在 server 目录)
pnpm start

# 启动前端 (在 crypto 目录)
pnpm dev
```

### 4. 访问应用

打开浏览器访问：`http://localhost:5173`

## 加密流程

```
前端发送：
数据对象 → JSON序列化 → AES加密 → 发送加密字符串

后端接收：
加密字符串 → AES解密 → JSON解析 → 处理业务逻辑

后端返回：
数据对象 → JSON序列化 → AES加密 → 返回加密字符串

前端接收：
加密字符串 → AES解密 → JSON解析 → 显示数据
```

## 技术栈

### 前端
- Vue 3
- Vite
- Axios
- crypto-js

### 后端
- Node.js
- Express
- crypto-js
- dotenv

## 注意事项

1. `.env` 文件包含敏感信息，不要提交到 Git
2. 生产环境请使用更复杂的密钥
3. 前后端密钥必须完全一致

## License

MIT
