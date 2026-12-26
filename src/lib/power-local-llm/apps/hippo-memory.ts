// Local AI App Directory — Hippo Memory by KITFUNSO LTD (layer: persistent memory for coding agents)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from hippo-memory.com (home, privacy, teams) and github.com/kitfunso/hippo-memory (README,
// llms-install.md, SECURITY.md, release v3.39.0 of 2026-12-25 -> not stale). HQ: the privacy page names KITFUNSO LTD,
// registered in England and Wales. MIT core; separate commercial team edition. Not tested by PromptQuorum.
// No compare segment exists for agent-memory, so no compare block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hippo-memory',
  name: 'Hippo Memory',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin', 'web'],
  locality: 'local', // SQLite on disk; model features send text to a configured provider
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'GitHub Copilot', 'Gemini CLI', 'OpenCode'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // MIT core free; commercial team edition with 7-day pilot, price not listed
  hardware: null,
  stars: 809,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'hippo-memory.com',
  storeLinks: {
    web: 'https://hippo-memory.com/',
    github: 'https://github.com/kitfunso/hippo-memory',
  },
  installEffort: 'one-command',
  installEvidence: 'README: `npm install -g hippo-memory`, then `hippo init` per project (Node.js 22.16 or later); checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'GB',
  hqCountrySource: 'https://hippo-memory.com/privacy/',
  tagline: {
    en: 'Shared memory store in your repo for Claude Code, Codex, Cursor and other coding agents',
    de: 'Gemeinsamer Speicher im Repo für Claude Code, Codex, Cursor und andere Coding-Agenten',
    fr: 'Mémoire partagée dans votre dépôt pour Claude Code, Codex, Cursor et autres agents de code',
    es: 'Memoria compartida en tu repositorio para Claude Code, Codex, Cursor y otros agentes',
    pt: 'Memória compartilhada no repositório para Claude Code, Codex, Cursor e outros agentes',
    ja: 'Claude CodeやCodex、Cursorなどがリポジトリ内で共有する記憶ストア',
    zh: '让 Claude Code、Codex、Cursor 等编程智能体在仓库内共享的记忆库',
    ar: 'ذاكرة مشتركة داخل المستودع لـ Claude Code وCodex وCursor وغيرها',
    ko: 'Claude Code, Codex, Cursor 등이 저장소 안에서 함께 쓰는 메모리',
  },
  reviewSlug: 'hippo-memory-review',
  pqReview: { date: '2026-12-25', version: '3.39.0', versionSourceUrl: 'https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0' },
  verdict: 'Best for developers who switch between coding agents and want shared project lessons; limited by a setup that writes hooks and a daily job on the machine and by model features that send memory text to a provider when a key is set; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, captureHooks: true, vectorSearch: true, memoryViewer: true, webUi: true, cliTool: true, dockerDeploy: true, mcpServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/kitfunso/hippo-memory/releases/tag/v3.39.0',
}
