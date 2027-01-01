// Local AI App Directory — Graphify (code knowledge graph for coding assistants, Graphify Labs)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Verified 2026-12-25: GitHub repo Graphify-Labs/graphify (homepage graphify.com; graphify.com links back), README, SECURITY.md, graphify.com pricing/privacy/terms, release v0.9.133 (2026-12-23). PyPI package is graphifyy.
// HQ US: the terms are governed by Delaware law. Last upstream update 2026-12-30 (release v0.9.139, checked 2027-01-01) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'graphify',
  name: 'Graphify',
  categories: ['mcp-servers-skills', 'knowledge-graphs', 'dev-tools-testing-docs'],
  interfaces: ['cli', 'plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Gemini CLI', 'GitHub Copilot', 'MCP', 'Ollama'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 164821,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'build'],
  url: 'graphify.com',
  storeLinks: { web: 'https://graphify.com', github: 'https://github.com/Graphify-Labs/graphify' },
  installEffort: 'one-command',
  installEvidence: 'README quickstart: uv tool install graphifyy (then graphify install to register the assistant skill); checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://graphify.com/terms',
  tagline: {
    en: 'Turns a codebase into a knowledge graph for coding assistants; code is parsed locally, documents need a model that may be in the cloud',
    de: 'Macht aus einer Codebasis einen Wissensgraphen für Coding-Assistenten; Code wird lokal geparst, Dokumente brauchen ein Modell, oft in der Cloud',
    fr: 'Transforme une base de code en graphe pour assistants ; code analysé en local, les documents passent par un modèle qui peut être dans le cloud',
    es: 'Convierte un proyecto en un grafo para asistentes de código; el código se analiza en local y los documentos requieren un modelo, quizá en la nube',
    pt: 'Transforma uma base de código em grafo para assistentes; o código é analisado localmente e documentos usam um modelo que pode estar na nuvem',
    ja: 'コードベースをアシスタント向けの知識グラフに変換。コードはローカル解析、文書にはクラウドの場合もあるモデルが必要',
    zh: '把代码库变成供编程助手查询的知识图谱；代码本地解析，文档需要模型处理（可能在云端）',
    ar: 'يحوّل مشروع الشيفرة إلى رسم معرفي لمساعدي البرمجة؛ الشيفرة تُحلَّل محليًا والمستندات تحتاج نموذجًا قد يكون سحابيًا',
    ko: '코드베이스를 코딩 어시스턴트용 지식 그래프로 변환. 코드는 로컬 분석, 문서는 클라우드일 수 있는 모델이 필요',
  },
  reviewSlug: 'graphify-review',
  pqReview: { date: '2026-12-25', version: '0.9.133', versionSourceUrl: 'https://github.com/Graphify-Labs/graphify/releases' },
  verdict: 'Best for developers who want a coding assistant to follow how a codebase connects; code parsing is local, but documents and images go to a model that may be in the cloud unless a local backend is set. Benchmarks are the maker’s; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, cliTool: true, mcpServer: true, agentPlugin: true, codeContext: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/Graphify-Labs/graphify/releases',
}
