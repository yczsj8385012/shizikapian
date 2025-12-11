// 提示词生成模块
class PromptGenerator {
    constructor() {
        // 主题词汇库 - 支持中英文双语
        this.themeVocabulary = {
            '超市': {
                characters: [
                    { cn: '收银员', en: 'cashier' },
                    { cn: '顾客', en: 'customer' },
                    { cn: '保安', en: 'security guard' }
                ],
                items: [
                    { cn: '货架', en: 'shelf' },
                    { cn: '苹果', en: 'apple' },
                    { cn: '牛奶', en: 'milk' },
                    { cn: '面包', en: 'bread' },
                    { cn: '推车', en: 'shopping cart' },
                    { cn: '商品', en: 'product' },
                    { cn: '篮子', en: 'basket' },
                    { cn: '水果', en: 'fruit' },
                    { cn: '蔬菜', en: 'vegetable' },
                    { cn: '巧克力', en: 'chocolate' }
                ],
                environment: [
                    { cn: '出口', en: 'exit' },
                    { cn: '入口', en: 'entrance' },
                    { cn: '灯', en: 'light' },
                    { cn: '墙', en: 'wall' },
                    { cn: '价格', en: 'price' },
                    { cn: '招牌', en: 'sign' },
                    { cn: '玻璃', en: 'glass' },
                    { cn: '门', en: 'door' }
                ]
            },
            '医院': {
                characters: [
                    { cn: '医生', en: 'doctor' },
                    { cn: '护士', en: 'nurse' },
                    { cn: '病人', en: 'patient' },
                    { cn: '药剂师', en: 'pharmacist' }
                ],
                items: [
                    { cn: '药', en: 'medicine' },
                    { cn: '针', en: 'needle' },
                    { cn: '体温计', en: 'thermometer' },
                    { cn: '床', en: 'bed' },
                    { cn: '病历', en: 'medical record' },
                    { cn: '听诊器', en: 'stethoscope' },
                    { cn: '手术刀', en: 'scalpel' },
                    { cn: '药瓶', en: 'medicine bottle' },
                    { cn: '药箱', en: 'medicine box' },
                    { cn: '口罩', en: 'mask' }
                ],
                environment: [
                    { cn: '门', en: 'door' },
                    { cn: '窗', en: 'window' },
                    { cn: '灯', en: 'light' },
                    { cn: '墙', en: 'wall' },
                    { cn: '挂号', en: 'registration' },
                    { cn: '接待台', en: 'reception desk' },
                    { cn: '走廊', en: 'corridor' },
                    { cn: '等待区', en: 'waiting area' },
                    { cn: '手术室', en: 'operating room' },
                    { cn: '诊所', en: 'clinic' }
                ]
            },
            '公园': {
                characters: [
                    { cn: '小朋友', en: 'children' },
                    { cn: '家长', en: 'parents' },
                    { cn: '老人', en: 'elderly' },
                    { cn: '教练', en: 'coach' }
                ],
                items: [
                    { cn: '花', en: 'flower' },
                    { cn: '树', en: 'tree' },
                    { cn: '跷跷板', en: 'seesaw' },
                    { cn: '秋千', en: 'swing' },
                    { cn: '滑梯', en: 'slide' },
                    { cn: '椅子', en: 'chair' },
                    { cn: '鸟', en: 'bird' },
                    { cn: '蝴蝶', en: 'butterfly' },
                    { cn: '球', en: 'ball' },
                    { cn: '风筝', en: 'kite' }
                ],
                environment: [
                    { cn: '路', en: 'path' },
                    { cn: '草地', en: 'grass' },
                    { cn: '亭子', en: 'pavilion' },
                    { cn: '水池', en: 'pool' },
                    { cn: '太阳', en: 'sun' },
                    { cn: '云', en: 'cloud' },
                    { cn: '山', en: 'mountain' },
                    { cn: '桥', en: 'bridge' },
                    { cn: '石子', en: 'pebble' },
                    { cn: '石凳', en: 'stone bench' }
                ]
            },
            '学校': {
                characters: [
                    { cn: '老师', en: 'teacher' },
                    { cn: '学生', en: 'student' },
                    { cn: '校长', en: 'principal' },
                    { cn: '保安', en: 'security guard' }
                ],
                items: [
                    { cn: '书', en: 'book' },
                    { cn: '笔', en: 'pen' },
                    { cn: '桌子', en: 'desk' },
                    { cn: '椅子', en: 'chair' },
                    { cn: '黑板', en: 'blackboard' },
                    { cn: '白板', en: 'whiteboard' },
                    { cn: '文具盒', en: 'pencil case' },
                    { cn: '书包', en: 'school bag' },
                    { cn: '作业本', en: 'notebook' },
                    { cn: '铅笔', en: 'pencil' }
                ],
                environment: [
                    { cn: '教室', en: 'classroom' },
                    { cn: '操场', en: 'playground' },
                    { cn: '图书馆', en: 'library' },
                    { cn: '食堂', en: 'canteen' },
                    { cn: '门', en: 'door' },
                    { cn: '窗', en: 'window' },
                    { cn: '楼梯', en: 'stairs' },
                    { cn: '走廊', en: 'corridor' },
                    { cn: '墙', en: 'wall' },
                    { cn: '地', en: 'floor' }
                ]
            },
            '动物园': {
                characters: [
                    { cn: '饲养员', en: 'zookeeper' },
                    { cn: '游客', en: 'visitor' },
                    { cn: '小朋友', en: 'children' },
                    { cn: '导游', en: 'guide' }
                ],
                items: [
                    { cn: '大象', en: 'elephant' },
                    { cn: '老虎', en: 'tiger' },
                    { cn: '猴子', en: 'monkey' },
                    { cn: '熊猫', en: 'panda' },
                    { cn: '长颈鹿', en: 'giraffe' },
                    { cn: '狮子', en: 'lion' },
                    { cn: '孔雀', en: 'peacock' },
                    { cn: '鸵鸟', en: 'ostrich' },
                    { cn: '海豹', en: 'seal' },
                    { cn: '兔子', en: 'rabbit' }
                ],
                environment: [
                    { cn: '笼子', en: 'cage' },
                    { cn: '水池', en: 'pool' },
                    { cn: '树', en: 'tree' },
                    { cn: '草', en: 'grass' },
                    { cn: '山', en: 'mountain' },
                    { cn: '石头', en: 'rock' },
                    { cn: '路', en: 'path' },
                    { cn: '桥', en: 'bridge' },
                    { cn: '门', en: 'gate' },
                    { cn: '栅栏', en: 'fence' }
                ]
            },
            '家庭': {
                characters: [
                    { cn: '爸爸', en: 'father' },
                    { cn: '妈妈', en: 'mother' },
                    { cn: '孩子', en: 'child' },
                    { cn: '爷爷', en: 'grandfather' },
                    { cn: '奶奶', en: 'grandmother' }
                ],
                items: [
                    { cn: '沙发', en: 'sofa' },
                    { cn: '桌子', en: 'table' },
                    { cn: '椅子', en: 'chair' },
                    { cn: '床', en: 'bed' },
                    { cn: '电视', en: 'television' },
                    { cn: '冰箱', en: 'refrigerator' },
                    { cn: '书架', en: 'bookshelf' },
                    { cn: '电话', en: 'telephone' },
                    { cn: '玩具', en: 'toy' },
                    { cn: '花盆', en: 'flower pot' }
                ],
                environment: [
                    { cn: '客厅', en: 'living room' },
                    { cn: '卧室', en: 'bedroom' },
                    { cn: '厨房', en: 'kitchen' },
                    { cn: '厕所', en: 'bathroom' },
                    { cn: '阳台', en: 'balcony' },
                    { cn: '门', en: 'door' },
                    { cn: '窗', en: 'window' },
                    { cn: '墙', en: 'wall' },
                    { cn: '地板', en: 'floor' },
                    { cn: '灯', en: 'light' }
                ]
            }
        };

        // 通用词汇库，用于未定义的主题
        this.commonVocabulary = {
            characters: [
                { cn: '人', en: 'person' },
                { cn: '小朋友', en: 'children' },
                { cn: '大人', en: 'adult' }
            ],
            items: [
                { cn: '物品', en: 'item' },
                { cn: '东西', en: 'thing' },
                { cn: '工具', en: 'tool' },
                { cn: '玩具', en: 'toy' }
            ],
            environment: [
                { cn: '房间', en: 'room' },
                { cn: '门', en: 'door' },
                { cn: '窗', en: 'window' },
                { cn: '墙', en: 'wall' },
                { cn: '地', en: 'ground' },
                { cn: '天', en: 'sky' },
                { cn: '路', en: 'road' }
            ]
        };
    }

