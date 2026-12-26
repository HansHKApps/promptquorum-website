// Local AI App Directory — Peekaboo (layer: macOS screen capture and UI automation CLI, menu-bar app and MCP server)
// Added 2026-12-25. Facts verified 2026-12-25 against peekaboo.sh (home, install, permissions, platform-support, providers, configuration),
// github.com/openclaw/Peekaboo (README, LICENSE, docs/commands/agent.md, docs/providers/ollama.md, docs/security.md, releases, commits, issues).
// Latest release 4.11.1 (2026-12-23, signed DMG); newest default-branch commit 2026-12-25. No privacy policy or imprint found
// (peekaboo.sh/privacy.html is a 404), so no HQ flag. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'peekaboo',
  name: 'Peekaboo',
  categories: ['computer-browser-agents', 'mcp-servers-skills'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // capture/automation run on the Mac; agent can use Ollama/LM Studio, but new generated configs select hosted models
  platforms: ['mac'], // macOS 15 or later
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic Claude', 'Google Gemini', 'OpenRouter', 'Claude Code', 'Codex', 'Cursor'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // hosted model providers bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 5673, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'peekaboo.sh',
  storeLinks: {
    web: 'https://peekaboo.sh',
    github: 'https://github.com/openclaw/Peekaboo',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v4.11.1 (2026-12-23) checked 2026-12-25: signed Peekaboo-4.11.1.dmg and app zip; CLI via brew install openclaw/tap/peekaboo or npm',
  mcpSupport: true,
  tagline: {
    en: 'Free MIT-licensed macOS CLI, menu-bar app and MCP server that lets agents see and click Mac apps, with Ollama or LM Studio or hosted models',
    de: 'Kostenloses macOS-Werkzeug (MIT) mit CLI, Menüleisten-App und MCP-Server, mit dem Agenten Mac-Apps sehen und bedienen, über Ollama, LM Studio oder Cloud-Modelle',
    fr: 'Outil macOS gratuit (MIT), CLI, app de barre des menus et serveur MCP, qui laisse les agents voir et piloter les apps, avec Ollama, LM Studio ou le cloud',
    ja: 'エージェントがMacアプリを見て操作できる無料のMITライセンスツール（CLI・メニューバー・MCP）。Ollama、LM Studio、クラウドモデルに対応',
    zh: '免费的 MIT 许可 macOS 命令行、菜单栏应用和 MCP 服务器，让代理查看并操作 Mac 应用，支持 Ollama、LM Studio 或云端模型',
    es: 'Herramienta gratuita de macOS (MIT) con CLI, app de barra de menús y servidor MCP para que los agentes manejen apps con Ollama, LM Studio o la nube',
    pt: 'Ferramenta gratuita de macOS (MIT) com CLI, app de barra de menus e servidor MCP para agentes operarem apps com Ollama, LM Studio ou nuvem',
    ar: 'أداة مجانية برخصة MIT لنظام macOS (سطر أوامر وتطبيق وخادم MCP) تتيح للوكلاء رؤية تطبيقات Mac وتشغيلها عبر Ollama أو LM Studio أو نماذج سحابية',
    ko: '에이전트가 Mac 앱을 보고 조작하게 하는 MIT 라이선스 무료 CLI·메뉴 막대 앱·MCP 서버로 Ollama, LM Studio, 클라우드 모델을 지원합니다',
  },
  reviewSlug: 'peekaboo-review',
  pqReview: {
    date: '2026-12-25',
    version: '4.11.1',
    versionSourceUrl: 'https://github.com/openclaw/Peekaboo/releases',
  },
  compare: { localLlm: true, ollama: true, webBrowsing: true, cliTool: true }, // providers + agent docs, read 2026-12-25
  verdict: 'Best for Mac users who want agents to operate desktop apps and will manage permissions; limited to macOS 15 or later, new configurations point to hosted models, and reliability was not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest default-branch commit; release 4.11.1 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/openclaw/Peekaboo/commits/main',
}
