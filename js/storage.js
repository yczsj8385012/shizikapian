// 本地存储管理模块
class StorageManager {
    constructor() {
        this.API_KEY_KEY = 'nanobanan_api_key';
        this.HISTORY_KEY = 'generation_history';
        this.MAX_HISTORY = 10;
    }

    // 保存API密钥
    saveApiKey(apiKey) {
        try {
            if (!apiKey || apiKey.trim().length === 0) {
                console.error('API密钥不能为空');
                return false;
            }

            localStorage.setItem(this.API_KEY_KEY, apiKey.trim());
            console.log('API密钥保存成功');
            return true;
        } catch (error) {
            console.error('保存API密钥失败:', error);
            return false;
        }
    }

    // 获取API密钥
    getApiKey() {
        try {
            const apiKey = localStorage.getItem(this.API_KEY_KEY);
            return apiKey ? apiKey.trim() : null;
        } catch (error) {
            console.error('获取API密钥失败:', error);
            return null;
        }
    }

    // 删除API密钥
    removeApiKey() {
        try {
            localStorage.removeItem(this.API_KEY_KEY);
            console.log('API密钥已删除');
            return true;
        } catch (error) {
            console.error('删除API密钥失败:', error);
            return false;
        }
    }

    // 检查是否有API密钥
    hasApiKey() {
        const apiKey = this.getApiKey();
        return apiKey !== null && apiKey.length > 0;
    }

    // 验证API密钥格式
    validateApiKey(apiKey) {
        if (!apiKey) return false;

        // 基本验证：长度应该大于10个字符
        const trimmedKey = apiKey.trim();
        return trimmedKey.length >= 10;
    }

    // 保存生成历史
    saveGenerationHistory(theme, title, imageUrl, prompt = '') {
        try {
            const history = this.getGenerationHistory();

            const newItem = {
                id: Date.now().toString(),
                theme: theme.trim(),
                title: title.trim(),
                imageUrl: imageUrl,
                prompt: prompt,
                timestamp: new Date().toISOString()
            };

            // 添加到历史记录开头
            history.unshift(newItem);

            // 只保留最近的记录
            if (history.length > this.MAX_HISTORY) {
                history.splice(this.MAX_HISTORY);
            }

            localStorage.setItem(this.HISTORY_KEY, JSON.stringify(history));
            console.log('生成历史保存成功');
            return true;
        } catch (error) {
            console.error('保存生成历史失败:', error);
            return false;
        }
    }

    // 获取生成历史
    getGenerationHistory() {
        try {
            const history = localStorage.getItem(this.HISTORY_KEY);
            return history ? JSON.parse(history) : [];
        } catch (error) {
            console.error('获取生成历史失败:', error);
            return [];
        }
    }

    // 删除特定历史记录
    removeFromHistory(id) {
        try {
            const history = this.getGenerationHistory();
            const filteredHistory = history.filter(item => item.id !== id);

            localStorage.setItem(this.HISTORY_KEY, JSON.stringify(filteredHistory));
            console.log('历史记录删除成功');
            return true;
        } catch (error) {
            console.error('删除历史记录失败:', error);
            return false;
        }
    }

    // 清空所有历史记录
    clearHistory() {
        try {
            localStorage.removeItem(this.HISTORY_KEY);
            console.log('历史记录已清空');
            return true;
        } catch (error) {
            console.error('清空历史记录失败:', error);
            return false;
        }
    }

    // 保存用户偏好设置
    savePreferences(preferences) {
        try {
            const currentPrefs = this.getPreferences();
            const updatedPrefs = { ...currentPrefs, ...preferences };
            localStorage.setItem('user_preferences', JSON.stringify(updatedPrefs));
            console.log('偏好设置保存成功');
            return true;
        } catch (error) {
            console.error('保存偏好设置失败:', error);
            return false;
        }
    }

    // 获取用户偏好设置
    getPreferences() {
        try {
            const prefs = localStorage.getItem('user_preferences');
            return prefs ? JSON.parse(prefs) : {
                aspectRatio: '3:4',
                language: 'both',
                resolution: '2K',
                outputFormat: 'png'
            };
        } catch (error) {
            console.error('获取偏好设置失败:', error);
            return {
                aspectRatio: '3:4',
                language: 'both',
                resolution: '2K',
                outputFormat: 'png'
            };
        }
    }

    // 获取存储使用情况
    getStorageInfo() {
        try {
            let totalSize = 0;
            let itemCount = 0;

            for (let key in localStorage) {
                if (localStorage.hasOwnProperty(key)) {
                    totalSize += localStorage[key].length + key.length;
                    itemCount++;
                }
            }

            return {
                totalSize: totalSize, // 字节
                itemCount: itemCount,
                availableSpace: 5 * 1024 * 1024 - totalSize // 假设localStorage限制为5MB
            };
        } catch (error) {
            console.error('获取存储信息失败:', error);
            return null;
        }
    }

    // 清理过期或无效的数据
    cleanup() {
        try {
            const history = this.getGenerationHistory();
            const validHistory = history.filter(item => {
                // 检查是否有必要的字段
                return item.theme && item.title && item.timestamp;
            });

            if (validHistory.length !== history.length) {
                localStorage.setItem(this.HISTORY_KEY, JSON.stringify(validHistory));
                console.log('清理了无效的历史记录');
            }

            // 检查API密钥格式
            const apiKey = this.getApiKey();
            if (apiKey && !this.validateApiKey(apiKey)) {
                this.removeApiKey();
                console.log('清理了无效的API密钥');
            }

            return true;
        } catch (error) {
            console.error('清理存储数据失败:', error);
            return false;
        }
    }
}

// 导出实例
const storage = new StorageManager();

// 页面加载时进行清理
document.addEventListener('DOMContentLoaded', () => {
    storage.cleanup();
});