    // 生成完整的提示词
    generatePrompt(theme, title, language = 'both') {
        // 清理输入
        const cleanTheme = theme.trim();
        const cleanTitle = title.trim();

        if (!cleanTheme || !cleanTitle) {
            throw new Error('主题和标题不能为空');
        }

        // 获取主题相关词汇
        const vocabulary = this.getThemeVocabulary(cleanTheme);

        // 构建提示词
        const prompt = `请生成一张儿童双语识字小报《${cleanTheme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子学习中文和英文。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${cleanTitle}》
* **风格**：双语学习小报 / 儿童教育报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与${cleanTheme}相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${cleanTheme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现${cleanTheme}的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与${cleanTheme}匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与双语识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${this.formatVocabularyList(vocabulary.characters.slice(0, 5), language)}

**2. 常见物品/工具：**
${this.formatVocabularyList(vocabulary.items.slice(0, 8), language)}

**3. 环境与装饰：**
${this.formatVocabularyList(vocabulary.environment.slice(0, 5), language)}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、双语识字标注规则

对上述清单中的物体，贴上双语识字标签：
* **格式**：
  - 中文模式：只显示中文
  - 英文模式：只显示英文
  - 双语模式：两行制（第一行英文，第二行中文）
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 双语学习小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;

        return prompt;
    }

    // 格式化词汇列表
    formatVocabularyList(words, language) {
        return words.map(word => {
            if (language === 'cn') {
                return word.cn;
            } else if (language === 'en') {
                return word.en;
            } else {
                return `${word.cn} / ${word.en}`;
            }
        }).join('\n');
    }

    // 获取主题相关词汇
    getThemeVocabulary(theme) {
        // 尝试精确匹配
        if (this.themeVocabulary[theme]) {
            return this.themeVocabulary[theme];
        }

        // 尝试模糊匹配
        const lowerTheme = theme.toLowerCase();
        for (let key in this.themeVocabulary) {
            if (key.includes(lowerTheme) || lowerTheme.includes(key)) {
                return this.themeVocabulary[key];
            }
        }

        // 如果没有匹配到，返回通用词汇并尝试生成一些相关词汇
        return this.generateRelatedVocabulary(theme);
    }

    // 根据主题生成相关词汇
    generateRelatedVocabulary(theme) {
        const vocabulary = {
            characters: [...this.commonVocabulary.characters],
            items: [...this.commonVocabulary.items],
            environment: [...this.commonVocabulary.environment]
        };

        // 根据主题添加一些基础词汇
        const themeLower = theme.toLowerCase();

        if (themeLower.includes('吃') || themeLower.includes('食') || themeLower.includes('餐')) {
            vocabulary.items.push({ cn: '碗', en: 'bowl' }, { cn: '筷子', en: 'chopsticks' }, { cn: '餐具', en: 'tableware' });
        }

        if (themeLower.includes('玩') || themeLower.includes('游')) {
            vocabulary.items.push({ cn: '玩具', en: 'toy' }, { cn: '游戏', en: 'game' }, { cn: '快乐', en: 'happy' });
        }

        if (themeLower.includes('学') || themeLower.includes('教')) {
            vocabulary.items.push({ cn: '学习', en: 'study' }, { cn: '知识', en: 'knowledge' }, { cn: '读书', en: 'reading' });
        }

        return vocabulary;
    }

    // 添加新主题的词汇库
    addThemeVocabulary(theme, vocabulary) {
        if (!vocabulary || !vocabulary.characters || !vocabulary.items || !vocabulary.environment) {
            console.error('词汇库格式不正确');
            return false;
        }

        this.themeVocabulary[theme] = {
            characters: vocabulary.characters.slice(0, 5),
            items: vocabulary.items.slice(0, 10),
            environment: vocabulary.environment.slice(0, 5)
        };

        console.log(`已添加主题 "${theme}" 的词汇库`);
        return true;
    }

    // 获取所有支持的主题
    getSupportedThemes() {
        return Object.keys(this.themeVocabulary);
    }

    // 生成词汇列表（中英文双语）
    generateVocabularyList(theme, language = 'both') {
        const vocabulary = this.getThemeVocabulary(theme);

        const allWords = [
            ...vocabulary.characters,
            ...vocabulary.items,
            ...vocabulary.environment
        ];

        return allWords;
    }

    // 获取提示词模板（用于预览）
    getPromptTemplate() {
        return `请生成一张儿童双语识字小报《{{主题/场景}}》，竖版 A4，学习小报版式，适合 5–9 岁孩子学习中文和英文。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{{标题}}》
* **风格**：双语学习小报 / 儿童教育报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 {{主题/场景}} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{{主题/场景}}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 {{主题/场景}} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {{主题/场景}} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与双语识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
{{这里请列出你联想到的3-5个核心大词，中文/英文格式}}

**2. 常见物品/工具：**
{{这里请列出你联想到的5-8个常用物品词，中文/英文格式}}

**3. 环境与装饰：**
{{这里请列出你联想到的3-5个环境词，中文/英文格式}}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、双语识字标注规则

对上述清单中的物体，贴上双语识字标签：
* **格式**：两行制（第一行英文，第二行中文）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 双语学习小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }
}

// 导出实例
const promptGenerator = new PromptGenerator();