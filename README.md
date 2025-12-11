# 儿童双语识字小报生成器

一个基于 Nano Banana Pro API 的儿童双语识字小报生成系统，为5-9岁儿童创建中英文双语学习材料。

## 功能特点

- 🌏 **双语支持**：支持中文、英文、中英双语三种模式
- 🎨 **智能提示词生成**：根据主题自动生成包含15-20个相关词汇的完整提示词
- 🖼️ **AI图片生成**：使用 Nano Banana Pro 模型生成高质量的识字小报
- 📚 **丰富词汇库**：预置超市、医院、公园、学校、动物园、家庭等主题词汇
- 💾 **本地存储**：API密钥和生成历史安全存储在本地
- 📱 **响应式设计**：适配桌面和移动设备
- ⚡ **实时进度**：显示图片生成进度和状态
- 📥 **一键下载**：生成的图片可直接下载保存

## 快速开始

### 1. 获取API密钥

访问 [Nano Banana Pro API Key管理页面](https://kie.ai/api-key) 获取您的API密钥。

### 2. 运行应用

由于这是一个纯前端项目，您可以直接：

1. 克隆或下载本项目
2. 使用任意HTTP服务器运行（见下面的部署选项）

### 3. 使用步骤

1. 首次使用时输入API密钥并保存
2. 输入小报主题（如：超市、医院、公园）
3. 输入小报标题（如：《走进超市》《快乐医院》）
4. 选择语言模式：
   - **中英双语**：显示 中文 / 英文 格式
   - **仅中文**：只显示中文词汇
   - **仅英文**：只显示英文词汇
5. 选择画面比例（默认竖版A4）
6. 点击"生成识字小报"按钮
7. 等待生成完成，下载保存图片

## 支持的主题

系统预置了以下主题的双语词汇库：

- 🏪 **超市**：收银员(cashier)、货架(shelf)、苹果(apple)、牛奶(milk)、推车(shopping cart)等
- 🏥 **医院**：医生(doctor)、护士(nurse)、药(medicine)、体温计(thermometer)、听诊器(stethoscope)等
- 🌳 **公园**：小朋友(children)、花(flower)、树(tree)、跷跷板(seesaw)、秋千(swing)等
- 🏫 **学校**：老师(teacher)、学生(student)、书(book)、笔(pen)、黑板(blackboard)等
- 🦁 **动物园**：大象(elephant)、老虎(tiger)、猴子(monkey)、熊猫(panda)、长颈鹿(giraffe)等
- 🏠 **家庭**：爸爸(father)、妈妈(mother)、沙发(sofa)、电视(television)、冰箱(refrigerator)等

## 技术架构

- **前端**：纯 HTML5 + CSS3 + 原生 JavaScript
- **API**：Nano Banana Pro (RESTful API)
- **存储**：localStorage（浏览器本地存储）
- **部署**：静态文件服务器

## 项目结构

```
shizitupian/
├── index.html                 # 主页面
├── css/
│   └── style.css             # 主样式文件
├── js/
│   ├── app.js                # 主应用逻辑
│   ├── api.js                # API调用封装
│   ├── storage.js            # 本地存储管理
│   └── prompt-generator.js   # 提示词生成器
├── ai-docs/                  # API和提示词文档
│   ├── prompt.md             # 提示词模板
│   └── api-nanobanan-pro.md  # API接口文档
└── README.md                 # 项目说明
```

## 部署选项

### 选项1：使用本地HTTP服务器

```bash
# 使用Python 3
python -m http.server 8000

# 使用Node.js (需要安装 http-server)
npx http-server

# 使用PHP
php -S localhost:8000
```

然后访问 `http://localhost:8000`

### 选项2：使用VS Code Live Server插件

1. 在VS Code中安装 Live Server 插件
2. 右键点击 `index.html` 选择 "Open with Live Server"

### 选项3：部署到静态网站托管平台

- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Firebase Hosting**

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 注意事项

- API密钥会安全存储在浏览器本地，不会发送到第三方服务器
- 图片生成时间约30-90秒，请耐心等待
- 生成的图片会自动保存在浏览器历史记录中
- 建议在WiFi环境下使用，避免消耗大量移动数据

## 开发说明

### 添加新主题词汇

在 `js/prompt-generator.js` 中的 `themeVocabulary` 对象添加新主题：

```javascript
this.themeVocabulary['新主题'] = {
    characters: ['词汇1 拼音1', '词汇2 拼音2'],
    items: ['词汇3 拼音3', '词汇4 拼音4'],
    environment: ['词汇5 拼音5', '词汇6 拼音6']
};
```

### 自定义API配置

可以在 `js/api.js` 中修改以下参数：

- `timeout`：请求超时时间（默认5分钟）
- `pollInterval`：轮询间隔（默认3秒）
- `maxPollAttempts`：最大轮询次数（默认60次）

## 故障排除

### 常见问题

1. **API密钥错误**
   - 确保API密钥复制正确，没有多余的空格
   - 检查API密钥是否有效且未过期

2. **图片生成失败**
   - 检查网络连接
   - 确认API账户余额充足
   - 稍后重试

3. **无法下载图片**
   - 检查浏览器是否阻止了下载
   - 尝试右键图片选择"另存为"

4. **页面显示异常**
   - 刷新页面重试
   - 检查浏览器控制台是否有错误信息

## 许可证

本项目仅供学习和测试使用。

## 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 Issue
- 发送邮件

---

**注意**：本项目是一个演示项目，用于展示如何集成 Nano Banana Pro API 创建AI应用。