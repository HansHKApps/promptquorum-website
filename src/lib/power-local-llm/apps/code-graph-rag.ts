// Local AI App Directory — Code-Graph-RAG (local code knowledge graph with CLI, SDK and MCP server)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: GitHub repository, release v0.7.294, PR 4274. Website not read (robots.txt bars Anthropic agents), so HQ unset.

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
  installEvidence: 'README: uv tool install or pipx install "code-graph-rag[...]", needs Python 3.12+ and ripgrep; checked 2026-12-25',
  tagline: {
    en: "Turns a codebase into a local knowledge graph for scripts and MCP clients; main branch has dropped the chat assistant",
    de: "Macht aus einer Codebasis einen lokalen Wissensgraphen für Skripte und MCP-Clients; im Main-Zweig ohne Chat-Assistent",
    fr: "Transforme une base de code en graphe local pour scripts et clients MCP ; la branche main n’a plus d’assistant de discussion",
    ja: "コードベースをローカルの知識グラフに変換。mainブランチはチャット機能を削除",
    zh: "把代码库变成本地知识图谱，供脚本和 MCP 客户端查询；main 分支已删除聊天助手",
    es: "Convierte una base de código en un grafo local para scripts y clientes MCP; la rama main ya no tiene chat",
    pt: "Transforma uma base de código em um grafo local para scripts e clientes MCP; o ramo main não tem mais chat",
    ar: "يحوّل قاعدة الشيفرة إلى رسم معرفي محلي للسكربتات وعملاء MCP؛ وقد حذف فرع main مساعد المحادثة",
    ko: "코드베이스를 로컬 지식 그래프로 변환. main 브랜치는 채팅 도우미를 삭제함",
  },
  reviewSlug: 'code-graph-rag-review',
  pqReview: { date: '2026-12-25', version: 'v0.7.294', versionSourceUrl: 'https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294' },
  verdict: 'Best for developers who want a local, queryable graph of their code for scripts or an MCP client; limited by static analysis that can link calls wrongly, fast releases and a main branch that has removed the built-in chat assistant.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, mcpServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/vitali87/code-graph-rag/commits/main',
}
