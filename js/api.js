// API调用模块
class APIClient {
    constructor() {
        this.baseURL = 'https://api.kie.ai/api/v1/jobs';
        this.apiKey = null;
        this.timeout = 300000; // 5分钟超时
        this.pollInterval = 3000; // 3秒轮询间隔
        this.maxPollAttempts = 60; // 最大轮询次数（3分钟）
    }

    // 设置API密钥
    setApiKey(apiKey) {
        if (!apiKey || typeof apiKey !== 'string') {
            throw new Error('API密钥格式不正确');
        }
        this.apiKey = apiKey.trim();
    }

    // 获取请求头
    getHeaders() {
        if (!this.apiKey) {
            throw new Error('请先设置API密钥');
        }

        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
        };
    }

    // 创建生成任务
    async createTask(prompt, options = {}) {
        const requestBody = {
            model: 'nano-banana-pro',
            input: {
                prompt: prompt,
                image_input: options.imageInput || [],
                aspect_ratio: options.aspectRatio || '3:4',
                resolution: options.resolution || '2K',
                output_format: options.outputFormat || 'png'
            }
        };

        // 添加可选参数
        if (options.callBackUrl) {
            requestBody.callBackUrl = options.callBackUrl;
        }

        console.log('创建生成任务，请求体:', requestBody);

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);

            const response = await fetch(`${this.baseURL}/createTask`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(requestBody),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('创建任务失败，响应:', {
                    status: response.status,
                    statusText: response.statusText,
                    body: errorText
                });
                throw new Error(`创建任务失败: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            console.log('创建任务响应:', data);

            if (data.code !== 200) {
                throw new Error(`API错误: ${data.msg || '未知错误'}`);
            }

            if (!data.data || !data.data.taskId) {
                throw new Error('响应中缺少任务ID');
            }

            return data.data.taskId;
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error('请求超时，请检查网络连接');
            }
            console.error('创建任务错误:', error);
            throw error;
        }
    }

    // 查询任务状态
    async queryTask(taskId) {
        if (!taskId) {
            throw new Error('任务ID不能为空');
        }

        console.log(`查询任务状态，任务ID: ${taskId}`);

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);

            const response = await fetch(`${this.baseURL}/recordInfo?taskId=${taskId}`, {
                method: 'GET',
                headers: this.getHeaders(),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('查询任务失败，响应:', {
                    status: response.status,
                    statusText: response.statusText,
                    body: errorText
                });
                throw new Error(`查询任务失败: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            console.log(`任务状态查询结果，状态: ${data.data?.state}`, data);

            if (data.code !== 200) {
                throw new Error(`API错误: ${data.msg || '未知错误'}`);
            }

            return data.data;
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error('请求超时，请检查网络连接');
            }
            console.error('查询任务错误:', error);
            throw error;
        }
    }

    // 轮询任务直到完成
    async pollTaskUntilComplete(taskId, onProgress) {
        let attempts = 0;
        let lastState = null;

        console.log(`开始轮询任务，任务ID: ${taskId}`);

        while (attempts < this.maxPollAttempts) {
            try {
                const taskInfo = await this.queryTask(taskId);
                const currentState = taskInfo.state;

                // 状态改变时打印日志
                if (currentState !== lastState) {
                    console.log(`任务状态变更: ${lastState} -> ${currentState}`);
                    lastState = currentState;
                }

                // 计算进度
                const progress = Math.min((attempts / this.maxPollAttempts) * 100, 95);

                // 更新进度回调
                if (onProgress) {
                    onProgress(currentState, progress, taskInfo);
                }

                if (currentState === 'success') {
                    console.log('任务完成');

                    // 解析结果
                    if (!taskInfo.resultJson) {
                        throw new Error('任务成功但未返回结果');
                    }

                    try {
                        const result = JSON.parse(taskInfo.resultJson);
                        if (!result.resultUrls || !result.resultUrls.length) {
                            throw new Error('返回结果中没有图片URL');
                        }
                        return result.resultUrls[0];
                    } catch (parseError) {
                        console.error('解析结果失败:', parseError);
                        throw new Error('解析生成结果失败');
                    }
                } else if (currentState === 'fail') {
                    const errorMsg = taskInfo.failMsg || '任务执行失败';
                    const errorCode = taskInfo.failCode || 'UNKNOWN';
                    console.error(`任务失败，错误码: ${errorCode}, 错误信息: ${errorMsg}`);
                    throw new Error(`生成失败: ${errorMsg} (错误码: ${errorCode})`);
                } else if (currentState === 'waiting') {
                    // 任务还在等待队列中
                    console.log(`任务等待中，第${attempts + 1}次查询...`);
                } else if (currentState === 'running') {
                    // 任务正在执行
                    console.log(`任务执行中，第${attempts + 1}次查询...`);
                } else {
                    console.log(`未知状态: ${currentState}`);
                }

                // 等待后再次查询
                attempts++;
                if (attempts < this.maxPollAttempts) {
                    await new Promise(resolve => setTimeout(resolve, this.pollInterval));
                }
            } catch (error) {
                console.error(`轮询第${attempts + 1}次出错:`, error);
                throw error;
            }
        }

        throw new Error(`任务超时，已轮询${this.maxPollAttempts}次（约${Math.floor(this.maxPollAttempts * this.pollInterval / 1000)}秒）`);
    }

    // 生成图片的完整流程
    async generateImage(prompt, options = {}) {
        console.log('开始生成图片，提示词长度:', prompt?.length);

        if (!this.apiKey) {
            throw new Error('请先设置API密钥');
        }

        if (!prompt || prompt.trim().length === 0) {
            throw new Error('提示词不能为空');
        }

        if (prompt.length > 10000) {
            throw new Error('提示词过长，最大支持10000字符');
        }

        const startTime = Date.now();

        try {
            // 创建任务
            console.log('第一步：创建生成任务');
            const taskId = await this.createTask(prompt, options);
            console.log(`任务创建成功，任务ID: ${taskId}`);

            // 轮询直到完成
            console.log('第二步：等待任务完成');
            const imageUrl = await this.pollTaskUntilComplete(taskId, options.onProgress);

            const endTime = Date.now();
            const duration = (endTime - startTime) / 1000;

            console.log(`图片生成完成，耗时: ${duration.toFixed(2)}秒`);
            console.log(`图片URL: ${imageUrl}`);

            return imageUrl;
        } catch (error) {
            const endTime = Date.now();
            const duration = (endTime - startTime) / 1000;

            console.error(`图片生成失败，耗时: ${duration.toFixed(2)}秒`, error);
            throw error;
        }
    }

    // 验证API密钥是否有效
    async validateApiKey() {
        if (!this.apiKey) {
            return false;
        }

        try {
            // 创建一个简单的测试任务来验证密钥
            const testPrompt = 'test image';
            const taskId = await this.createTask(testPrompt, {
                aspectRatio: '1:1',
                resolution: '1K'
            });

            if (taskId) {
                console.log('API密钥验证成功');
                return true;
            }
            return false;
        } catch (error) {
            console.error('API密钥验证失败:', error);
            return false;
        }
    }

    // 获取API使用统计（如果API支持）
    async getUsageStats() {
        // 注意：这个功能取决于Nano Banana Pro API是否提供统计接口
        // 目前API文档中没有提到相关接口，这里只是一个占位实现
        console.log('获取API使用统计功能暂未实现');
        return null;
    }

    // 取消任务（如果API支持）
    async cancelTask(taskId) {
        // 注意：这个功能取决于Nano Banana Pro API是否提供取消接口
        // 目前API文档中没有提到相关接口，这里只是一个占位实现
        console.log(`取消任务功能暂未实现，任务ID: ${taskId}`);
        return false;
    }

    // 设置超时时间
    setTimeout(timeout) {
        this.timeout = timeout;
    }

    // 设置轮询间隔
    setPollInterval(interval) {
        this.pollInterval = interval;
    }

    // 设置最大轮询次数
    setMaxPollAttempts(attempts) {
        this.maxPollAttempts = attempts;
    }
}

// 导出实例
const apiClient = new APIClient();