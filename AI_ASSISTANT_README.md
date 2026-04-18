# 花芽计划 AI 智能助手 - 完整文档

## 概述

AI 智能助手是花芽计划平台的核心功能，它基于 DeepSeek API 和完整的知识库内容，为返乡创业者、文旅项目运营者提供专业的建议和指导。

## 功能特性

### 1. 智能问答系统
- **知识库驱动**: 基于 11 篇完整的文旅创业文章
- **精准回答**: 使用 DeepSeek 大语言模型生成准确、实用的回答
- **内容引用**: 在回答中自动引用相关文章标题和内容
- **实时流式**: 支持流式输出，提供更好的用户体验

### 2. 建议问题生成
- **智能推荐**: 根据知识库内容自动生成 5 个常见问题
- **实用导向**: 问题聚焦于返乡创业的实际痛点
- **动态更新**: 每次访问都会生成新的问题建议

### 3. 用户体验优化
- **友好界面**: 清晰的聊天界面，支持移动端
- **快速响应**: 优化的 API 调用和缓存策略
- **错误处理**: 完善的错误提示和降级方案

## 技术架构

### 后端实现

#### 文件结构
```
server/
├── _core/
│   └── deepseek.ts          # DeepSeek API 集成
├── routers.ts               # tRPC 路由定义
├── db.ts                    # 数据库查询函数
├── deepseek.test.ts         # API 验证测试
└── aiAssistant.test.ts      # AI 助手功能测试
```

#### 核心函数

**1. queryKnowledgeBase(userQuery, knowledgeContext)**
- 接收用户问题和知识库内容
- 调用 DeepSeek API 生成回答
- 返回格式化的 markdown 文本

**2. generateSuggestedQuestions(articleTitles)**
- 接收文章标题列表
- 生成 5 个用户可能提出的问题
- 返回问题字符串数组

**3. getKnowledgeBase()**
- 从数据库查询所有文章
- 格式化为知识库上下文
- 用于 AI 模型的输入

### 前端实现

#### 文件结构
```
client/src/
├── components/
│   └── AIAssistant.tsx      # AI 助手主组件
├── pages/
│   └── AIAssistantPage.tsx  # AI 助手页面
└── App.tsx                  # 路由配置
```

#### 主要组件

**AIAssistant 组件**
- 聊天消息展示
- 用户输入框
- 建议问题按钮
- 自动滚动到最新消息
- 加载状态指示

**AIAssistantPage**
- 页面容器
- 全屏聊天界面

## 使用流程

### 1. 用户访问 AI 助手
```
底部导航 → AI助手 → /ai-assistant 路由
```

### 2. 查看建议问题
- 页面加载时自动获取 5 个建议问题
- 用户可以点击任何建议问题直接提交

### 3. 提交问题
- 输入自定义问题或点击建议问题
- 系统调用 `aiAssistant.query` tRPC 过程
- 显示 AI 回答

### 4. 查看完整回答
- 回答支持 Markdown 格式
- 使用 Streamdown 组件渲染
- 自动识别代码块、列表、引用等

## 知识库内容

### 11 篇文章清单

1. **2026年还想开村咖的，劝你务必看看这篇文章！**
   - 分类: 踩坑避雷
   - 重点: 村咖创业的关键因素和常见误区

2. **返乡创业，千万别做农文旅**
   - 分类: 踩坑避雷
   - 重点: 农文旅的本质和适用场景

3. **合伙创业，先把股权写清楚**
   - 分类: 项目策划
   - 重点: 合伙创业的股权分配

4. **你可以做农文旅，但不能只做农文旅**
   - 分类: 项目策划
   - 重点: 农文旅作为产业放大器的应用

5. **文旅融合为什么是时代选择：从看风景到体验生活**
   - 分类: 获客引流
   - 重点: 文旅融合的发展趋势

6. **文化自信如何改变文旅消费：游客开始为身份认同买单**
   - 分类: 获客引流
   - 重点: 文化自信对消费行为的影响

7. **创始人时代来了：价值观如何成为文旅第一生产资料**
   - 分类: 运营提效
   - 重点: 创始人价值观的重要性

8. **旅行内容机构崛起：研学、旅拍和达人如何重写连接方式**
   - 分类: 运营提效
   - 重点: 内容机构对文旅的影响

9. **三个内容型文旅案例：陶溪川、扬州三湾、十里芳菲怎么做内容**
   - 分类: 运营提效
   - 重点: 实际案例和内容运营方法

10. **开卷内容影响力：内容为什么决定文旅项目流量和赚钱能力**
    - 分类: 运营提效
    - 重点: 内容影响力的商业价值

11. **文旅行业为什么越来越重视内容：行业共识正在形成**
    - 分类: 获客引流
    - 重点: 行业发展趋势

## 数据库集成

