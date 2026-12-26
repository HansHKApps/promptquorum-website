// Local AI App Directory — total-agent-memory (layer: local memory server over MCP for coding agents)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from totalmemory.dev (home, docs/concepts/privacy, privacy, pricing) and the GitHub repository
// vbcherepanov/total-agent-memory (README, changelog, release v15.1.0 of 2026-12-24, MIT). No hands-on test.
// HQ: the privacy policy names the Serbian Law on Personal Data Protection among the laws it refers to; the maintainer's
// GitHub profile gives Novi Sad, Serbia.
// Last upstream update: 2026-12-24 (release v15.1.0 and commits) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'total-agent-memory',
  name: 'total-agent-memory',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Claude Desktop', 'Codex', 'Cursor', 'Windsurf', 'Gemini CLI', 'Cline', 'OpenCode', 'Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // docs: no GPU needed; no RAM minimum published
  stars: 81,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  mcpSupport: true,
  url: 'totalmemory.dev',
  storeLinks: {
    web: 'https://totalmemory.dev',
    github: 'https://github.com/vbcherepanov/total-agent-memory',
  },
  installEffort: 'one-command',
  installEvidence: 'README: pip install total-agent-memory (Python 3.11+), checked 2026-12-25',
  tagline: {
    en: 'Free local memory server over MCP for coding agents; optional capture hooks write prompts to disk',
    de: 'Kostenloser lokaler Memory-Server per MCP für Coding-Agenten; optionale Hooks speichern Prompts auf der Platte',
    fr: 'Serveur de mémoire local et gratuit via MCP pour agents de code ; des hooks optionnels écrivent les prompts sur disque',
    ja: 'コーディングエージェント向けの無料ローカル記憶サーバー（MCP）。任意のフックはプロンプトをディスクに保存',
    zh: '面向编程智能体的免费本地 MCP 记忆服务器；可选钩子会把提示词写入磁盘',
    es: 'Servidor de memoria local y gratuito por MCP para agentes de código; hooks opcionales guardan los prompts en disco',
    pt: 'Servidor de memória local e gratuito via MCP para agentes de código; hooks opcionais gravam os prompts em disco',
    ar: 'خادم ذاكرة محلي مجاني عبر MCP لوكلاء البرمجة؛ وتكتب الخطافات الاختيارية الأوامر على القرص',
    ko: '코딩 에이전트용 무료 로컬 MCP 기억 서버. 선택형 훅은 프롬프트를 디스크에 기록',
  },
  reviewSlug: 'total-agent-memory-review',
  hqCountry: 'RS',
  hqCountrySource: 'https://totalmemory.dev/privacy',
  pqReview: { date: '2026-12-25', version: '15.1.0', versionSourceUrl: 'https://github.com/vbcherepanov/total-agent-memory/releases/latest' },
  verdict: 'For developers who want coding agents to remember decisions locally over MCP; capture hooks write prompts and tool output to disk and redaction is not a guarantee.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, captureHooks: true, vectorSearch: true, cliTool: true, dockerDeploy: true, mcpServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/vbcherepanov/total-agent-memory/releases',
}
