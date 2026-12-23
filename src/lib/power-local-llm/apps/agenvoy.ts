// Local AI App Directory — Agenvoy (layer: open-source local AI agent in a single Go binary with TUI, web dashboard, Telegram and Discord bots, OpenAI-compatible REST API, MCP server and client, scheduler, 3-tier memory, OS-native sandbox; local models via Ollama or LM Studio, or cloud providers).
// Added 2026-12-23 on an owner request (agenvoy.com). Canonical repo github.com/pardnchiu/Agenvoy (agenvoy/Agenvoy redirects). Facts read 2026-12-23 from the README, the GitHub API (AGPL-3.0, dual licence with a commercial licence per README and COMMERCIAL.md,
// 748 stars, latest release v1.6.17 published 2026-12-22 with darwin-arm64, linux-amd64 and linux-arm64 tar.gz archives; last push 2026-12-22) and agenvoy.com. Install: `curl -fsSL https://agenvoy.com/scripts/install.sh | bash` (macOS / Linux; Windows via WSL; Android via Terminal or Termux + proot).
// README: "point Agenvoy at Ollama or LM Studio so prompts never leave your machine" and "small local models call tools unreliably"; data in SQLite under ~/.config/agenvoy, keys in the OS keychain, commands under sandbox-exec (macOS) or bwrap (Linux). The README publishes its own Terminal-Bench comparison; PromptQuorum did not reproduce it and does not quote it.
// HQ: agenvoy.com has no privacy policy, terms or imprint (those paths return 404) and names no company address or governing law; the homepage calls it "Taiwan-developed" and lists Pardn Chiu and Pardn Co., Ltd, but that is a development-origin statement, not a primary-source company seat, so hqCountry is left unset (what was found is listed in the report).
// Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agenvoy',
  name: 'Agenvoy',
  categories: ['autonomous-agents', 'personal-assistants'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid', // Ollama / LM Studio keep inference on the machine; cloud providers, Telegram / Discord bots and Gemini Live voice use the network
  platforms: ['mac', 'linux'], // darwin-arm64, linux-amd64, linux-arm64 binaries; Windows only inside WSL, Android inside a Linux terminal
  worksWith: ['Ollama', 'LM Studio', 'MCP', 'Claude Code', 'Codex'],
  engine: 'external', // no built-in inference: local engines or cloud providers
  license: 'AGPL-3.0', // dual licence: a commercial licence is offered for uses that cannot meet the AGPL source-disclosure requirement (README)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum stated; the chosen model decides
  stars: 748, // github.com/pardnchiu/Agenvoy, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'code', 'chat'],
  url: 'agenvoy.com',
  storeLinks: {
    web: 'https://agenvoy.com',
    github: 'https://github.com/pardnchiu/Agenvoy',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README quick start (read 2026-12-23): `curl -fsSL https://agenvoy.com/scripts/install.sh | bash` on macOS or Linux, which opens the TUI and starts the daemon; Windows via WSL; Releases v1.6.17 ship agen-darwin-arm64, agen-linux-amd64 and agen-linux-arm64 tar.gz archives with sha256 files; models are added afterwards with /model add',
  exposesApi: true, // OpenAI-compatible chat completions endpoint (README)
  mcpSupport: true, // MCP server for Claude Code, Codex, OpenCode and Cursor, and an MCP client for external servers (README)
  tagline: {
    en: 'Open-source local AI agent in a single Go binary: terminal and web dashboard, schedules, memory, sandboxed tools, MCP server and client, Telegram and Discord, with Ollama, LM Studio or cloud models',
    de: 'Quelloffener lokaler KI-Agent in einer einzigen Go-Binärdatei: Terminal und Web-Dashboard, Zeitpläne, Gedächtnis, Tools in einer Sandbox, MCP-Server und -Client, Telegram und Discord, mit Ollama, LM Studio oder Cloud-Modellen',
    fr: 'Agent d\'IA local open source dans un seul binaire Go : terminal et tableau de bord web, planifications, mémoire, outils en bac à sable, serveur et client MCP, Telegram et Discord, avec Ollama, LM Studio ou des modèles cloud',
    ja: '単一のGoバイナリで動くオープンソースのローカルAIエージェント。ターミナルとWebダッシュボード、スケジュール、メモリ、サンドボックス内のツール、MCPサーバーとクライアント、Telegram、Discordを備え、Ollama、LM Studio、クラウドモデルに対応します',
    zh: '单个 Go 二进制文件的开源本地 AI 智能体：终端与网页仪表盘、定时任务、记忆、沙箱工具、MCP 服务器与客户端、Telegram 和 Discord，可用 Ollama、LM Studio 或云端模型',
    es: 'Agente de IA local de código abierto en un único binario de Go: terminal y panel web, tareas programadas, memoria, herramientas en un entorno aislado, servidor y cliente MCP, Telegram y Discord, con Ollama, LM Studio o modelos en la nube',
    pt: 'Agente de IA local de código aberto em um único binário Go: terminal e painel web, agendamentos, memória, ferramentas em sandbox, servidor e cliente MCP, Telegram e Discord, com Ollama, LM Studio ou modelos na nuvem',
    ar: 'وكيل ذكاء اصطناعي محلي مفتوح المصدر في ملف Go تنفيذي واحد: طرفية ولوحة ويب وجدولة وذاكرة وأدوات في بيئة معزولة وخادم وعميل MCP وتيليجرام وDiscord، مع Ollama أو LM Studio أو نماذج سحابية',
    ko: '단일 Go 바이너리로 동작하는 오픈소스 로컬 AI 에이전트. 터미널과 웹 대시보드, 예약 작업, 메모리, 샌드박스 도구, MCP 서버·클라이언트, Telegram·Discord를 갖추었고 Ollama, LM Studio 또는 클라우드 모델을 쓸 수 있습니다',
  },
  // Comparison attributes: each value read from the project README on 2026-12-23; a missing key = not stated there, never false.
  // Not set: webBrowsing (README describes web search and page fetch tools, not a browser), roleplay keys.
  compare: { localLlm: true, ollama: true, codeExecution: true, memory: true, sandbox: true, toolUse: true, voice: true },
  reviewSlug: 'agenvoy-review',
  pqReview: {
    date: '2026-12-23',
    version: '1.6.17',
    versionSourceUrl: 'https://github.com/pardnchiu/Agenvoy/releases/tag/v1.6.17',
  },
  verdict: 'Best for terminal-comfortable users who want a local agent daemon with schedules, memory, a sandbox and an MCP server for Claude Code or Codex, using Ollama or LM Studio or cloud models; its README says small local models call tools unreliably, it publishes its own benchmark that PromptQuorum did not reproduce, and PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-22', // GitHub API: release v1.6.17 published 2026-12-22 and last push 2026-12-22; 1 day before 2026-12-23, so no stale warning
  lastUpstreamUpdateSource: 'https://github.com/pardnchiu/Agenvoy/releases/tag/v1.6.17',
}
