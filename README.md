# 诗歌鉴赏前端应用

一个基于Vue 3的诗歌鉴赏Web应用，提供优美的界面来浏览和欣赏中华古典诗词。

## 功能特性

- 📚 诗歌列表展示
- 🔍 搜索和筛选功能
- 📖 诗歌详情页面
- 🎨 响应式设计
- 🌙 优雅的渐变背景
- 🏷️ 标签分类系统

## 技术栈

- Vue 3
- Vue Router 4
- Vite
- CSS3 (渐变、模糊效果)
- Supabase (后端服务)

## 项目结构

```
src/
├── data/
│   └── poetryData.js          # 诗歌数据
├── views/
│   ├── Home.vue              # 首页组件
│   └── PoetryDetail.vue      # 诗歌详情页
├── router/
│   └── index.js              # 路由配置
├── App.vue                   # 根组件
└── main.js                   # 入口文件
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

## 诗歌数据

当前包含6首经典唐诗：
- 静夜思 (李白)
- 春晓 (孟浩然)
- 登鹳雀楼 (王之涣)
- 相思 (王维)
- 江雪 (柳宗元)
- 望庐山瀑布 (李白)

## 环境配置

### Supabase 配置

项目使用 Supabase 作为后端服务。请按照以下步骤配置：

1. 复制环境变量模板：
```bash
cp .env.example .env.local
```

2. 编辑 `.env.local` 文件，填入您的 Supabase 配置：
```
VITE_SUPABASE_URL=https://dpmpxpsbwssmoshpruup.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_public_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

**重要安全提示：**
- 不要将包含真实密钥的 `.env.local` 文件提交到版本控制
- 生产环境请使用安全的密钥管理方式

## 使用说明

1. **首页浏览**：在首页可以看到所有诗歌的卡片式展示
2. **搜索功能**：通过标题、作者或内容关键词搜索诗歌
3. **筛选功能**：按朝代或标签筛选诗歌
4. **详情查看**：点击诗歌卡片查看完整的诗歌内容和赏析
5. **导航浏览**：在详情页可以使用上一首/下一首按钮浏览

## 自定义

要添加更多诗歌，请编辑 `src/data/poetryData.js` 文件，按照现有格式添加新的诗歌对象。

## 浏览器支持

支持所有现代浏览器，包括：
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+