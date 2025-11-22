const express = require('express');
const cors = require('cors');
const path = require('path');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

// 启用CORS
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// 代理Replicate API请求
app.post('/api/replicate', async (req, res) => {
    try {
        const { apiKey, endpoint, method = 'POST', body } = req.body;

        if (!apiKey) {
            return res.status(400).json({ error: 'API密钥不能为空' });
        }

        const replicateUrl = `https://api.replicate.com/v1${endpoint}`;

        const response = await fetch(replicateUrl, {
            method: method,
            headers: {
                'Authorization': `Token ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: body ? JSON.stringify(body) : undefined
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        res.json(data);
    } catch (error) {
        console.error('代理请求错误:', error);
        res.status(500).json({ error: '服务器内部错误' });
    }
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
    console.log(`打开浏览器访问: http://localhost:${PORT}/index.html`);
});