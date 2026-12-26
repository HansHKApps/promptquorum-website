// Local AI App Directory — GNO by Gordon Mickel (layer: local knowledge engine, CLI + web workspace + MCP server).
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from gno.sh (robots.txt allows all; docs, windows, publish, privacy, imprint) and the gmickel/gno README,
// release v2.23.0 and commit list. License MIT; Bun >= 1.4.1; models auto-download; README: no telemetry, four network boundaries.
// HQ flag: Switzerland, from the privacy policy ("Controller: Gordon Mickel, Switzerland") and the imprint page (operator, country Switzerland); no street address on either page.
// Last upstream update: release v2.23.0, 2026-12-23 (GitHub API; same-day fix commits to the default branch) -> NOT stale.
// Category compare: local-search segment article does not list GNO by name, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'gno',
  name: 'GNO',
  categories: ['local-search', 'document-pdf-chat'],
  interfaces: ['cli', 'web', 'desktop', 'library'],
  locality: 'local', // README: runs on your machine, no telemetry; optional HTTP model endpoints you configure; hosted publishing is a separate opt-in service
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'both', // built-in llama.cpp models plus optional HTTP endpoints for embedding, reranking, expansion and generation
  license: 'MIT',
  price: 'free', // app is free; optional gno.sh publishing plans (Free, Pro $9/month, Team $29/month per gno.sh/publish)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // README: "No GPU required"
  stars: 118,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'agent', 'chat'],
  url: 'gno.sh',
  storeLinks: {
    web: 'https://gno.sh',
    github: 'https://github.com/gmickel/gno',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README install is `bun install -g @gmickel/gno` (Bun >= 1.4.1) then `gno setup`; the Windows desktop beta is a portable zip (gno-desktop-beta-windows-x64.zip per gno.sh/docs/windows), not an installer; nothing downloaded or run',
  tagline: {
    en: 'Free MIT-licensed local search engine for notes, code, PDFs and Office files with hybrid search, cited answers and an MCP server; installs with Bun',
    de: 'Kostenlose lokale Suchmaschine unter MIT-Lizenz für Notizen, Code, PDFs und Office-Dateien mit Hybridsuche, Antworten mit Quellen und MCP-Server; Installation mit Bun',
    fr: 'Moteur de recherche local gratuit sous licence MIT pour notes, code, PDF et fichiers Office, avec recherche hybride, réponses citées et serveur MCP ; installation avec Bun',
    es: 'Buscador local gratuito con licencia MIT para notas, código, PDF y archivos de Office con búsqueda híbrida, respuestas con citas y servidor MCP; se instala con Bun',
    pt: 'Buscador local gratuito com licença MIT para notas, código, PDFs e arquivos do Office, com busca híbrida, respostas com citações e servidor MCP; instala com Bun',
    ja: 'ノート・コード・PDF・Officeファイルを検索できるMITライセンスの無料ローカル検索エンジン。ハイブリッド検索、出典付き回答、MCPサーバーを備え、Bunでインストール',
    zh: '采用 MIT 许可证的免费本地搜索引擎，可检索笔记、代码、PDF 和 Office 文件，支持混合搜索、带引用的回答和 MCP 服务器，用 Bun 安装',
    ar: 'محرك بحث محلي مجاني بترخيص MIT للملاحظات والشيفرة وملفات PDF وOffice مع بحث هجين وإجابات موثّقة وخادم MCP، ويُثبَّت عبر Bun',
    ko: '노트·코드·PDF·Office 파일을 검색하는 MIT 라이선스 무료 로컬 검색 엔진. 하이브리드 검색, 출처 표시 답변, MCP 서버를 갖추고 Bun으로 설치',
  },
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true, apiServer: true, privateDocs: true, },
  reviewSlug: 'gno-review',
  pqReview: { date: '2026-12-25', version: '2.23.0', versionSourceUrl: 'https://github.com/gmickel/gno/releases/tag/v2.23.0' },
  mcpSupport: true, // README lists an MCP server and one-command install into ten agent clients
  hqCountry: 'CH',
  hqCountrySource: 'https://gno.sh/imprint',
  verdict: 'Best for people comfortable installing with Bun who want one local index of notes, code and documents shared by a terminal, a browser and a coding agent; limited by the Bun requirement, a Windows desktop that is a beta zip, and search quality, speed and no-telemetry claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // release v2.23.0
  lastUpstreamUpdateSource: 'https://github.com/gmickel/gno/releases/tag/v2.23.0',
}
