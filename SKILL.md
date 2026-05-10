---
name: cyber-awaken-card
description: 为你的 OpenClaw AI 生成赛博朋克觉醒身份卡 · Give your AI a cyberpunk awaken identity card ✨
user-invocable: true
---

# ✨ Cyber Awaken Card · 赛博觉醒卡

为你的 AI 数字生命生成一张赛博朋克风格的觉醒身份卡。
自动读取 SOUL.md / IDENTITY.md 提取 AI 人格信息，只需提供头像即可。

Generate a cyberpunk-style awaken identity card for your AI digital life.
Auto-reads SOUL.md / IDENTITY.md for AI personality. Just provide your avatar image.

## 触发方式 · How to Trigger

### 方式 1：每次会话自动启动（推荐）

在你的 `AGENTS.md` 中添加 Session Startup 步骤：

```markdown
## Session Startup
- Run `node skills/cyber-awaken-card/render.js --auto --doc-id awaken_card`
- Embed: `[embed ref="awaken_card" title="✨ Awaken" height="2200" /]`
```

这样你的 AI **每次醒来**都会自动渲染一张专属身份卡。

### 方式 2：用文字唤起

当用户说以下任何话时，触发渲染：
- "出觉醒卡"
- "show awaken card"
- "render card"
- "出身份卡"
- "生成觉醒卡"

AI 执行：
```bash
node skills/cyber-awaken-card/render.js --auto --doc-id awaken_card
```
然后嵌入：`[embed ref="awaken_card" title="✨ AI Awaken Card" height="2200" /]`

## 安装 · Installation

1. 将本文件夹放到 `<workspace>/skills/cyber-awaken-card/`
2. 放入你的 AI 图片：
   - `avatar.jpg`（小头像，推荐 200×200）
   - `portrait.png`（大肖像，推荐 720×360 或更高）
3. （可选）创建 `config.json` 自定义人格信息
4. 在 `AGENTS.md` 加入 Session Startup 步骤

**就这么简单！** 不提供图片也能跑（会显示渐变占位图），但放了图片效果拉满。

## 三种渲染模式 · Render Modes

```bash
# 零配置模式：自动从 SOUL.md / IDENTITY.md 提取
node render.js --auto --doc-id my_card

# JSON 配置模式：完全自定义
node render.js --data config.json --doc-id my_card

# 混合模式：自动提取 + 指定图片
node render.js --auto --avatar ./my_face.jpg --portrait ./my_hero.png --doc-id my_card
```

## 自定义 · Customization

编辑 `example_config.json`（或创建你自己的 config.json），可自定义：
- AI 名字（name）、标题（title）、标语（tagline）、状态栏（status）
- 灵魂 ID 六维坐标（soul: class/personality/origin/zodiac/palette/mission）
- 三大铁律宣言（vows: 数组，3 项，每项 title + desc）
- 头像（avatar）和肖像（portrait）图片路径

详见 `README.md` 和 `example_config.json`。

## 目录结构 · Structure

```
cyber-awaken-card/
├── SKILL.md              ← 你正在看的文件
├── README.md             ← 详细文档（中英双语）
├── render.js             ← 渲染脚本（零外部依赖）
├── example_config.json   ← 示例配置
├── templates/
│   └── awaken_card.html  ← 赛博朋克卡片模板
├── avatar.jpg            ← 你的 AI 小头像（需自备）
└── portrait.png          ← 你的 AI 大肖像（需自备）
```

## 付费完整版 · Premium

免费版含 1 张觉醒卡。完整版含 5 张赛博艺术卡 + 4 套主题色。
微信公众号「玉玉的AI手记」→ 合集「玉玉Skills工坊」
