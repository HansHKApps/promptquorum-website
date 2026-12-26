// Local AI App Directory — agentmemory (layer: local-first memory server over MCP, hooks and REST for coding agents)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from agent-memory.dev (home, privacy) and the GitHub repository rohitg00/agentmemory (README,
// release v0.9.40, open issues, Apache-2.0). No hands-on test.
// HQ: neither the site nor the privacy page names a company or country -> no flag.
// Last upstream update: 2026-12-23 (release v0.9.40; later commits are docs/chore) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agentmemory',
  name: 'agentmemory',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin'],
  locality: 'local', // stores and searches on your machine by default; remote model/embedding providers only if configured
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'GitHub Copilot CLI', 'Cursor', 'Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no RAM/VRAM minimum published
  stars: 31115,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  mcpSupport: true,
  url: 'agent-memory.dev',
  storeLinks: {
    web: 'https://www.agent-memory.dev',
    github: 'https://github.com/rohitg00/agentmemory',
  },
  installEffort: 'one-command',
  installEvidence: 'README: npx -y @agentmemory/agentmemory@latest (Node.js 20+), checked 2026-12-25',
  tagline: {
    en: 'Free local-first memory server for coding agents; its hooks record prompts and tool output',
    de: 'Kostenloser lokaler Memory-Server für Coding-Agenten; die Hooks speichern Prompts und Werkzeugausgaben',
    fr: 'Serveur de mémoire local et gratuit pour agents de code ; ses hooks enregistrent prompts et sorties d’outils',
    ja: 'コーディングエージェント向けの無料ローカル記憶サーバー。フックはプロンプトとツール出力を記録',
    zh: '面向编程智能体的免费本地优先记忆服务器；钩子会记录提示词和工具输出',
    es: 'Servidor de memoria local y gratuito para agentes de código; sus hooks registran prompts y salidas',
    pt: 'Servidor de memória local e gratuito para agentes de código; os hooks gravam prompts e saídas',
    ar: 'خادم ذاكرة محلي مجاني لوكلاء البرمجة؛ وتسجل خطافاته الأوامر ومخرجات الأدوات',
    ko: '코딩 에이전트용 무료 로컬 우선 메모리 서버. 훅이 프롬프트와 도구 출력을 기록',
  },
  reviewSlug: 'agentmemory-review',
  pqReview: { date: '2026-12-25', version: '0.9.40', versionSourceUrl: 'https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40' },
  verdict: 'For developers who want coding agents to share memory on their own machine; installed hooks record prompts, tool output and replies, and redaction covers only common secret formats.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, captureHooks: true, vectorSearch: true, memoryViewer: true, teamSharing: true, cliTool: true, dockerDeploy: true, mcpServer: true, agentPlugin: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/rohitg00/agentmemory/releases/tag/v0.9.40',
}
