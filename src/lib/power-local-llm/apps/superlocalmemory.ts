// Local AI App Directory — SuperLocalMemory (local long-term memory for AI agents over MCP)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: superlocalmemory-review.
// Facts read 2026-12-25 from github.com/qualixar/superlocalmemory (README, PRIVACY.md, release v4.2.46, issues), superlocalmemory.com and qualixar.com (privacy, terms).
// Locality 'local': core memory and default mode A run on the machine; Mode C, online answer check, backups, mesh and web access are optional.
// HQ IN: qualixar.com/privacy and /terms state "operated by Varun Pratap Bhardwaj (sole proprietor, India)".
// Last upstream update: 2026-12-22 (release v4.2.46) -> NOT stale. No compare segment for agent memory.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'superlocalmemory',
  name: 'SuperLocalMemory',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin', 'library'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'VS Code', 'Ollama'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // 16 GB only for the optional pictures-and-documents feature
  stars: 299, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent', 'docs'],
  url: 'superlocalmemory.com',
  storeLinks: { web: 'https://www.superlocalmemory.com', github: 'https://github.com/qualixar/superlocalmemory' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README "Install": npm install -g superlocalmemory, or pipx / uv tool install; then slm setup.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, captureHooks: true, vectorSearch: true, memoryViewer: true, cliTool: true, mcpServer: true },
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46',
  pqReview: { date: '2026-12-25', version: '4.2.46', versionSourceUrl: 'https://github.com/qualixar/superlocalmemory/releases/tag/v4.2.46' },
  mcpSupport: true,
  verdict: 'Best for terminal users who want one memory across several agents on their own machine; limited by a self-measurement that is on by default and withholds some memories until switched off.',
  hqCountry: 'IN',
  hqCountrySource: 'https://qualixar.com/privacy',
  tagline: {
    en: 'Long-term memory that several AI agents share over MCP, stored on your own computer',
    de: 'Langzeitgedächtnis, das sich mehrere KI-Agenten per MCP teilen, gespeichert auf dem eigenen Rechner',
    fr: 'Mémoire à long terme partagée par plusieurs agents IA via MCP, stockée sur votre ordinateur',
    es: 'Memoria a largo plazo que varios agentes de IA comparten por MCP, guardada en tu equipo',
    pt: 'Memória de longo prazo compartilhada por vários agentes de IA via MCP, guardada no seu computador',
    ja: '複数のAIエージェントがMCPで共有する長期記憶。データは手元のパソコンに保存',
    zh: '多个 AI 智能体通过 MCP 共用的长期记忆，保存在本机',
    ar: 'ذاكرة طويلة المدى يتشاركها عدة وكلاء ذكاء اصطناعي عبر MCP وتُحفظ على جهازك',
    ko: '여러 AI 에이전트가 MCP로 함께 쓰는 장기 기억. 내 컴퓨터에 저장',
  },
  reviewSlug: 'superlocalmemory-review',
  lastVerifiedDate: '2026-12-25',
}
