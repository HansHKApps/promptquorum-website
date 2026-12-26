// Local AI App Directory — Captain Memo (layer: shared local memory for coding agents, MCP server + Claude Code plugin)
// Added 2026-12-25. Facts read 2026-12-25 from captain-memo.ispcq.com, github.com/kalinbogatzevski/captain-memo (README, PRIVACY.md
// dated 2026-12-11, LICENSE, release v1.0.2 / changelog, GitHub API). No maker outreach; no founder badge. No hands-on testing.
// No comparison segment exists for the agent-memory / MCP sub-categories, so no `compare` block.
// HQ: not set. Privacy policy names no country, no impressum or terms page found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'captain-memo',
  name: 'Captain Memo',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin'],
  locality: 'hybrid', // store on-device; summarizer/embedder go to the configured provider (defaults can be cloud); local options documented
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Gemini CLI', 'Cursor', 'opencode', 'Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // single machine free; Captain Fleet is a separate commercial relay
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // worker ~50 MB disk; local embedder needs 4 GB RAM
  stars: 6, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'captain-memo.ispcq.com',
  storeLinks: {
    github: 'https://github.com/kalinbogatzevski/captain-memo',
    web: 'https://captain-memo.ispcq.com',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and site: git clone, bun install, ./bin/captain-memo install (wizard), needs Bun 1.1.14+; macOS needs brew install sqlite; checked 2026-12-25',
  tagline: {
    en: 'Apache-2.0 local memory shared by Claude Code, Codex, Gemini CLI, Cursor and other coding agents; some default settings call cloud services',
    de: 'Lokales Gedächtnis unter Apache-2.0, das Claude Code, Codex, Gemini CLI, Cursor und andere Coding-Agenten teilen; manche Voreinstellungen nutzen Cloud-Dienste',
    fr: 'Mémoire locale sous Apache-2.0 partagée par Claude Code, Codex, Gemini CLI, Cursor et d’autres agents ; certains réglages par défaut appellent le cloud',
    es: 'Memoria local Apache-2.0 compartida por Claude Code, Codex, Gemini CLI, Cursor y otros agentes; algunos ajustes por defecto usan la nube',
    pt: 'Memória local Apache-2.0 compartilhada por Claude Code, Codex, Gemini CLI, Cursor e outros agentes; alguns padrões usam a nuvem',
    ja: 'Claude Code、Codex、Gemini CLI、Cursorなどが共有するApache-2.0のローカル記憶。初期設定の一部はクラウドを利用',
    zh: 'Apache-2.0 本地记忆，供 Claude Code、Codex、Gemini CLI、Cursor 等编程代理共享；部分默认设置调用云服务',
    ar: 'ذاكرة محلية برخصة Apache-2.0 يتشاركها Claude Code وCodex وGemini CLI وCursor وغيرها؛ وبعض الإعدادات الافتراضية تستخدم السحابة',
    ko: 'Claude Code, Codex, Gemini CLI, Cursor 등이 공유하는 Apache-2.0 로컬 메모리. 일부 기본 설정은 클라우드를 사용',
  },
  reviewSlug: 'captain-memo-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.0.2',
    versionSourceUrl: 'https://github.com/kalinbogatzevski/captain-memo/releases',
  },
  verdict: 'Best for developers who run several coding agents and want one memory on their own machine and will choose the summarizer and embedder themselves; limited by cloud defaults in some install paths, an installer that edits other tools\' settings, terminal-only setup, a single author and recall and speed claims PromptQuorum did not test.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, captureHooks: true, vectorSearch: true, cliTool: true, mcpServer: true, agentPlugin: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // release v1.0.2 (changelog 2026-12-24) and newest master commit
  lastUpstreamUpdateSource: 'https://github.com/kalinbogatzevski/captain-memo/releases/tag/v1.0.2',
}
