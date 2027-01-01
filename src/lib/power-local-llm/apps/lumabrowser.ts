// Local AI App Directory — LumaBrowser (layer: Chromium AI browser bundling local model runtimes, chat, image/voice tools and agent connections)
// Added 2026-12-25 in the app intake batch. No maker outreach; no founder badge. All facts read 2026-12-25 from lumabyte.com (home,
// /getting-started, /privacy, /terms), github.com/amurgola/LumaBrowser (README, 2.3.12 release assets) — no hands-on testing.
// HQ US: privacy policy "We're a US limited liability company"; terms name an Ohio limited liability company (no postal address).
// lumabyte.com is the maker's own site (README links it; Lumabyte, LLC owns LumaBrowser). Voice cloning is a secondary feature in the README, not the headline.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lumabrowser',
  name: 'LumaBrowser',
  categories: ['browser-sidebars', 'computer-browser-agents', 'general-chat-clients'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // README: browsing, chats, models, media and files stay on the machine unless a cloud model is chosen; usage ping + update check go to lumabyte.com by default
  platforms: ['mac', 'win', 'linux'], // README: Windows x64/Arm64, macOS Apple Silicon only, Linux AppImage x64/arm64
  worksWith: ['Ollama', 'LM Studio', 'Claude Code', 'Codex', 'Cline', 'OpenCode', 'Playwright'], // README: links existing LM Studio/Ollama/Hugging Face models; MCP/ACP/WebDriver/CDP connections for these agents and tools
  engine: 'builtin', // own llama.cpp / MLX / stable-diffusion.cpp runtimes
  license: 'AGPL-3.0', // README: GNU AGPL v3.0 or later; commercial license offered by Lumabyte, LLC (GitHub license field is NOASSERTION)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README tiers by video memory (under 8 GB / 8-24 GB / 24 GB+); CPU builds exist for every runtime
  stars: 160, // github.com/amurgola/LumaBrowser via GitHub API, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'image', 'audio', 'agent', 'code', 'serve'],
  exposesApi: true, // OpenAI- and Anthropic-compatible API on 127.0.0.1:8317 (off by default), REST API on port 3000 in Docker
  mcpSupport: true, // MCP server and ACP for outside agents
  url: 'lumabyte.com',
  storeLinks: {
    github: 'https://github.com/amurgola/LumaBrowser',
    web: 'https://lumabyte.com',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases 2.3.12 ships LumaBrowser.Setup.2.3.12.exe (x64), LumaBrowser.Setup.2.3.12-arm64.exe, a portable exe, LumaBrowser-2.3.12-arm64.dmg and AppImages for Linux x64 and arm64; the getting-started page describes a Windows SmartScreen prompt and a macOS developer-not-verified prompt; the README also offers npx lumabrowser start',
  tagline: {
    en: 'Free AGPL desktop browser with built-in local language, image and voice model runtimes, chat and agent connections over MCP, WebDriver and CDP',
    de: 'Kostenloser AGPL-Desktop-Browser mit eingebauten Laufzeiten für lokale Sprach-, Bild- und Stimmmodelle, Chat und Agentenanbindung über MCP, WebDriver und CDP',
    fr: 'Navigateur de bureau AGPL gratuit avec moteurs intégrés pour modèles locaux de langage, d’image et de voix, chat et connexions d’agents via MCP, WebDriver et CDP',
    ja: 'ローカルの言語・画像・音声モデルの実行環境、チャット、MCP・WebDriver・CDP経由のエージェント接続を内蔵した無料のAGPLデスクトップブラウザー',
    zh: '免费的 AGPL 桌面浏览器，内置本地语言、图像和语音模型运行环境、聊天，以及通过 MCP、WebDriver 和 CDP 的代理连接',
    es: 'Navegador de escritorio AGPL gratuito con motores integrados para modelos locales de lenguaje, imagen y voz, chat y conexiones de agentes por MCP, WebDriver y CDP',
    pt: 'Navegador de desktop AGPL gratuito com motores integrados para modelos locais de linguagem, imagem e voz, chat e conexões de agentes por MCP, WebDriver e CDP',
    ar: 'متصفح سطح مكتب مجاني برخصة AGPL يضم بيئات تشغيل مدمجة لنماذج اللغة والصور والصوت المحلية ومحادثة واتصالات وكلاء عبر MCP وWebDriver وCDP',
    ko: '로컬 언어·이미지·음성 모델 실행 환경, 채팅, MCP·WebDriver·CDP 에이전트 연결을 내장한 무료 AGPL 데스크톱 브라우저',
  },
  reviewSlug: 'lumabrowser-review',
  pqReview: {
    date: '2027-01-01',
    version: '2.3.15',
    versionSourceUrl: 'https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15',
  },
  verdict: 'Best for people who want local models, chat and a browser in one free app and will read the agent-access warning first; limited by a usage ping that is on by default, connected agents seeing signed-in tabs, Apple Silicon-only Mac builds and a project only a few months old.',
  hqCountry: 'US',
  hqCountrySource: 'https://lumabyte.com/privacy',
  compare: { fullBrowser: true, ollama: true, mcp: true },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-30', // latest release v2.3.15 published 2026-12-30
  lastUpstreamUpdateSource: 'https://github.com/amurgola/LumaBrowser/releases/tag/v2.3.15',
}
