// 主应用逻辑
class App {
    constructor() {
        this.currentTaskId = null;
        this.isGenerating = false;
        this.initElements();
        this.bindEvents();
        this.checkApiKey();
        this.loadPreferences();
    }

    // 初始化DOM元素
    initElements() {
        // API密钥相关
        this.apiKeyInput = document.getElementById('apiKey');
        this.saveApiKeyBtn = document.getElementById('saveApiKey');
        this.apiKeyStatus = document.getElementById('apiKeyStatus');
        this.apiKeySection = document.getElementById('apiKeySection');

        // 表单相关
        this.generateForm = document.getElementById('generateForm');
        this.themeInput = document.getElementById('theme');
        this.titleInput = document.getElementById('title');
        this.aspectRatioSelect = document.getElementById('aspectRatio');
        this.languageSelect = document.getElementById('language');
        this.generateBtn = document.getElementById('generateBtn');

        // 加载相关
        this.loadingSection = document.getElementById('loadingSection');
        this.loadingStatus = document.getElementById('loadingStatus');
        this.progressFill = document.getElementById('progressFill');

        // 结果相关
        this.resultSection = document.getElementById('resultSection');
        this.resultImage = document.getElementById('resultImage');
        this.promptPreview = document.getElementById('promptPreview');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.newGenerateBtn = document.getElementById('newGenerateBtn');

        // 错误提示
        this.errorToast = document.getElementById('errorToast');
        this.errorMessage = document.getElementById('errorMessage');
        this.closeError = document.getElementById('closeError');

        // 页面sections
        this.sections = {
            apiKey: this.apiKeySection,
            input: document.querySelector('.input-section'),
            loading: this.loadingSection,
            result: this.resultSection
        };
    }

