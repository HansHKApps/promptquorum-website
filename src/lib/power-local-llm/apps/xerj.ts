// Local AI App Directory — XERJ (xerj-org/xerj), local search engine and MCP server.
// Added 2026-12-25. No maker outreach; no founder badge.
// Facts read 2026-12-25 from xerj.org, the GitHub README, docs/recipes/air-gapped-deployment.md, SECURITY.md and release v1.0.0-rc.107.
// Repository source is Apache-2.0; the Query-1 facts model ships only in release binaries (proprietary crates).
// No privacy or imprint page (404) and /about names no country, so no HQ flag. No hands-on testing.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'xerj',
  name: 'XERJ',
  categories: ['local-search', 'vector-databases', 'mcp-servers-skills'],
  interfaces: ['cli', 'web'],
  locality: 'local', // indexing and search run on the machine; hub review feedback and optional rerank are described in the review
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Cursor', 'MCP', 'Elasticsearch clients'],
  engine: 'builtin', // embeds with a built-in all-MiniLM-L6-v2 on CPU
  license: 'Apache-2.0', // public source; facts model crates are proprietary and release-only
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 27994, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'build'],
  url: 'xerj.org',
  storeLinks: {
    web: 'https://xerj.org',
    github: 'https://github.com/xerj-org/xerj',
  },
  installEffort: 'one-command',
  installEvidence: 'README: curl -fsSL https://xerj.org/get | sh (Windows: irm https://xerj.org/get.ps1 | iex); prebuilt single binary; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Single-binary local search engine and MCP server for code, documents and logs, with keyword, vector and hybrid search; release candidate',
    de: 'Lokale Suchmaschine aus einer Binärdatei mit MCP-Server für Code, Dokumente und Logs, mit Stichwort-, Vektor- und Hybridsuche; Release Candidate',
    fr: 'Moteur de recherche local en un binaire avec serveur MCP pour code, documents et journaux, recherche par mots, vectorielle et hybride ; version candidate',
    ja: 'コード・文書・ログ向けの単一バイナリのローカル検索エンジン兼MCPサーバー。キーワード、ベクトル、ハイブリッド検索に対応（リリース候補）',
    zh: '单一二进制的本地搜索引擎兼 MCP 服务器，支持代码、文档和日志的关键词、向量与混合搜索，目前为候选版',
    es: 'Buscador local de un solo binario con servidor MCP para código, documentos y registros, con búsqueda por palabras, vectorial e híbrida; versión candidata',
    pt: 'Buscador local de um só binário com servidor MCP para código, documentos e logs, com busca por palavras, vetorial e híbrida; versão candidata',
    ar: 'محرك بحث محلي بملف تنفيذي واحد مع خادم MCP للشيفرة والمستندات والسجلات، ببحث بالكلمات وبالمتجهات وهجين؛ إصدار مرشّح',
    ko: '코드, 문서, 로그용 단일 바이너리 로컬 검색 엔진이자 MCP 서버. 키워드·벡터·하이브리드 검색 지원(릴리스 후보)',
  },
  reviewSlug: 'xerj-review',
  pqReview: { date: '2026-12-25', version: '1.0.0-rc.107', versionSourceUrl: 'https://github.com/xerj-org/xerj/releases/tag/v1.0.0-rc.107' },
  compare: { privateDocs: true, hybridSearch: true, webUi: true, cliTool: true },
  verdict: 'Best for letting coding agents search local files with one program; limited by release-candidate status, a closed-source facts model and hub review feedback that is on by default.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/xerj-org/xerj/releases/tag/v1.0.0-rc.107',
}
