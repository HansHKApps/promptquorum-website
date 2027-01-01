// Local AI App Directory — Engram by Gentleman Programming (layer: persistent memory for coding agents)
// Added 2026-12-25 (batch intake). No maker outreach; no founder badge.
// Facts read 2026-12-25 from gentlemanprogramming.com/engram and github.com/Gentleman-Programming/engram (README, DOCS.md,
// docs/privacy.md, docs/code-signing-policy.md, docs/INSTALLATION.md, releases, commits, issues). Not tested by PromptQuorum.
// Last upstream update: commits on main 2026-12-25; release v3.9.0 2026-12-22 -> not stale.
// HQ: not set (no country in the privacy document, no impressum found). Other products are also named Engram.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'engram',
  name: 'Engram',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin'],
  locality: 'local', // SQLite on disk; the connected agent may send retrieved memories to its model provider
  platforms: ['mac', 'linux', 'win'],
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Gemini CLI', 'Cursor'],
  engine: 'external', // runs no model; the connected agent does
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 8682,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'gentlemanprogramming.com/engram',
  storeLinks: {
    web: 'https://gentlemanprogramming.com/engram/',
    github: 'https://github.com/Gentleman-Programming/engram',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README: `brew install gentleman-programming/tap/engram`; release assets for Windows are zip archives, not an installer; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Local memory for AI coding agents, shared over MCP',
    de: 'Lokales Gedächtnis für KI-Coding-Agenten über MCP',
    es: 'Memoria local para agentes de código con IA, vía MCP',
    fr: 'Mémoire locale pour agents de code IA, via MCP',
    pt: 'Memória local para agentes de código com IA, via MCP',
    ja: 'MCPで使うAIコーディングエージェント向けローカル記憶',
    ar: 'ذاكرة محلية لوكلاء البرمجة بالذكاء الاصطناعي عبر MCP',
    ko: 'MCP로 쓰는 AI 코딩 에이전트용 로컬 기억',
    zh: '通过 MCP 为 AI 编程智能体提供本地记忆',
  },
  reviewSlug: 'engram-review',
  pqReview: { date: '2027-01-01', version: '3.10.0', versionSourceUrl: 'https://github.com/Gentleman-Programming/engram/releases/tag/v3.10.0' },
  // No compare segment exists for agent-memory, so no compare block.
  verdict: 'Best for developers who switch between coding agents and want one local store of decisions; limited by the connected agent possibly sending memories to its model provider and by Windows binaries that are not signed yet; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, memoryViewer: true, teamSharing: true, cliTool: true, mcpServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // last push, GitHub API 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/Gentleman-Programming/engram/commits/main',
}
