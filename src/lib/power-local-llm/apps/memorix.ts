// Local AI App Directory — Memorix by AVIDS2 (layer: persistent memory for coding agents)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from mem.rglens.com and github.com/AVIDS2/memorix (README, docs, release v2.5.0 of 2026-12-24,
// commits on main 2026-12-24 -> not stale). HQ: not set (no privacy policy or impressum found). Not tested by PromptQuorum.
// No compare segment exists for agent-memory, so no compare block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'memorix',
  name: 'Memorix',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin', 'web', 'library'],
  locality: 'local', // SQLite on disk; the connected agent or a configured model provider may receive text
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Gemini CLI', 'OpenCode'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: null,
  stars: 1014,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'mem.rglens.com',
  storeLinks: {
    web: 'https://mem.rglens.com/',
    github: 'https://github.com/AVIDS2/memorix',
  },
  installEffort: 'one-command',
  installEvidence: 'README: `npm install -g memorix` (Node.js 22.19.0 or later and Git required); checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Local-first memory layer that lets coding agents share project decisions over MCP',
    de: 'Lokaler Speicher, über den Coding-Agenten Projektentscheidungen per MCP teilen',
    fr: 'Mémoire locale qui permet aux agents de code de partager les décisions du projet via MCP',
    es: 'Memoria local para que los agentes de código compartan decisiones del proyecto por MCP',
    pt: 'Memória local para agentes de código compartilharem decisões do projeto via MCP',
    ja: 'コーディングエージェントがMCPでプロジェクトの判断を共有するローカル記憶',
    zh: '让编程智能体通过 MCP 共享项目决策的本地记忆层',
    ar: 'ذاكرة محلية تتيح لوكلاء البرمجة مشاركة قرارات المشروع عبر MCP',
    ko: '코딩 에이전트가 MCP로 프로젝트 결정을 공유하는 로컬 메모리',
  },
  reviewSlug: 'memorix-review',
  pqReview: { date: '2026-12-25', version: '2.5.0', versionSourceUrl: 'https://github.com/AVIDS2/memorix/releases/tag/v2.5.0' },
  verdict: 'Best for developers who switch between coding agents and want one local record of project decisions; limited by topic updates replacing earlier text and by agents or configured providers receiving recalled text; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, memoryViewer: true, webUi: true, cliTool: true, dockerDeploy: true, mcpServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/AVIDS2/memorix/releases/tag/v2.5.0',
}
