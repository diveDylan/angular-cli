const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Cursor API 配置
const CURSOR_API_ENDPOINT = process.env.CURSOR_API_ENDPOINT || 'https://api.cursor.sh/v1/chat/completions';

// 日志中间件
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});

// 主页路由
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 健康检查端点
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Cursor Agent API 调用端点
app.post('/api/cursor-agent', async (req, res) => {
    try {
        const { apiKey, prompt, model = 'claude-3.5-sonnet' } = req.body;

        // 验证必填参数
        if (!apiKey) {
            return res.status(400).json({ error: 'API Key 是必需的' });
        }

        if (!prompt) {
            return res.status(400).json({ error: '请求内容不能为空' });
        }

        console.log(`[Cursor API] 发送请求 - Model: ${model}, Prompt length: ${prompt.length}`);

        // 调用 Cursor API
        const response = await axios.post(
            CURSOR_API_ENDPOINT,
            {
                model: model,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 2000
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                timeout: 60000 // 60秒超时
            }
        );

        // 提取响应内容
        const aiResponse = response.data.choices?.[0]?.message?.content || '没有返回内容';
        
        console.log(`[Cursor API] 请求成功 - Response length: ${aiResponse.length}`);

        res.json({
            success: true,
            response: aiResponse,
            usage: response.data.usage,
            model: response.data.model
        });

    } catch (error) {
        console.error('[Cursor API] 错误:', error.message);
        
        let errorMessage = '调用 Cursor API 时发生错误';
        let statusCode = 500;

        if (error.response) {
            // API 返回了错误响应
            statusCode = error.response.status;
            errorMessage = error.response.data?.error?.message || error.response.data?.error || errorMessage;
            
            if (statusCode === 401) {
                errorMessage = 'API Key 无效或已过期';
            } else if (statusCode === 429) {
                errorMessage = 'API 调用频率超限，请稍后再试';
            } else if (statusCode === 500) {
                errorMessage = 'Cursor API 服务器错误';
            }
        } else if (error.request) {
            // 请求已发送但没有收到响应
            errorMessage = '无法连接到 Cursor API 服务器';
            statusCode = 503;
        } else if (error.code === 'ECONNABORTED') {
            errorMessage = '请求超时，请重试';
            statusCode = 408;
        }

        res.status(statusCode).json({
            success: false,
            error: errorMessage,
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// 获取支持的模型列表
app.get('/api/models', async (req, res) => {
    try {
        const apiKey = req.headers.authorization?.replace('Bearer ', '');
        
        if (!apiKey) {
            return res.status(401).json({ error: '需要提供 API Key' });
        }

        // 这里返回 Cursor 支持的模型列表
        // 实际项目中可以从 API 动态获取
        res.json({
            models: [
                {
                    id: 'claude-3.5-sonnet',
                    name: 'Claude 3.5 Sonnet',
                    description: '最新最强大的模型，适合复杂任务'
                },
                {
                    id: 'claude-3-opus',
                    name: 'Claude 3 Opus',
                    description: '高级模型，性能出色'
                },
                {
                    id: 'claude-3-sonnet',
                    name: 'Claude 3 Sonnet',
                    description: '平衡性能和速度'
                },
                {
                    id: 'gpt-4',
                    name: 'GPT-4',
                    description: 'OpenAI 的强大模型'
                }
            ]
        });
    } catch (error) {
        console.error('[Models API] 错误:', error.message);
        res.status(500).json({ error: '获取模型列表失败' });
    }
});

// 错误处理中间件
app.use((err, req, res, next) => {
    console.error('服务器错误:', err);
    res.status(500).json({
        success: false,
        error: '服务器内部错误',
        details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 处理
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: '接口不存在'
    });
});

// 启动服务器
app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log(`🚀 Cursor Agent 网站服务器已启动`);
    console.log(`📍 访问地址: http://localhost:${PORT}`);
    console.log(`🌍 环境: ${process.env.NODE_ENV || 'development'}`);
    console.log(`⏰ 启动时间: ${new Date().toLocaleString('zh-CN')}`);
    console.log('='.repeat(50));
});

// 优雅关闭
process.on('SIGTERM', () => {
    console.log('收到 SIGTERM 信号，准备关闭服务器...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('\n收到 SIGINT 信号，准备关闭服务器...');
    process.exit(0);
});
