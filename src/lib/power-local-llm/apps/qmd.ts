// Local AI App Directory — QMD (tobi/qmd), on-device search engine for Markdown notes and documents.
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/tobi/qmd (README, CHANGELOG, LICENSE, release v2.9.0, issues 735/952/1121, commit log),
// npm registry @tobilu/qmd 2.9.0 (node >=22, MIT). No separate website (repo homepage field empty; README, package.json and
// repository page checked): GitHub project used as an app, 5,000+ stars (32,275 via GitHub API). No privacy policy or imprint exists.
// Last upstream update: 2026-12-19 (substantive commits on main; latest release 2.9.0 of 2026-11-18) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'qmd',
  name: 'QMD',
  categories: ['local-search', 'mcp-servers-skills'],
  interfaces: ['cli', 'library'],
  locality: 'local', // README: indexing, search and re-ranking run locally with GGUF models; remote embedding/rerank endpoints are opt-in
  platforms: ['mac', 'win', 'linux'], // README: macOS notes, Linux nix shell, Windows settings
  worksWith: null,
  engine: 'builtin', // runs GGUF models itself through node-llama-cpp
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no RAM/GPU minimum stated; about 2 GB of default model downloads
  stars: 32275,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'build'],
  url: 'github.com/tobi/qmd',
  storeLinks: {
    github: 'https://github.com/tobi/qmd',
  },
  installEffort: 'one-command',
  installEvidence: 'README Quick Start: "npm install -g @tobilu/qmd" (or bun install -g); Node >= 22 / Bun >= 1.0, Homebrew SQLite on macOS; release v2.9.0 has no binary assets; checked 2026-12-25',
  tagline: {
    en: 'Command-line search engine for your Markdown notes and documents that runs keyword, vector and re-ranked search on your machine, with an MCP server',
    de: 'Suchmaschine für die Kommandozeile, die Ihre Markdown-Notizen und Dokumente lokal per Stichwort, Vektor und Neusortierung durchsucht, mit MCP-Server',
    fr: 'Moteur de recherche en ligne de commande pour vos notes et documents Markdown : recherche par mots, vectorielle et reclassée en local, avec serveur MCP',
    ja: 'Markdownのメモや文書を手元でキーワード・ベクトル・再ランキング検索するコマンドラインツール。MCPサーバー付き',
    zh: '命令行搜索引擎，在本机对 Markdown 笔记和文档做关键词、向量和重排序搜索，内置 MCP 服务器',
    es: 'Buscador de terminal para tus notas y documentos en Markdown, con búsqueda por palabras, vectorial y reordenada en local y servidor MCP',
    pt: 'Buscador de terminal para notas e documentos em Markdown, com busca por palavras, vetorial e reordenada localmente e servidor MCP',
    ar: 'محرك بحث من سطر الأوامر لملاحظاتك ومستنداتك بصيغة Markdown، يبحث محليًا بالكلمات والمتجهات مع إعادة الترتيب ويوفر خادم MCP',
    ko: 'Markdown 노트와 문서를 내 컴퓨터에서 키워드·벡터·재순위화로 검색하는 명령줄 검색 엔진, MCP 서버 포함',
  },
  reviewSlug: 'qmd-review',
  pqReview: { date: '2026-12-25', version: '2.9.0', versionSourceUrl: 'https://github.com/tobi/qmd/releases/tag/v2.9.0' },
  mcpSupport: true,
  // Comparison attributes from the README, 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, privateDocs: true },
  verdict: 'Best for terminal users and coding-agent setups that need local search over Markdown notes and documents; limited by about 2 GB of model downloads, no graphical app and open issue reports.',
  hqCountry: 'CA',
  hqCountrySource: 'https://github.com/tobi', // maintainer's own GitHub profile: Ottawa, Canada (no privacy policy or imprint exists)
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/tobi/qmd/commits/main',
}
