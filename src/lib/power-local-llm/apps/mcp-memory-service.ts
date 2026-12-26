// Local AI App Directory — mcp-memory-service (shared memory backend for AI agents, MCP + REST)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: mcp-memory-service-review.
// Facts read 2026-12-25 from mcpmemory.services and github.com/doobidoo/mcp-memory-service (README, releases, advisories).
// No HQ flag: the site has no privacy policy or imprint.
// Last upstream update: 2026-12-25 (release v14.1.0) -> NOT stale. No compare segment for agent-memory / MCP tools.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mcp-memory-service',
  name: 'mcp-memory-service',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'web'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ["Claude Code", "Claude", "ChatGPT", "Ollama"],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {"ramGb": null, "vramGb": null, "cpuOnly": null},
  stars: 2238,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ["code", "build"],
  url: 'mcpmemory.services',
  storeLinks: {"web": "https://mcpmemory.services", "github": "https://github.com/doobidoo/mcp-memory-service"},
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: "Checked 2026-12-25: README Quick Start: pip install \"mcp-memory-service[sqlite]\" (or uv tool install), then memory server / memory launch; Python 3.11+.",
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, captureHooks: true, vectorSearch: true, memoryViewer: true, webUi: true, cliTool: true, dockerDeploy: true, mcpServer: true },
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/doobidoo/mcp-memory-service/releases/tag/v14.1.0',
  pqReview: {"date": "2026-12-25", "version": "14.1.0", "versionSourceUrl": "https://github.com/doobidoo/mcp-memory-service/releases/tag/v14.1.0"},
  mcpSupport: true,
  verdict: 'Best for users who want one self-run memory shared by several agents; limited by a record of published security flaws in older versions, so updates and authentication matter.',
  reviewSlug: 'mcp-memory-service-review',
  lastVerifiedDate: '2026-12-25',
  tagline: {
    en: 'Shared memory for AI agents over MCP and REST, stored in local SQLite; keep it updated and authenticated',
    de: 'Gemeinsames Gedächtnis für KI-Agenten per MCP und REST in lokalem SQLite; aktuell halten und Anmeldung setzen',
    fr: 'Mémoire partagée pour agents IA via MCP et REST, dans SQLite en local ; à tenir à jour et à protéger',
    es: 'Memoria compartida para agentes de IA por MCP y REST en SQLite local; mantenla actualizada y con autenticación',
    pt: 'Memória compartilhada para agentes de IA via MCP e REST em SQLite local; mantenha atualizada e com autenticação',
    ja: 'MCPとRESTで使うエージェント共有記憶。手元のSQLiteに保存し、更新と認証が必要',
    zh: '通过 MCP 和 REST 供智能体共享的记忆，存于本地 SQLite；需保持更新并启用认证',
    ar: 'ذاكرة مشتركة لوكلاء الذكاء الاصطناعي عبر MCP وREST في SQLite محلي؛ أبقها محدّثة ومحمية بالمصادقة',
    ko: 'MCP와 REST로 에이전트가 공유하는 메모리, 로컬 SQLite 저장. 업데이트와 인증 필요',
  },
}
