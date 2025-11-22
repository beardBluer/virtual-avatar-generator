# CORS 错误解决方案

## 🚨 问题原因

你遇到的 CORS 错误是因为浏览器的安全策略不允许网页直接调用外部 API。Replicate API 服务器没有配置允许来自本地文件（file://）的跨域请求。

## ✅ 解决方案

### 方案一：使用 Node.js 后端代理（推荐）

#### 步骤 1：安装 Node.js
1. 访问 [https://nodejs.org](https://nodejs.org)
2. 下载并安装 Node.js（LTS版本）

#### 步骤 2：安装项目依赖
在项目文件夹中打开命令行/终端，运行：

```bash
npm install
```

#### 步骤 3：启动服务器
```bash
npm start
```

#### 步骤 4：修改 HTML 文件
将 `index.html` 中的：
```html
<script src="script.js"></script>
```
改为：
```html
<script src="script-with-backend.js"></script>
```

#### 步骤 5：访问网站
打开浏览器访问：`http://localhost:3000`

---

### 方案二：使用在线代理服务

如果你想直接使用原版 `script.js`，可以使用 CORS 代理：

1. **CORS Anywhere** (免费，有限制)
   - 网址：https://cors-anywhere.herokuapp.com/
   - 在 JavaScript 代码中添加代理前缀

2. **其他代理服务**
   - 搜索 "free cors proxy"
   - 注意免费服务可能不稳定

---

### 方案三：使用浏览器插件（仅用于测试）

安装允许 CORS 的浏览器插件：
- Chrome: "CORS Unblock"
- Firefox: "CORS Everywhere"

⚠️ **注意**：仅用于开发测试，不要在生产环境中使用

## 📋 完整操作步骤

### 1. 确保已安装 Node.js
```bash
node --version
# 应该显示 v16.x.x 或更高版本
```

### 2. 安装依赖
```bash
cd e:\code\promptTOtext
npm install
```

### 3. 启动服务器
```bash
npm start
```

### 4. 访问网站
- 打开浏览器
- 访问 `http://localhost:3000`
- 输入 Replicate API 密钥
- 填写身体数据并生成图像

## 🔍 验证解决方案

如果解决方案成功，你应该看到：
1. 服务器控制台显示：`服务器运行在 http://localhost:3000`
2. 浏览器中没有 CORS 错误
3. 图像能够正常生成和显示

## ❓ 常见问题

**Q: npm install 失败怎么办？**
A: 检查网络连接，或者尝试使用国内镜像：
```bash
npm config set registry https://registry.npmmirror.com
npm install
```

**Q: 服务器启动失败怎么办？**
A: 检查端口 3000 是否被占用，或者修改 `server.js` 中的端口号。

**Q: 图像生成还是很慢怎么办？**
A: 这是正常的，AI 图像生成通常需要 30 秒到 3 分钟。

## 💡 技术原理

后端代理的工作原理：
1. 前端发送请求到本地服务器
2. 本地服务器转发请求到 Replicate API
3. Replicate API 返回响应给本地服务器
4. 本地服务器返回响应给前端

这样就避免了浏览器的 CORS 限制，因为所有请求都在同一个域内进行。