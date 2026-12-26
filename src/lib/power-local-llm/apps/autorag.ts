// Local AI App Directory — AutoRAG (layer: local search agent / MCP server)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25: GitHub README/releases/docs, dazziapp.com/facts, api.dazziapp.com/privacy and /terms.
// The current product is the Pi-based librarian agent; the earlier Python RAG AutoML tool lives in legacy/ of the same repo.
// dazziapp.com is the official desktop app site (linked from the repo homepage and README). Dazzi itself is proprietary.
// Version 2.19.0 (2026-12-25) -> not stale. HQ: privacy policy and terms say NomaDamas is based in South Korea -> KR.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'autorag',
  name: 'AutoRAG',
  categories: ['local-search', 'mcp-servers-skills'],
  interfaces: ['cli', 'library', 'desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {
    ramGb: 8,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 6107,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'agent', 'build'],
  mcpSupport: true,
  url: 'dazziapp.com',
  storeLinks: {
    web: 'https://dazziapp.com',
    github: 'https://github.com/Marker-Inc-Korea/AutoRAG',
  },
  installEffort: 'one-command',
  installEvidence: 'README: "npm install -g @autorag/librarian" (or bun), Node 24+ or Bun 1.2+, 8 GB RAM, no Docker. Desktop app Dazzi (proprietary) ships .dmg (Apple silicon) and Windows .exe at dazziapp.com/download; checked 2026-12-25',
  hqCountry: 'KR',
  hqCountrySource: 'https://api.dazziapp.com/privacy',
  tagline: {
    en: 'Apache-2.0 search agent for your files, mail and chats with MCP; runs with Ollama or llama.cpp after configuration',
    de: 'Suchagent unter Apache-2.0 für Dateien, Mails und Chats mit MCP; nach Konfiguration mit Ollama oder llama.cpp',
    es: 'Agente de búsqueda Apache-2.0 para archivos, correo y chats con MCP; con Ollama o llama.cpp tras configurarlo',
    fr: 'Agent de recherche Apache-2.0 pour fichiers, e-mails et messages avec MCP ; avec Ollama ou llama.cpp après réglage',
    ja: 'ファイル・メール・チャットを検索するApache-2.0のMCP対応エージェント。設定後はOllamaやllama.cppで動作',
    pt: 'Agente de busca Apache-2.0 para arquivos, e-mails e conversas com MCP; com Ollama ou llama.cpp após configurar',
    ar: 'وكيل بحث برخصة Apache-2.0 للملفات والبريد والمحادثات مع MCP، ويعمل مع Ollama أو llama.cpp بعد ضبطه',
    zh: 'Apache-2.0 检索代理，支持文件、邮件、聊天和 MCP；配置后可用 Ollama 或 llama.cpp',
    ko: '파일·메일·채팅을 검색하는 Apache-2.0 MCP 에이전트. 설정 후 Ollama나 llama.cpp로 실행',
  },
  reviewSlug: 'autorag-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.19.0',
    versionSourceUrl: 'https://github.com/Marker-Inc-Korea/AutoRAG/releases/tag/v2.19.0',
  },
  compare: { localLlm: true, privateDocs: true, citations: true, ollama: true, cliTool: true },
  verdict: 'Best for developers who want an open-source search layer between their files and an AI agent; the required decision model is hosted until you change the configuration.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Marker-Inc-Korea/AutoRAG/releases',
}
