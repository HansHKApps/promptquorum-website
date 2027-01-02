// Local AI App Directory — Code-Graph-RAG (local code knowledge graph with CLI, SDK and MCP server)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-01: GitHub repository, releases v0.9.1 (built-in chat removed) to v0.11.0. Website not read (robots.txt bars Anthropic agents), so HQ unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'code-graph-rag',
  name: 'Code-Graph-RAG',
  categories: ['mcp-servers-skills', 'knowledge-graphs'],
  interfaces: ['cli', 'library'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 5491,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'code-graph-rag.com',
  storeLinks: { web: 'https://code-graph-rag.com', github: 'https://github.com/vitali87/code-graph-rag' },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'README: uv tool install or pipx install "code-graph-rag[...]", needs Python 3.12+ and ripgrep; checked 2027-01-01',
  tagline: {
    en: "Turns a codebase into a local knowledge graph for scripts and MCP clients, with refactoring tools",
    de: "Macht aus einer Codebasis einen lokalen Wissensgraphen für Skripte und MCP-Clients, mit Refactoring-Werkzeugen",
    fr: "Transforme une base de code en graphe local pour scripts et clients MCP, avec outils de refactorisation",
    ja: "コードベースをローカルの知識グラフに変換。リファクタリング機能付き",
    zh: "把代码库变成本地知识图谱，供脚本和 MCP 客户端查询，并提供重构工具",
    es: "Convierte una base de código en un grafo local para scripts y clientes MCP, con herramientas de refactorización",
    pt: "Transforma uma base de código em um grafo local para scripts e clientes MCP, com ferramentas de refatoração",
    ar: "يحوّل قاعدة الشيفرة إلى رسم معرفي محلي للسكربتات وعملاء MCP، مع أدوات لإعادة الهيكلة",
    ko: "코드베이스를 로컬 지식 그래프로 변환. 리팩터링 도구 포함",
  },
  reviewSlug: 'code-graph-rag-review',
  pqReview: { date: '2027-01-01', version: 'v0.11.0', versionSourceUrl: 'https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0' },
  verdict: 'Best for developers who want a local, queryable graph of their code for scripts or an MCP client; limited by static analysis that can link calls wrongly, fast releases and no built-in chat assistant since release 0.9.1.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, mcpServer: true },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/vitali87/code-graph-rag/commits/main',
}
