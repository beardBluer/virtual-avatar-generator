# 🚀 Vercel部署完整教程

## 📋 部署前的准备工作

### 1. 确认项目文件结构
确保你的项目文件夹包含以下文件：
```
promptTOtext/
├── index.html              # 主页面
├── styles.css              # 样式文件
├── script-cogview.js       # JavaScript功能代码
├── vercel.json            # Vercel配置文件
├── README-CogView.md      # 项目说明
└── 其他文档文件...
```

### 2. 检查关键文件
- ✅ `index.html` - 确保引用了 `script-cogview.js`
- ✅ `script-cogview.js` - 确保包含内置API密钥
- ✅ `vercel.json` - Vercel配置文件

## 🔧 方法一：通过GitHub部署（推荐）

### 步骤1：创建GitHub仓库
1. 访问 [github.com](https://github.com) 并登录
2. 点击右上角的 "+" 号，选择 "New repository"
3. 填写仓库信息：
   - Repository name: `virtual-avatar-generator`
   - Description: `AI虚拟人物生成器 - 根据身体尺寸生成虚拟人物图像`
   - 选择 Public（公开）或 Private（私有）
4. 点击 "Create repository"

### 步骤2：上传代码到GitHub

#### 方法A：使用GitHub Desktop（推荐新手）
1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)
2. 打开GitHub Desktop，登录你的GitHub账户
3. 点击 "File" → "Add Local Repository"
4. 选择你的项目文件夹 `e:\code\promptTOtext`
5. 在底部输入提交信息："Initial commit - 虚拟人物生成器"
6. 点击 "Commit to main"
7. 点击 "Publish repository"
8. 选择GitHub账户和仓库名称
9. 点击 "Publish repository"

#### 方法B：使用命令行（适合有经验的用户）
1. 在项目文件夹中右键，选择"Git Bash Here"
2. 执行以下命令：
```bash
git init
git add .
git commit -m "Initial commit - 虚拟人物生成器"
git branch -M main
git remote add origin https://github.com/你的用户名/virtual-avatar-generator.git
git push -u origin main
```

### 步骤3：连接Vercel
1. 访问 [vercel.com](https://vercel.com)
2. 使用GitHub账户登录（推荐）或注册新账户
3. 点击 "New Project"
4. 选择你的GitHub仓库 `virtual-avatar-generator`
5. 点击 "Import"

### 步骤4：配置项目设置
1. **Project Name**: `virtual-avatar-generator`（或自定义）
2. **Framework Preset**: 选择 "Other"
3. **Root Directory**: 保持默认（根目录）
4. **Build Settings**: 通常自动检测，无需修改

### 步骤5：部署
1. 点击 "Deploy" 按钮
2. 等待部署完成（通常1-3分钟）
3. 部署成功后会显示你的网站URL

## 🔧 方法二：直接拖拽部署（简单快速）

### 步骤1：准备文件
1. 创建一个新文件夹，例如 `deploy`
2. 将以下文件复制到 `deploy` 文件夹：
   - `index.html`
   - `styles.css`
   - `script-cogview.js`
   - `vercel.json`

### 步骤2：部署到Vercel
1. 访问 [vercel.com](https://vercel.com)
2. 注册或登录账户
3. 点击 "New Project"
4. 不要选择GitHub，而是直接将 `deploy` 文件夹拖拽到页面上
5. 项目名称输入：`virtual-avatar-generator`
6. 点击 "Deploy"

## ⚙️ 部署后配置

### 1. 自定义域名（可选）
1. 在Vercel项目中点击 "Settings"
2. 选择 "Domains"
3. 添加你的自定义域名
4. 按照提示配置DNS记录

### 2. 环境变量（可选）
如果需要保护API密钥：
1. 在项目设置中点击 "Environment Variables"
2. 添加：
   - Name: `ZHIPU_API_KEY`
   - Value: `256ce29567ae4a60a1412e83f04370da.FhrWRxtAt0vJvyPN`
3. 修改JavaScript代码使用环境变量

## 🎯 部署成功后

### 访问你的网站
- Vercel会提供一个类似 `https://virtual-avatar-generator.vercel.app` 的URL
- 直接访问即可使用你的虚拟人物生成器

### 分享链接
- 将链接分享给朋友
- 在社交媒体上展示你的作品

## 🔄 更新网站

### 方法1：通过GitHub更新
1. 修改本地文件
2. 提交到GitHub：
   ```bash
   git add .
   git commit -m "更新功能描述"
   git push
   ```
3. Vercel会自动检测并重新部署

### 方法2：通过Vercel Dashboard更新
1. 在Vercel项目中点击 "Redeploy"
2. 或者拖拽新文件覆盖

## 🔍 常见问题解决

### 问题1：部署失败
- 检查 `vercel.json` 文件格式是否正确
- 确保没有语法错误

### 问题2：网站无法访问
- 检查部署状态是否为 "Ready"
- 等待几分钟让DNS传播

### 问题3：功能不正常
- 检查浏览器控制台是否有错误
- 确保所有文件路径正确

### 问题4：API调用失败
- 检查API密钥是否正确
- 确认网络连接正常

## 💡 优化建议

### 1. 添加网站图标
在 `index.html` 的 `<head>` 中添加：
```html
<link rel="icon" type="image/png" href="favicon.png">
```

### 2. 添加SEO优化
```html
<meta name="description" content="AI虚拟人物生成器 - 根据身体尺寸生成虚拟人物图像">
<meta name="keywords" content="AI,虚拟人物,图像生成,身材,智谱AI">
```

### 3. 添加分析统计
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

## 📊 Vercel免费版限制

### 免费额度
- ✅ 100GB带宽/月
- ✅ 无限静态网站
- ✅ 自动HTTPS
- ✅ 全球CDN
- ✅ 自定义域名

### 升级到Pro
- 更多带宽
- 无限函数执行
- 优先支持
- 边缘函数

---

🎉 **恭喜！按照这个教程，你就能成功将虚拟人物生成器部署到互联网上了！**

有任何问题随时问我！