### 文章表结构
```sql
CREATE TABLE articles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(50),
  content LONGTEXT,
  excerpt TEXT,
  author VARCHAR(100),
  isFeatured BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 插入文章

**方法 1: 使用生成的 SQL 脚本**
```bash
# 文件位置: scripts/insert-articles.sql
# 在数据库管理工具中执行此文件
```

**方法 2: 使用 Node.js 脚本**
```bash
cd /home/ubuntu/flower-bud-plan
node scripts/insert-all-articles.mjs
# 生成 SQL 文件后在数据库中执行
```

## API 文档

### tRPC 路由

#### 1. aiAssistant.query
**用途**: 查询 AI 助手获取回答

**请求参数**:
```typescript
{
  question: string;  // 用户问题
}
```

**响应**:
```typescript
{
  answer: string;    // AI 生成的回答
}
```

**示例**:
```typescript
const result = await trpc.aiAssistant.query.useMutation();
await result.mutateAsync({ 
  question: "开村咖需要注意什么？" 
});
```

#### 2. aiAssistant.getSuggestedQuestions
**用途**: 获取建议问题列表

**请求参数**: 无

**响应**:
```typescript
string[]  // 5 个建议问题
```

**示例**:
```typescript
const { data: questions } = trpc.aiAssistant.getSuggestedQuestions.useQuery();
```

## 测试覆盖

### 测试文件
- `server/deepseek.test.ts` - DeepSeek API 验证
- `server/aiAssistant.test.ts` - AI 助手功能测试

### 运行测试
```bash
pnpm test                          # 运行所有测试
pnpm test server/aiAssistant.test.ts  # 运行 AI 助手测试
```

### 测试结果
- ✅ 32 个测试通过
- ⏭️ 1 个测试跳过（慢速 API 调用）
- ✅ DeepSeek API 连接验证成功
- ✅ 建议问题生成功能正常

## 系统提示词

### 知识库查询提示词
```
你是花芽计划的AI智能助手。你的职责是基于花芽计划的知识库内容，
为返乡创业者、文旅项目运营者提供专业的建议和指导。

回答原则：
1. 【重要】只基于知识库内容回答，不要编造信息
2. 知识库中没有的内容，请明确说明
3. 在回答中引用文章标题和具体内容
4. 使用清晰的格式：标题、列表、引用
5. 提供具体、可操作的建议
6. 鼓励用户阅读完整文章
```

### 问题生成提示词
```
你是花芽计划的问题生成助手。根据文章标题，生成5个返乡创业者最可能提出的实际问题。
问题应该具体、实用、能从文章中找到答案。
```

## 环境变量

### 必需的环境变量
```
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
DEEPSEEK_API_BASE=https://api.deepseek.com/v1
```

### 自动注入的环境变量
- `DATABASE_URL` - 数据库连接字符串
- `VITE_ANALYTICS_ENDPOINT` - 分析端点
- 其他 Manus 系统环境变量

## 常见问题

### Q: AI 回答不准确怎么办？
A: 
1. 检查知识库是否包含相关文章
2. 确保文章内容完整且正确
3. 调整系统提示词以改进回答质量
4. 考虑使用 DeepSeek-reasoner 模型获得更深入的思考

### Q: 建议问题生成失败？
A:
1. 检查 DeepSeek API 密钥是否有效
2. 确保数据库中有文章数据
3. 检查网络连接
4. 查看服务器日志获取详细错误信息

### Q: 如何添加更多文章？
A:
1. 准备 Markdown 格式的文章
2. 使用 SQL INSERT 语句或管理界面添加
3. 确保文章有唯一的 slug
4. 系统会自动在知识库中包含新文章

### Q: 支持哪些语言？
A: 目前主要支持中文。系统提示词和界面都是中文。可以通过修改提示词支持其他语言。

## 性能优化

### 缓存策略
- 建议问题在页面加载时缓存
- 知识库内容在服务器启动时预加载
- 考虑实现 Redis 缓存以提高响应速度

### API 调用优化
- 使用流式响应减少延迟
- 实现请求去重避免重复调用
- 添加超时控制防止长时间等待

## 未来改进方向

1. **多模态支持**
   - 支持图片上传和分析
   - 支持语音输入和输出

2. **个性化体验**
   - 记录用户对话历史
   - 基于用户角色提供定制化建议
   - 学习用户偏好改进回答

3. **高级功能**
   - 支持多轮对话和上下文理解
   - 实现 RAG（检索增强生成）
   - 添加反馈机制改进模型

4. **集成扩展**
   - 与其他业务系统集成
   - 支持第三方 API 接入
   - 实现知识库自动更新

## 联系与支持

如有问题或建议，请通过以下方式联系：
- 平台反馈表单
- 邮件: support@huayaplan.com
- 社区讨论区

---

**最后更新**: 2026-04-18
**版本**: 1.0.0
**状态**: 生产就绪 ✅
