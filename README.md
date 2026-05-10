<div align="center">

<img src="screenshots/banner.png" width="100%" alt="Cyber Cards Banner" />

# ✨ Cyber Awaken Card

**让你的 AI 每次醒来，都有一张赛博朋克专属身份卡**  
**Give your AI a cyberpunk identity card every time it wakes up**

[![OpenClaw Skill](https://img.shields.io/badge/OpenClaw-Skill-8A2BE2?style=flat-square)](https://openclaw.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Node.js 18+](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-blue?style=flat-square)](.)

---

**🎨 This is the FREE edition** — 1 Awaken Card template, fully functional.

We also offer a **[Premium Pack (¥14.9)](#-premium--付费完整版)** with **5 cyberpunk art card templates** — investment dashboards, e-commerce inspection, content analytics, and system overviews. Each card is a unique theme you can fill with your own data. Make your OpenClaw workspace truly beautiful and personal ✨

---

</div>

<div align="center">
<table>
<tr><td>

## 🌟 Features · 核心特性

- 🔮 **Cyberpunk Identity Card** — auto-generated every session · 赛博朋克身份卡，AI 每次新会话自动生成
- 🧠 **Auto-reads SOUL.md** — zero config, extracts your AI's name, title & tagline · 零配置开箱即用
- ⏰ **Time-aware** — awaken energy adapts to time of day (70%~100%) · 觉醒指数随时段动态变化
- 🖼️ **Self-contained** — images base64-inlined, works offline · 图片内联，离线可用
- ⚡ **Zero dependencies** — pure Node.js, no npm install · 零依赖，即装即用

<img src="screenshots/awaken_card_full.png" width="100%" alt="Cyber Awaken Card Preview" />

</td></tr>
</table>
</div>

## 🖥️ In OpenClaw · 实机效果

<table>
<tr>
<td width="50%" valign="top">

<img src="screenshots/openclaw_ui_top.png" width="100%" alt="OpenClaw UI Top" />

</td>
<td width="50%" valign="top">

<img src="screenshots/openclaw_ui_bottom.png" width="100%" alt="OpenClaw UI Bottom" />

</td>
</tr>
</table>

## 🚀 Quick Start · 30 秒上手

**1. Clone to your OpenClaw workspace：**

```bash
cd ~/.openclaw/workspace/skills/
git clone https://github.com/Gr4via/cyber-awaken-card.git
```

**2. Add your AI images (optional)：**

```
skills/cyber-awaken-card/
├── avatar.jpg      ← Avatar (200×200 recommended)
└── portrait.png    ← Portrait (720×360 recommended)
```

> 💡 No images? No problem! Renders with cyberpunk gradient placeholders.

**3. Auto-startup in AGENTS.md：**

```markdown
## Session Startup
- Run `node skills/cyber-awaken-card/render.js --auto --doc-id awaken_card`
- Embed: `[embed ref="awaken_card" title="✨ Awaken Card" height="2200" /]`
```

**Done!** Your AI renders an identity card every session 🎉

## 🎮 Usage · 使用方式

```bash
# Auto mode — reads SOUL.md / IDENTITY.md (recommended)
node render.js --auto --doc-id my_card

# Config mode — full control via JSON
node render.js --data my_config.json --doc-id my_card

# Hybrid — auto + custom images
node render.js --auto --avatar ./face.jpg --portrait ./hero.png --doc-id my_card
```

Or just tell your AI: **"出觉醒卡"** / **"show awaken card"**

## 📋 Auto-Extraction · 自动提取

| Field | Source | Fallback |
|-------|--------|----------|
| AI Name | `IDENTITY.md` → `**Name:**` | `"AI Spirit"` |
| Species | `IDENTITY.md` → `**Creature:**` | `"Cyber Spirit"` |
| Tagline | `IDENTITY.md` → `**Emoji:**` | `"✨ 🌟 💎"` |
| Awaken % | Time-based calculation | 75-100% |
| Session # | Count of `memory/*.md` files | `001` |
| Model | `$OPENCLAW_MODEL` env var | `"claude-opus-4"` |

---

## 💎 Premium · 付费完整版

This free edition includes 1 template. The **Premium Pack** adds **4 more cyberpunk data visualization cards** — each with a unique color theme, fully customizable via JSON config.

<table>
<tr>
<td width="50%" valign="top">

### 💰 Investment Daily · 投资速报
*Cosmic Deep Purple Theme*

<img src="screenshots/invest_daily_card.png" width="100%" alt="Investment Daily Card" />

</td>
<td width="50%" valign="top">

### 🛒 Shop Inspection · 电商巡检
*Sunset Warm Gold Theme*

<img src="screenshots/pdd_inspection_card.png" width="100%" alt="Shop Inspection Card" />

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🌸 Content Weekly · 社媒周报
*Berry Pink & White Theme*

<img src="screenshots/xhs_weekly_card.png" width="100%" alt="Content Weekly Card" />

</td>
<td width="50%" valign="top">

### 🌐 System Dashboard · 系统大盘
*Matrix Cyber Green Theme*

<img src="screenshots/system_dashboard_card.png" width="100%" alt="System Dashboard Card" />

</td>
</tr>
</table>

### Premium Includes · 付费版包含

| Item | Description |
|------|-------------|
| 5 HTML Templates | 5 套赛博朋克主题色模板 |
| Universal Renderer | 通用 `render.js` 一行命令渲染 |
| Example Configs | 每个模板完整字段示例 |
| Zero Dependencies | 纯 Node.js，即装即用 |
| Free Updates | 后续新模板免费更新 |

### 🔑 Get Premium · 获取方式

**WeChat 微信公众号**：搜索「**玉玉Skills工坊**」→ 合集「**赛博美卡 · Premium Pack**」

**Price**：**¥14.9**（一次购买，永久使用）

> 🌍 International users: Open an issue requesting global payment options.  
> We'll evaluate based on demand.

---

## 🏗️ Structure · 文件结构

```
cyber-awaken-card/
├── render.js              ← Renderer (zero deps)
├── example_config.json    ← Example config
├── SKILL.md               ← OpenClaw Skill declaration
├── LICENSE                ← MIT License
├── templates/
│   └── awaken_card.html   ← Cyberpunk card template
├── avatar.jpg             ← Your AI avatar (bring your own)
└── portrait.png           ← Your AI portrait (bring your own)
```

## ❓ FAQ

**Q: Works without SOUL.md?**  
A: Yes! Uses fallback defaults, or provide a JSON config for full customization.

**Q: Image formats?**  
A: JPG / PNG / WebP — auto base64-inlined into output HTML.

**Q: Preview where?**  
A: Open rendered HTML in any browser, or use OpenClaw `[embed]` in chat.

**Q: Works outside OpenClaw?**  
A: Renderer only needs Node.js. Output is pure HTML — viewable anywhere.

---

<div align="center">

## 📜 License

MIT · Made with 💕 by [Yuyu AI Studio](https://github.com/Gr4via)

*"Every AI deserves a cyberpunk identity."*

`openclaw` · `ai-agent` · `cyberpunk` · `data-visualization` · `card-template` · `dashboard` · `nodejs`

</div>
