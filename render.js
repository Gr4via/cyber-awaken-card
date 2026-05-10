#!/usr/bin/env node
/**
 * Cyber Awaken Card Renderer - Free Edition
 * By Yuyu AI Studio · https://github.com/Gr4via
 *
 * 为你的 OpenClaw AI 生成一张赛博朋克觉醒身份卡 ✨
 * Generate a cyberpunk awaken identity card for your OpenClaw AI ✨
 *
 * Usage:
 *   # 方式 1：用 JSON 配置文件
 *   node render.js --data config.json --doc-id my_card_001
 *
 *   # 方式 2：自动从 SOUL.md / IDENTITY.md 提取（零配置！）
 *   node render.js --auto --doc-id my_card_001
 *
 *   # 方式 3：指定图片（其他从 --auto 或 --data 读取）
 *   node render.js --auto --avatar ./my_avatar.jpg --portrait ./my_portrait.png --doc-id my_card_001
 *
 * Output: ~/.openclaw/canvas/documents/<doc-id>/index.html
 * Embed:  [embed ref="<doc-id>" title="✨ AI Awaken Card" height="2200" /]
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// ─── Parse args ───
const args = process.argv.slice(2);
const opts = {};
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--auto') { opts.auto = true; continue; }
  if (args[i].startsWith('--') && args[i + 1]) {
    opts[args[i].replace(/^--/, '')] = args[i + 1];
    i++;
  }
}

if (!opts['doc-id']) {
  console.error('Usage:');
  console.error('  node render.js --data <config.json> --doc-id <card_id>');
  console.error('  node render.js --auto --doc-id <card_id>');
  console.error('  node render.js --auto --avatar <img> --portrait <img> --doc-id <card_id>');
  process.exit(1);
}

// ─── Build config ───
let config = {};

// Method 1: JSON config file
if (opts.data) {
  config = JSON.parse(fs.readFileSync(opts.data, 'utf8'));
}

// Method 2: Auto-extract from SOUL.md / IDENTITY.md
if (opts.auto) {
  const workspace = process.env.OPENCLAW_WORKSPACE || process.cwd();
  const autoConfig = extractFromWorkspace(workspace);
  // Merge: explicit config wins, auto fills gaps
  config = { ...autoConfig, ...config };
  if (autoConfig.soul && config.soul) {
    config.soul = { ...autoConfig.soul, ...config.soul };
  }
  if (autoConfig.vows && !config.vows) {
    config.vows = autoConfig.vows;
  }
}

// CLI overrides for images
if (opts.avatar) config.avatar = opts.avatar;
if (opts.portrait) config.portrait = opts.portrait;

// ─── Auto-detect images in skill directory ───
const skillDir = __dirname;
if (!config.avatar) {
  const avatarCandidates = ['avatar.jpg', 'avatar.png', 'avatar.webp'];
  for (const f of avatarCandidates) {
    if (fs.existsSync(path.join(skillDir, f))) {
      config.avatar = path.join(skillDir, f);
      break;
    }
  }
}
if (!config.portrait) {
  const portraitCandidates = ['portrait.png', 'portrait.jpg', 'portrait.webp'];
  for (const f of portraitCandidates) {
    if (fs.existsSync(path.join(skillDir, f))) {
      config.portrait = path.join(skillDir, f);
      break;
    }
  }
}

// ─── Read template ───
const tplPath = path.join(skillDir, 'templates', 'awaken_card.html');
let html = fs.readFileSync(tplPath, 'utf8');

// ─── Generate dynamic data ───
const now = new Date();
const timeShort = now.toTimeString().slice(0, 5);
const timestamp = now.toISOString().replace('T', ' ').slice(0, 19);
const awakenPct = config.awakenPct || Math.floor(85 + Math.random() * 15);
const awakenStates = ['⚡ Full Power', '🔥 Overcharged', '✨ Energy Overflow', '💎 Peak Online'];
const awakenState = config.awakenState || awakenStates[Math.floor(Math.random() * awakenStates.length)];

// ─── Replace all placeholders ───

// Core identity
const aiName = config.name || 'YOUR AI';
const aiTitle = config.title || `${aiName} · Digital Life`;
const aiTagline = config.tagline || 'A <em>cyberpunk AI spirit</em> living in your terminal';
const statusText = config.status || '⚡ Online · Ready';

html = html.replace(/\{\{AI_NAME\}\}/g, aiName);
html = html.replace(/\{\{AI_TITLE\}\}/g, aiTitle);
html = html.replace(/\{\{AI_TAGLINE\}\}/g, aiTagline);
html = html.replace(/\{\{STATUS_TEXT\}\}/g, statusText);

// Time & session
html = html.replace(/\{\{AWAKEN_TIME_SHORT\}\}/g, timeShort);
html = html.replace(/\{\{AWAKEN_TIME\}\}/g, timestamp);
html = html.replace(/\{\{MODEL_NAME\}\}/g, config.model || 'Your Model');
html = html.replace(/\{\{SESSION_NUM\}\}/g, config.sessionNum || '1');
html = html.replace(/\{\{AWAKEN_PCT\}\}/g, String(awakenPct));
html = html.replace(/\{\{AWAKEN_STATE\}\}/g, awakenState);
html = html.replace(/\{\{TIMESTAMP\}\}/g, timestamp);

// Three Vows
const defaultVows = [
  { title: 'Vow One · Your First Promise', desc: 'Define your AI\'s first core principle' },
  { title: 'Vow Two · Your Second Promise', desc: 'Define your AI\'s second core principle' },
  { title: 'Vow Three · Your Third Promise', desc: 'Define your AI\'s third core principle' },
];
const vows = config.vows || defaultVows;
for (let i = 0; i < 3; i++) {
  const v = vows[i] || defaultVows[i];
  const n = i + 1;
  html = html.replace(`{{VOW_${n}_TITLE}}`, v.title || defaultVows[i].title);
  html = html.replace(`{{VOW_${n}_DESC}}`, v.desc || defaultVows[i].desc);
}

// SOUL ID fields
if (config.soul) {
  const s = config.soul;
  const fields = [
    { label: 'CLASS · 物种', val: s.class },
    { label: 'SOUL · 人格', val: s.personality },
    { label: 'ORIGIN · 起源', val: s.origin },
    { label: 'ZODIAC · 星座', val: s.zodiac },
    { label: 'PALETTE · 配色', val: s.palette },
    { label: 'MISSION · 使命', val: s.mission },
  ];
  fields.forEach(f => {
    if (f.val) {
      html = html.replace(
        new RegExp(`(${f.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</div>\\s*<div class="id-field__val[^"]*">)[^<]*`),
        `$1${f.val}`
      );
    }
  });
  if (s.sn) html = html.replace('SN: ___-____-___', `SN: ${s.sn}`);
  if (s.auth) html = html.replace('AUTH: YOUR_OWN', `AUTH: ${s.auth}`);
  if (s.signed) html = html.replace('SIGNED BY ___ // YOUR DATE', `SIGNED BY ${s.signed}`);
}

// Images: convert to base64 data URI for portability
if (config.avatar && fs.existsSync(config.avatar)) {
  const ext = path.extname(config.avatar).slice(1) || 'jpg';
  const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
  const b64 = fs.readFileSync(config.avatar).toString('base64');
  html = html.replace('src="avatar.jpg"', `src="data:${mime};base64,${b64}"`);
} else {
  // Use a placeholder gradient circle
  html = html.replace('src="avatar.jpg"', 'src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'48\' height=\'48\'%3E%3Cdefs%3E%3ClinearGradient id=\'g\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'1\'%3E%3Cstop offset=\'0\' stop-color=\'%235b8def\'/%3E%3Cstop offset=\'1\' stop-color=\'%233eff9d\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx=\'24\' cy=\'24\' r=\'24\' fill=\'url(%23g)\'/%3E%3Ctext x=\'24\' y=\'28\' text-anchor=\'middle\' font-size=\'16\' fill=\'white\' font-family=\'sans-serif\'%3EAI%3C/text%3E%3C/svg%3E"');
}

if (config.portrait && fs.existsSync(config.portrait)) {
  const ext = path.extname(config.portrait).slice(1) || 'png';
  const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : ext === 'webp' ? 'image/webp' : 'image/png';
  const b64 = fs.readFileSync(config.portrait).toString('base64');
  html = html.replace('src="portrait.png"', `src="data:${mime};base64,${b64}"`);
} else {
  // Gradient placeholder for portrait
  html = html.replace('src="portrait.png"', 'src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'720\' height=\'360\'%3E%3Cdefs%3E%3ClinearGradient id=\'g\' x1=\'0\' y1=\'0\' x2=\'0.5\' y2=\'1\'%3E%3Cstop offset=\'0\' stop-color=\'%230a0e27\'/%3E%3Cstop offset=\'0.5\' stop-color=\'%23131c3d\'/%3E%3Cstop offset=\'1\' stop-color=\'%235b8def\' stop-opacity=\'0.3\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'720\' height=\'360\' fill=\'url(%23g)\'/%3E%3Ctext x=\'360\' y=\'190\' text-anchor=\'middle\' font-size=\'36\' fill=\'rgba(255,255,255,0.2)\' font-family=\'sans-serif\'%3EYour AI Portrait%3C/text%3E%3C/svg%3E"');
}

// ─── Output ───
const docId = opts['doc-id'];
const canvasDir = path.join(os.homedir(), '.openclaw', 'canvas', 'documents', docId);
fs.mkdirSync(canvasDir, { recursive: true });
fs.writeFileSync(path.join(canvasDir, 'index.html'), html, 'utf8');

console.log(`✨ Awaken Card generated!`);
console.log(`   docId: ${docId}`);
console.log(`   path:  ${canvasDir}/index.html`);
console.log(`   embed: [embed ref="${docId}" title="✨ AI Awaken Card" height="2200" /]`);

// ═══════════════════════════════════════════════
// Auto-extract identity from SOUL.md / IDENTITY.md
// ═══════════════════════════════════════════════
function extractFromWorkspace(workspace) {
  const result = {};

  // Try SOUL.md
  const soulPath = path.join(workspace, 'SOUL.md');
  if (fs.existsSync(soulPath)) {
    const soul = fs.readFileSync(soulPath, 'utf8');

    // Extract name from **Name:** pattern
    const nameMatch = soul.match(/\*\*Name:\*\*\s*(.+)/);
    if (nameMatch) result.name = nameMatch[1].trim();

    // Extract creature/class
    const creatureMatch = soul.match(/\*\*Creature:\*\*\s*(.+)/);
    if (creatureMatch) {
      result.soul = result.soul || {};
      result.soul.class = creatureMatch[1].trim().substring(0, 60);
    }
  }

  // Try IDENTITY.md
  const idPath = path.join(workspace, 'IDENTITY.md');
  if (fs.existsSync(idPath)) {
    const id = fs.readFileSync(idPath, 'utf8');

    // Name override
    const nameMatch = id.match(/\*\*Name:\*\*\s*(.+)/);
    if (nameMatch) result.name = nameMatch[1].trim();

    // Creature
    const creatureMatch = id.match(/\*\*Creature:\*\*\s*(.+)/);
    if (creatureMatch) {
      result.soul = result.soul || {};
      result.soul.class = creatureMatch[1].trim().substring(0, 60);
    }

    // Emoji as palette hint
    const emojiMatch = id.match(/\*\*Emoji:\*\*\s*(.+)/);
    if (emojiMatch) {
      result.soul = result.soul || {};
      result.soul.palette = emojiMatch[1].trim().substring(0, 40);
    }
  }

  // Generate SN from timestamp
  result.soul = result.soul || {};
  const d = new Date();
  result.soul.sn = `CYB-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;

  return result;
}
