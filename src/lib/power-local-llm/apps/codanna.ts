// Local AI App Directory — Codanna (layer: local code intelligence MCP server and CLI for coding agents)
// Added 2026-12-25 (batch intake). No maker outreach — independent entry; no founder badge.
// Facts read 2026-12-25 from github.com/bartolli/codanna: README, CHANGELOG 0.18.0, LICENSE (Apache-2.0), releases (v0.18.0,
// 2026-11-22; assets macOS arm64 / Linux x64 / Windows x64 archives), src/mcp/http_server.rs + https_server.rs, issue 142.
// Official site: docs.codanna.sh (the README's Documentation link). codanna.sh is an unrelated parked page.
// HQ: no privacy policy or impressum found -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'codanna',
  name: 'Codanna',
  categories: ['mcp-servers-skills', 'dev-tools-testing-docs'],
  interfaces: ['cli'],
  locality: 'local', // README: index on disk, embedding model runs locally; remote embeddings are opt-in
  platforms: ['mac', 'linux', 'win'], // README: Apple Silicon Mac, Linux; Windows support is experimental
  worksWith: null,
  engine: 'builtin', // runs its own local embedding model; no language model included
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // CHANGELOG 0.18.0: embedding sessions request the CPU
  stars: 770,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'build'],
  url: 'docs.codanna.sh',
  storeLinks: {
    web: 'https://docs.codanna.sh',
    github: 'https://github.com/bartolli/codanna',
  },
  installEffort: 'one-command',
  installEvidence: 'README: install script (curl | sh) or "brew install codanna"; release v0.18.0 ships .tar.xz/.zip archives, no desktop installer; read 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Local code search and call-graph server for AI coding agents, over MCP or the command line',
    de: 'Lokaler Server für Codesuche und Aufrufgraphen für KI-Coding-Agenten, über MCP oder Kommandozeile',
    fr: "Serveur local de recherche de code et de graphes d'appels pour agents de code, via MCP ou en ligne de commande",
    ja: 'AIコーディングエージェント向けのローカルなコード検索・呼び出しグラフサーバー（MCP／コマンドライン）',
    zh: '面向 AI 编程代理的本地代码搜索与调用图服务器，支持 MCP 或命令行',
    es: 'Servidor local de búsqueda de código y grafos de llamadas para agentes de programación, por MCP o terminal',
    pt: 'Servidor local de busca de código e grafos de chamadas para agentes de programação, via MCP ou terminal',
    ar: 'خادم محلي للبحث في الشيفرة ومخططات الاستدعاء لوكلاء البرمجة، عبر MCP أو سطر الأوامر',
    ko: 'AI 코딩 에이전트를 위한 로컬 코드 검색·호출 그래프 서버 (MCP 또는 명령줄)',
  },
  reviewSlug: 'codanna-review',
  pqReview: { date: '2026-12-25', version: '0.18.0', versionSourceUrl: 'https://github.com/bartolli/codanna/releases' },
  // No compare block: mcp-servers-skills and dev-tools-testing-docs have no comparison segment.
  verdict: 'Best for developers who want a local code index for a coding agent over stdio or the command line; limited by a placeholder login in --http mode, no login in --https mode (v0.18.0 source) and no Intel Mac builds after 0.17.0.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, cliTool: true, mcpServer: true, codeContext: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-22', // release v0.18.0 and newest commit on main
  lastUpstreamUpdateSource: 'https://github.com/bartolli/codanna/releases',
}