    // 绑定事件
    bindEvents() {
        // API密钥保存
        this.saveApiKeyBtn.addEventListener('click', () => this.saveApiKey());
        this.apiKeyInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.saveApiKey();
        });

        // 表单提交
        this.generateForm.addEventListener('submit', (e) => this.handleGenerate(e));

        // 结果页面操作
        this.downloadBtn.addEventListener('click', () => this.downloadImage());
        this.newGenerateBtn.addEventListener('click', () => this.resetToForm());

        // 错误提示关闭
        this.closeError.addEventListener('click', () => this.hideError());

        // 输入框变化时保存偏好
        this.aspectRatioSelect.addEventListener('change', () => this.savePreferences());
        this.languageSelect.addEventListener('change', () => this.savePreferences());

        // 页面卸载时保存当前状态
        window.addEventListener('beforeunload', () => {
            if (this.isGenerating) {
                // 如果正在生成，询问用户是否确定要离开
                return '图片正在生成中，确定要离开吗？';
            }
        });

        // 图片加载错误处理
        this.resultImage.addEventListener('error', () => {
            this.showError('图片加载失败，请检查网络连接或稍后重试');
        });
    }

    // 检查API密钥
    checkApiKey() {
        const apiKey = storage.getApiKey();
        if (apiKey) {
            this.apiKeyInput.value = apiKey;
            apiClient.setApiKey(apiKey);
            this.hideApiKeySection();
        } else {
            this.showApiKeySection();
        }
    }

    // 显示API密钥设置区域
    showApiKeySection() {
        this.apiKeySection.style.display = 'block';
        this.apiKeyStatus.textContent = '';
    }

    // 隐藏API密钥设置区域
    hideApiKeySection() {
        this.apiKeySection.style.display = 'none';
    }

    // 保存API密钥
    async saveApiKey() {
        const apiKey = this.apiKeyInput.value.trim();

        if (!apiKey) {
            this.showError('请输入API密钥');
            return;
        }

        // 验证API密钥格式
        if (!storage.validateApiKey(apiKey)) {
            this.showError('API密钥格式不正确，请检查后重新输入');
            return;
        }

        // 显示保存状态
        this.apiKeyStatus.textContent = '保存中...';
        this.apiKeyStatus.style.color = '#666';
        this.saveApiKeyBtn.disabled = true;

        try {
            // 保存到本地存储
            if (storage.saveApiKey(apiKey)) {
                // 设置到API客户端
                apiClient.setApiKey(apiKey);

                // 验证API密钥是否有效（可选，异步进行）
                this.validateApiKeyAsync(apiKey);

                this.apiKeyStatus.textContent = '✓ 已保存';
                this.apiKeyStatus.style.color = '#4caf50';

                // 3秒后隐藏API密钥区域
                setTimeout(() => {
                    this.hideApiKeySection();
                }, 3000);
            } else {
                this.showError('保存API密钥失败，请检查浏览器设置');
            }
        } catch (error) {
            console.error('保存API密钥错误:', error);
            this.showError('保存API密钥时出错');
        } finally {
            this.saveApiKeyBtn.disabled = false;
        }
    }

    // 异步验证API密钥
    async validateApiKeyAsync(apiKey) {
        try {
            // 这里可以添加API密钥验证逻辑
            // 由于没有现成的验证接口，暂时跳过
            console.log('API密钥已设置');
        } catch (error) {
            console.warn('API密钥验证失败:', error);
        }
    }

    // 处理生成请求
    async handleGenerate(e) {
        e.preventDefault();

        if (this.isGenerating) {
            this.showError('正在生成中，请稍候...');
            return;
        }

        const theme = this.themeInput.value.trim();
        const title = this.titleInput.value.trim();
        const aspectRatio = this.aspectRatioSelect.value;
        const language = this.languageSelect.value;

        if (!theme || !title) {
            this.showError('请填写主题和标题');
            return;
        }

        // 验证输入长度
        if (theme.length > 50) {
            this.showError('主题过长，请控制在50个字符以内');
            return;
        }

        if (title.length > 50) {
            this.showError('标题过长，请控制在50个字符以内');
            return;
        }

        try {
            // 生成提示词
            const prompt = promptGenerator.generatePrompt(theme, title, language);

            // 显示加载状态
            this.showLoading();
            this.isGenerating = true;

            // 调用API生成图片
            const imageUrl = await apiClient.generateImage(prompt, {
                aspectRatio: aspectRatio,
                onProgress: (state, progress) => this.updateProgress(state, progress)
            });

            // 显示结果
            this.showResult(imageUrl, prompt);

            // 保存到历史记录
            storage.saveGenerationHistory(theme, title, imageUrl, prompt);

        } catch (error) {
            console.error('生成图片失败:', error);
            this.showError(error.message || '生成失败，请稍后重试');
        } finally {
            this.isGenerating = false;
        }
    }

    // 显示加载状态
    showLoading() {
        this.hideAllSections();
        this.loadingSection.style.display = 'block';
        this.generateBtn.disabled = true;
        this.updateProgress('waiting', 0);
    }

    // 隐藏加载状态
    hideLoading() {
        this.loadingSection.style.display = 'none';
        this.generateBtn.disabled = false;
    }

    // 更新进度
    updateProgress(state, progress, taskInfo) {
        // 更新进度条
        this.progressFill.style.width = `${progress}%`;

        // 更新状态文本
        const statusMap = {
            'waiting': '等待处理...',
            'running': '正在生成图片...',
            'success': '生成完成！'
        };

        this.loadingStatus.textContent = statusMap[state] || '处理中...';

        // 可以根据taskInfo显示更详细的信息
        if (taskInfo && taskInfo.state === 'success' && taskInfo.costTime) {
            const seconds = Math.floor(taskInfo.costTime / 1000);
            this.loadingStatus.textContent = `生成完成！耗时 ${seconds} 秒`;
        }
    }

    // 显示结果
    showResult(imageUrl, prompt) {
        this.hideAllSections();
        this.resultSection.style.display = 'block';

        // 显示图片
        this.resultImage.src = imageUrl;

        // 显示提示词预览
        this.promptPreview.textContent = prompt;

        // 滚动到结果区域
        this.resultSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 下载图片
    downloadImage() {
        try {
            const link = document.createElement('a');
            link.href = this.resultImage.src;

            // 生成文件名
            const theme = this.themeInput.value.trim() || '识字小报';
            const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
            link.download = `${theme}_${timestamp}.png`;

            // 触发下载
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            console.log('图片下载成功');
        } catch (error) {
            console.error('下载图片失败:', error);
            this.showError('下载失败，请右键保存图片');
        }
    }

    // 返回表单
    resetToForm() {
        this.hideAllSections();
        document.querySelector('.input-section').style.display = 'block';
        this.generateForm.reset();
        this.loadPreferences();
    }

    // 显示错误提示
    showError(message) {
        this.errorMessage.textContent = message;
        this.errorToast.style.display = 'flex';

        // 自动隐藏
        setTimeout(() => this.hideError(), 5000);

        // 添加到控制台以便调试
        console.error('应用错误:', message);
    }

    // 隐藏错误提示
    hideError() {
        this.errorToast.style.display = 'none';
    }

    // 隐藏所有主要section
    hideAllSections() {
        Object.values(this.sections).forEach(section => {
            if (section) {
                section.style.display = 'none';
            }
        });
    }

    // 保存用户偏好
    savePreferences() {
        const preferences = {
            aspectRatio: this.aspectRatioSelect.value,
            language: this.languageSelect.value
        };
        storage.savePreferences(preferences);
    }

    // 加载用户偏好
    loadPreferences() {
        const preferences = storage.getPreferences();

        if (preferences.aspectRatio) {
            this.aspectRatioSelect.value = preferences.aspectRatio;
        }

        if (preferences.language) {
            this.languageSelect.value = preferences.language;
        }
    }

    // 重置应用状态
    reset() {
        this.isGenerating = false;
        this.currentTaskId = null;
        this.hideError();
        this.resetToForm();
    }

    // 获取应用状态
    getState() {
        return {
            isGenerating: this.isGenerating,
            hasApiKey: storage.hasApiKey(),
            supportedThemes: promptGenerator.getSupportedThemes()
        };
    }
}

// 初始化应用
let app;

document.addEventListener('DOMContentLoaded', () => {
    try {
        app = new App();
        console.log('应用初始化成功');

        // 添加全局错误处理
        window.addEventListener('error', (event) => {
            console.error('全局错误:', event.error);
            if (app) {
                app.showError('发生了一个错误，请刷新页面重试');
            }
        });

        // 添加未处理的Promise拒绝处理
        window.addEventListener('unhandledrejection', (event) => {
            console.error('未处理的Promise拒绝:', event.reason);
            if (app) {
                app.showError('网络请求失败，请检查网络连接');
            }
        });

    } catch (error) {
        console.error('应用初始化失败:', error);
        document.body.innerHTML = `
            <div style="text-align: center; padding: 50px; color: #333;">
                <h2>应用加载失败</h2>
                <p>请刷新页面重试，或检查浏览器控制台获取更多信息。</p>
                <button onclick="location.reload()" style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    刷新页面
                </button>
            </div>
        `;
    }
});

// 导出到全局作用域以便调试
window.app = () => app;