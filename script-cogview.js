// 虚拟人物生成器 JavaScript 代码 (使用智谱AI CogView-4)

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

        // 检查关键元素是否存在
        if (!this.form || !this.generateBtn) {
            console.error('关键DOM元素未找到');
            throw new Error('页面元素加载失败，请检查HTML文件');
        }
    }

    // 绑定事件监听器
    bindEvents() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
        if (this.downloadBtn) {
            this.downloadBtn.addEventListener('click', () => this.downloadImage());
        }
        if (this.regenerateBtn) {
            this.regenerateBtn.addEventListener('click', () => this.regenerate());
        }
        if (this.retryBtn) {
            this.retryBtn.addEventListener('click', () => this.retry());
        }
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
            bodyShape: formData.get('bodyShape'),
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

            // 调用智谱AI CogView-4 API
            const imageUrl = await this.callCogViewAPI(bodyData.apiKey, prompt, bodyData.style);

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

    // 生成AI提示词（中文，更适合CogView-4）
    generatePrompt(bodyData) {
        const { gender, height, weight, shoulder, chest, waist, hip, bodyShape, style, pose } = bodyData;

        // 计算BMI
        const bmi = (weight / ((height / 100) ** 2)).toFixed(1);

        // 中文描述更符合CogView-4的优化
        let prompt = `全身肖像画，一个${this.getGenderDescription(gender)}，`;

        // 身体尺寸描述
        prompt += `身高${this.getHeightDescription(height)}，`;

        // 优先使用用户选择的身材类型，否则自动计算
        if (bodyShape && bodyShape.trim() !== '') {
            prompt += `${this.getSelectedBodyShapeDescription(bodyShape)}身材，`;
        } else {
            prompt += `${this.getBodyShapeDescription(chest, waist, hip, gender, bmi)}身材，`;
        }

        prompt += `BMI约${bmi}，`;
        prompt += `肩宽${shoulder}厘米，胸围${chest}厘米，腰围${waist}厘米，臀围${hip}厘米。`;

        // 风格描述
        prompt += this.getStyleDescription(style);

        // 姿势描述
        prompt += this.getPoseDescription(pose);

        // 质量和技术要求
        prompt += `高质量，细节丰富，比例准确，专业摄影，自然光线，清晰背景，全身可见。`;

        return prompt;
    }

    // 获取性别描述（中文）
    getGenderDescription(gender) {
        const descriptions = {
            'male': '男性',
            'female': '女性'
        };
        return descriptions[gender] || '人';
    }

    // 获取身高描述（中文）
    getHeightDescription(height) {
        if (height < 160) return '较矮的';
        if (height < 170) return '中等身高的';
        if (height < 180) return '较高的';
        return '非常高的';
    }

    // 获取体型描述（中文）
    getBodyShapeDescription(chest, waist, hip, gender, bmi) {
        const waistToHip = waist / hip;
        const chestToWaist = chest / waist;

        if (gender === 'female') {
            if (waistToHip < 0.7) return '沙漏型';
            if (waistToHip < 0.8) return '梨型身材';
            if (chestToWaist > 1.3) return '苹果型身材';
            return '矩形身材';
        } else {
            if (chestToWaist > 1.2) return '健美肌肉型';
            if (bmi < 22) return '瘦长型';
            return '中等身材';
        }
    }

    // 获取风格描述（中文）
    getStyleDescription(style) {
        const styles = {
            'realistic': '写实风格，超精细，高分辨率摄影。',
            'anime': '动漫风格，线条干净，色彩鲜艳，漫画人物设计。',
            'cartoon': '卡通风格，特征简化，友好的外观。',
            'artistic': '艺术插画，创意诠释，风格化设计。'
        };
        return styles[style] || styles['realistic'];
    }

    // 获取姿势描述（中文）
    getPoseDescription(pose) {
        const poses = {
            'standing': '站立姿势，双臂自然垂放。',
            'sitting': '舒适坐着，放松的姿势。',
            'walking': '行走姿势，动态移动。',
            'action': '动态动作姿势，运动姿态。'
        };
        return poses[pose] || poses['standing'];
    }

    // 获取用户选择的身材类型描述（中文）
    getSelectedBodyShapeDescription(bodyShape) {
        const bodyShapes = {
            'hourglass': '沙漏型',
            'pear': '梨型',
            'apple': '苹果型',
            'rectangle': '矩形',
            'inverted-triangle': '倒三角型',
            'athletic': '运动型',
            'slender': '纤细型',
            'curvy': '丰满曲线型'
        };
        return bodyShapes[bodyShape] || '中等';
    }

    // 调用智谱AI CogView-4 API
    async callCogViewAPI(apiKey, prompt, style) {
        try {
            // 内置API密钥作为备用
            const builtinApiKey = '256ce29567ae4a60a1412e83f04370da.FhrWRxtAt0vJvyPN';
            const finalApiKey = apiKey || builtinApiKey;

            // 根据风格选择质量参数
            const quality = style === 'realistic' ? 'hd' : 'standard';

            const requestData = {
                model: 'cogview-4-250304',
                prompt: prompt,
                quality: quality,
                size: '1024x1024',
                watermark_enabled: false, // 关闭水印
                user_id: this.generateUserId()
            };

            const response = await fetch('https://open.bigmodel.cn/api/paas/v4/images/generations', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${finalApiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`API请求失败: ${errorData.error?.message || response.statusText}`);
            }

            const result = await response.json();

            if (result.data && result.data.length > 0) {
                return result.data[0].url;
            } else {
                throw new Error('API返回的数据格式不正确');
            }

        } catch (error) {
            console.error('CogView API调用错误:', error);
            throw new Error(`API调用失败: ${error.message}`);
        }
    }

    // 生成用户ID
    generateUserId() {
        return 'user_' + Math.random().toString(36).substr(2, 16);
    }

    // 显示加载状态
    showLoading() {
        if (this.placeholder) this.placeholder.style.display = 'none';
        if (this.result) this.result.style.display = 'none';
        if (this.error) this.error.style.display = 'none';
        if (this.loading) this.loading.style.display = 'block';

        if (this.generateBtn) {
            this.generateBtn.disabled = true;
            const btnText = this.generateBtn.querySelector('.btn-text');
            const loadingText = this.generateBtn.querySelector('.loading');
            if (btnText) btnText.style.display = 'none';
            if (loadingText) loadingText.style.display = 'inline';
        }

        // 更新进度信息
        if (this.progressInfo) {
            this.progressInfo.textContent = '正在调用智谱AI生成图像，请稍候...';
        }
    }

    // 显示结果
    showResult(imageUrl, bodyData, prompt) {
        if (this.loading) this.loading.style.display = 'none';
        if (this.placeholder) this.placeholder.style.display = 'none';
        if (this.error) this.error.style.display = 'none';
        if (this.result) this.result.style.display = 'block';

        if (this.generatedImage) this.generatedImage.src = imageUrl;

        // 显示生成参数
        if (this.generationDetails) {
            const bodyShapeText = bodyData.bodyShape && bodyData.bodyShape.trim() !== ''
                ? this.getSelectedBodyShapeDescription(bodyData.bodyShape)
                : '自动计算';

            this.generationDetails.innerHTML = `
                <p><strong>性别:</strong> ${bodyData.gender === 'male' ? '男性' : '女性'}</p>
                <p><strong>身高:</strong> ${bodyData.height}cm</p>
                <p><strong>体重:</strong> ${bodyData.weight}kg</p>
                <p><strong>身材类型:</strong> ${bodyShapeText}</p>
                <p><strong>风格:</strong> ${this.getStyleText(bodyData.style)}</p>
                <p><strong>姿势:</strong> ${this.getPoseText(bodyData.pose)}</p>
                <p><strong>AI模型:</strong> 智谱AI CogView-4</p>
                <details>
                    <summary>AI提示词 (点击查看)</summary>
                    <p style="font-size: 12px; color: #666; margin-top: 10px;">${prompt}</p>
                </details>
            `;
        }

        if (this.generateBtn) {
            this.generateBtn.disabled = false;
            const btnText = this.generateBtn.querySelector('.btn-text');
            const loadingText = this.generateBtn.querySelector('.loading');
            if (btnText) btnText.style.display = 'inline';
            if (loadingText) loadingText.style.display = 'none';
        }
    }

    // 显示错误
    showError(message) {
        if (this.loading) this.loading.style.display = 'none';
        if (this.placeholder) this.placeholder.style.display = 'none';
        if (this.result) this.result.style.display = 'none';
        if (this.error) this.error.style.display = 'block';

        if (this.errorText) this.errorText.textContent = message;

        if (this.generateBtn) {
            this.generateBtn.disabled = false;
            const btnText = this.generateBtn.querySelector('.btn-text');
            const loadingText = this.generateBtn.querySelector('.loading');
            if (btnText) btnText.style.display = 'inline';
            if (loadingText) loadingText.style.display = 'none';
        }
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