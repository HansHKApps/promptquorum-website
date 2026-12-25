// Local AI App Directory — Memmy Agent by MemTensor (layer: desktop AI agent + shared memory service for other agents)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from: github.com/MemTensor/memmy-agent (README, LICENSE, releases, provider registry, issues),
// memmy.bot (site, docs, privacy notice, terms of service; operator: Memory Tensor (Shanghai) Technology Co., Ltd.).
// Last upstream update: release v1.3.1 (2026-12-24) -> NOT stale. Releases 1.3.0/1.3.1 attach no Intel Mac build.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'memmy-agent',
  name: 'Memmy Agent',
  categories: ['agent-memory', 'personal-assistants'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // memory is stored locally by default; model calls go to the user's provider/local server, or through the maker's proxy in account mode
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Ollama', 'LM Studio', 'vLLM', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2422,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'memmy.bot',
  storeLinks: {
    web: 'https://memmy.bot',
    github: 'https://github.com/MemTensor/memmy-agent',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'GitHub release v1.3.1 assets: macOS arm64 DMG (about 450 MB) and Windows x64 EXE (about 321 MB); Linux is a command-line tarball with install.sh; checked 2026-12-25 (files not downloaded)',
  exposesApi: true,
  mcpSupport: true,
  tagline: {
    en: 'Desktop AI agent that builds one local memory from your chats with Claude Code, Codex, Cursor and other tools',
    de: 'Desktop-KI-Agent, der aus Ihren Chats mit Claude Code, Codex, Cursor und weiteren ein lokales Gedächtnis aufbaut',
    fr: 'Agent IA de bureau qui construit une mémoire locale à partir de vos échanges avec Claude Code, Codex, Cursor et d’autres',
    es: 'Agente de IA de escritorio que crea una memoria local con tus chats de Claude Code, Codex, Cursor y otras herramientas',
    pt: 'Agente de IA para desktop que cria uma memória local com suas conversas no Claude Code, Codex, Cursor e outros',
    ja: 'Claude Code、Codex、Cursorなどとの会話から手元に共有の記憶を作るデスクトップAIエージェント',
    zh: '从你与 Claude Code、Codex、Cursor 等工具的对话中建立本地记忆的桌面 AI 智能体',
    ar: 'وكيل ذكاء اصطناعي لسطح المكتب يبني ذاكرة محلية من محادثاتك مع Claude Code وCodex وCursor وغيرها',
    ko: 'Claude Code, Codex, Cursor 등과의 대화로 로컬 기억을 만드는 데스크톱 AI 에이전트',
  },
  reviewSlug: 'memmy-agent-review',
  pqReview: { date: '2026-12-25', version: '1.3.1', versionSourceUrl: 'https://github.com/MemTensor/memmy-agent/releases' },
  hqCountry: 'CN',
  hqCountrySource: 'https://memmy.bot/terms/en/',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/MemTensor/memmy-agent/releases',
  // Attributes read 2026-12-25; a missing key = not stated, never false. voice is not stated in the sources.
  compare: {
    localLlm: true, // provider registry defines Ollama, LM Studio, vLLM and OpenVINO Model Server as local providers
    memory: true, // main function, shared memory stored on the device by default
    toolUse: true, // terms 8.1/8.3: can manipulate files and run commands
  },
  verdict: 'Best for people who switch between several AI agents and want shared memory on their own computer; use your own model key or a local server if prompts should not pass through the maker, and check the open security report before collecting sensitive histories.',
  lastVerifiedDate: '2026-12-25',
}
