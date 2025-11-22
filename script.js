// 虚拟人物生成器 JavaScript 代码

class AvatarGenerator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.currentGeneration = null;
    }

    // 初始化DOM元素
    initializeElements() {
        this.form = document.getElementById('body-form');
        this.generateBtn = document.getElementById('generate-btn');
        this.placeholder = document.getElementById('placeholder');
        this.loading = document.getElementById('loading');
        this.result = document.getElementById('result');
        this.error = document.getElementById('error');
        this.generatedImage = document.getElementById('generated-image');
        this.generationDetails = document.getElementById('generation-details');
        this.errorText = document.getElementById('error-text');
        this.progressInfo = document.getElementById('progress-info');

        // 按钮
        this.downloadBtn = document.getElementById('download-btn');
        this.regenerateBtn = document.getElementById('regenerate-btn');
        this.retryBtn = document.getElementById('retry-btn');
    }

    // 绑定事件监听器
    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.downloadBtn.addEventListener('click', () => this.downloadImage());
        this.regenerateBtn.addEventListener('click', () => this.regenerate());
        this.retryBtn.addEventListener('click', () => this.retry());
    }

    // 处理表单提交
    async handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(this.form);
        const bodyData = this.extractBodyData(formData);

        await this.generateAvatar(bodyData);
    }

    // 提取身体数据
    extractBodyData(formData) {
        return {
            gender: formData.get('gender'),
            height: parseFloat(formData.get('height')),
            weight: parseFloat(formData.get('weight')),
            shoulder: parseFloat(formData.get('shoulder')) || this.calculateShoulder(formData),
            chest: parseFloat(formData.get('chest')) || this.calculateChest(formData),
            waist: parseFloat(formData.get('waist')) || this.calculateWaist(formData),
            hip: parseFloat(formData.get('hip')) || this.calculateHip(formData),
            style: formData.get('style'),
            pose: formData.get('pose'),
            apiKey: formData.get('apiKey')
        };
    }

    // 计算默认肩宽（基于身高）
    calculateShoulder(formData) {
        const height = parseFloat(formData.get('height'));
        const gender = formData.get('gender');
        if (gender === 'male') {
            return height * 0.25; // 男性肩宽约为身高的25%
        } else {
            return height * 0.22; // 女性肩宽约为身高的22%
        }
    }

    // 计算默认胸围（基于身高和体重）
    calculateChest(formData) {
        const height = parseFloat(formData.get('height'));
        const weight = parseFloat(formData.get('weight'));
        const gender = formData.get('gender');

        if (gender === 'male') {
            return (weight * 0.8) + (height * 0.2);
        } else {
            return (weight * 0.9) + (height * 0.15);
        }
    }

    // 计算默认腰围
    calculateWaist(formData) {
        const weight = parseFloat(formData.get('weight'));
        const gender = formData.get('gender');

        if (gender === 'male') {
            return weight * 0.85;
        } else {
            return weight * 0.75;
        }
    }

    // 计算默认臀围
    calculateHip(formData) {
        const weight = parseFloat(formData.get('weight'));
        const gender = formData.get('gender');

        if (gender === 'male') {
            return weight * 0.95;
        } else {
            return weight * 1.05;
        }
    }

    // 生成虚拟人物
    async generateAvatar(bodyData) {
        try {
            this.showLoading();
            this.currentGeneration = bodyData;

            // 生成AI提示词
            const prompt = this.generatePrompt(bodyData);
            console.log('生成的提示词:', prompt);

            // 调用Replicate API
            const imageUrl = await this.callReplicateAPI(bodyData.apiKey, prompt);

            if (imageUrl) {
                this.showResult(imageUrl, bodyData, prompt);
            } else {
                throw new Error('生成图像失败');
            }

        } catch (error) {
            console.error('生成错误:', error);
            this.showError(error.message);
        }
    }

    // 生成AI提示词
    generatePrompt(bodyData) {
        const { gender, height, weight, shoulder, chest, waist, hip, style, pose } = bodyData;

        // 计算BMI和体型描述
        const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
        const bodyType = this.getBodyType(bmi, chest, waist, hip);

        // 基础描述
        let prompt = `A full body portrait of ${this.getGenderDescription(gender)} with `;

        // 身体尺寸描述
        prompt += `${this.getHeightDescription(height)} height, `;
        prompt += `${this.getBodyShapeDescription(chest, waist, hip, gender)} body shape, `;
        prompt += `approximately ${bmi} BMI, `;
        prompt += `shoulder width ${shoulder}cm, chest measurement ${chest}cm, waist ${waist}cm, hip measurement ${hip}cm. `;

        // 风格描述
        prompt += this.getStyleDescription(style);

        // 姿势描述
        prompt += this.getPoseDescription(pose);

        // 质量和技术要求
        prompt += `High quality, detailed, realistic proportions, professional photography, `;
        prompt += `natural lighting, clear background, full body visible.`;

        return prompt;
    }

    // 获取性别描述
    getGenderDescription(gender) {
        const descriptions = {
            'male': 'a man',
            'female': 'a woman'
        };
        return descriptions[gender] || 'a person';
    }

    // 获取身高描述
    getHeightDescription(height) {
        if (height < 160) return 'short';
        if (height < 170) return 'average';
        if (height < 180) return 'tall';
        return 'very tall';
    }

    // 获取体型描述
    getBodyShapeDescription(chest, waist, hip, gender) {
        const waistToHip = waist / hip;
        const chestToWaist = chest / waist;

        if (gender === 'female') {
            if (waistToHip < 0.7) return 'hourglass';
            if (waistToHip < 0.8) return 'pear-shaped';
            if (chestToWaist > 1.3) return 'apple-shaped';
            return 'rectangle';
        } else {
            if (chestToWaist > 1.2) return 'athletic and muscular';
            if (bmi < 22) return 'lean and fit';
            return 'average build';
        }
    }

    // 获取体型类别
    getBodyType(bmi, chest, waist, hip) {
        if (bmi < 18.5) return 'slim';
        if (bmi < 24) return 'normal';
        if (bmi < 28) return 'slightly overweight';
        return 'overweight';
    }

    // 获取风格描述
    getStyleDescription(style) {
        const styles = {
            'realistic': 'photorealistic style, ultra detailed, high resolution photography.',
            'anime': 'anime style, clean lines, vibrant colors, manga character design.',
            'cartoon': 'cartoon style, simplified features, friendly appearance.',
            'artistic': 'artistic illustration, creative interpretation, stylized design.'
        };
        return styles[style] || styles['realistic'];
    }

    // 获取姿势描述
    getPoseDescription(pose) {
        const poses = {
            'standing': 'standing in a neutral position, arms at sides.',
            'sitting': 'sitting comfortably, relaxed posture.',
            'walking': 'walking pose, dynamic movement.',
            'action': 'dynamic action pose, athletic stance.'
        };
        return poses[pose] || poses['standing'];
    }

    // 调用Replicate API
    async callReplicateAPI(apiKey, prompt) {
        try {
            // 使用Stable Diffusion XL模型
            const model = 'stability-ai/stable-diffusion-xl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e082';

            // 首先创建预测
            const prediction = await this.createPrediction(apiKey, model, {
                prompt: prompt,
                width: 1024,
                height: 1024,
                num_inference_steps: 30,
                guidance_scale: 7.5,
                negative_prompt: 'deformed, disfigured, poor anatomy, bad proportions, blurry, low quality'
            });

            // 轮询获取结果
            const result = await this.waitForPrediction(apiKey, prediction.id);

            return result.output[0]; // 返回生成的图像URL

        } catch (error) {
            console.error('API调用错误:', error);
            throw new Error(`API调用失败: ${error.message}`);
        }
    }

    // 创建预测
    async createPrediction(apiKey, model, input) {
        const response = await fetch('https://api.replicate.com/v1/predictions', {
            method: 'POST',
            headers: {
                'Authorization': `Token ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                version: model,
                input: input
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`API请求失败: ${errorData.detail || response.statusText}`);
        }

        return await response.json();
    }

    // 等待预测完成
    async waitForPrediction(apiKey, predictionId) {
        const maxAttempts = 60; // 最多等待5分钟
        let attempts = 0;

        while (attempts < maxAttempts) {
            const prediction = await this.getPrediction(apiKey, predictionId);

            if (prediction.status === 'succeeded') {
                return prediction;
            }

            if (prediction.status === 'failed') {
                throw new Error('图像生成失败');
            }

            // 更新进度信息
            this.updateProgress(prediction.status, attempts);

            // 等待5秒后再次检查
            await this.sleep(5000);
            attempts++;
        }

        throw new Error('生成超时，请稍后重试');
    }

    // 获取预测状态
    async getPrediction(apiKey, predictionId) {
        const response = await fetch(`https://api.replicate.com/v1/predictions/${predictionId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Token ${apiKey}`
            }
        });

        if (!response.ok) {
            throw new Error(`获取预测状态失败: ${response.statusText}`);
        }

        return await response.json();
    }

    // 更新进度信息
    updateProgress(status, attempts) {
        const messages = {
            'starting': '正在启动AI模型...',
            'processing': '正在生成图像...',
            'succeeded': '生成完成！',
            'failed': '生成失败',
            'canceled': '生成已取消'
        };

        if (this.progressInfo) {
            this.progressInfo.textContent = messages[status] || `正在处理... (${attempts * 5}秒)`;
        }
    }

    // 延时函数
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // 显示加载状态
    showLoading() {
        this.placeholder.style.display = 'none';
        this.result.style.display = 'none';
        this.error.style.display = 'none';
        this.loading.style.display = 'block';

        this.generateBtn.disabled = true;
        this.generateBtn.querySelector('.btn-text').style.display = 'none';
        this.generateBtn.querySelector('.loading').style.display = 'inline';
    }

    // 显示结果
    showResult(imageUrl, bodyData, prompt) {
        this.loading.style.display = 'none';
        this.placeholder.style.display = 'none';
        this.error.style.display = 'none';
        this.result.style.display = 'block';

        this.generatedImage.src = imageUrl;

        // 显示生成参数
        this.generationDetails.innerHTML = `
            <p><strong>性别:</strong> ${bodyData.gender === 'male' ? '男性' : '女性'}</p>
            <p><strong>身高:</strong> ${bodyData.height}cm</p>
            <p><strong>体重:</strong> ${bodyData.weight}kg</p>
            <p><strong>风格:</strong> ${this.getStyleText(bodyData.style)}</p>
            <p><strong>姿势:</strong> ${this.getPoseText(bodyData.pose)}</p>
            <details>
                <summary>AI提示词 (点击查看)</summary>
                <p style="font-size: 12px; color: #666; margin-top: 10px;">${prompt}</p>
            </details>
        `;

        this.generateBtn.disabled = false;
        this.generateBtn.querySelector('.btn-text').style.display = 'inline';
        this.generateBtn.querySelector('.loading').style.display = 'none';
    }

    // 显示错误
    showError(message) {
        this.loading.style.display = 'none';
        this.placeholder.style.display = 'none';
        this.result.style.display = 'none';
        this.error.style.display = 'block';

        this.errorText.textContent = message;

        this.generateBtn.disabled = false;
        this.generateBtn.querySelector('.btn-text').style.display = 'inline';
        this.generateBtn.querySelector('.loading').style.display = 'none';
    }

    // 获取风格文本
    getStyleText(style) {
        const styles = {
            'realistic': '写实风格',
            'anime': '动漫风格',
            'cartoon': '卡通风格',
            'artistic': '艺术风格'
        };
        return styles[style] || '写实风格';
    }

    // 获取姿势文本
    getPoseText(pose) {
        const poses = {
            'standing': '站立',
            'sitting': '坐着',
            'walking': '行走',
            'action': '动作姿势'
        };
        return poses[pose] || '站立';
    }

    // 下载图像
    downloadImage() {
        const link = document.createElement('a');
        link.href = this.generatedImage.src;
        link.download = `avatar_${Date.now()}.png`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // 重新生成
    regenerate() {
        if (this.currentGeneration) {
            this.generateAvatar(this.currentGeneration);
        }
    }

    // 重试
    retry() {
        this.form.dispatchEvent(new Event('submit'));
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new AvatarGenerator();
});