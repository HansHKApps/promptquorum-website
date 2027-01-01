// Local AI App Directory — SilverBullet (layer: notes / knowledge; Markdown knowledge base with an optional local semantic search and an MCP server; MIT Server, proprietary Desktop app).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: silverbullet-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: silverbullet.md (home, /pricing, /faq, /privacy, /terms, /hosting, /desktop/download), github.com/silverbulletmd/silverbullet (README, GitHub API,
// Release 3.0.1, commits, docs/Features/Search.md, docs/Integrations/MCP.md, docs/Administration/*).
// Notes:
// - Locality 'local': pages are plain Markdown files in a folder on your computer or on a server you run. There is no built-in cloud AI. Semantic search is opt-in and runs locally
//   (downloads the Granite Embedding 97M Multilingual R2 model once, about 220 MB; docs). The built-in MCP server (off by default) lets AI assistants you connect read and write spaces;
//   page content reaches that assistant and its provider (docs, Security section).
// - License: SilverBullet Server MIT (GitHub API spdx MIT). SilverBullet Desktop is proprietary (FAQ, Terms): free for personal use and education, Pro $50 per user per year for work use (pricing page).
// - Telemetry: privacy policy lists website analytics, Desktop update checks and a daily Server update check (version, OS, CPU architecture, Docker or binary), no note content.
// - HQ: PL. The Terms (silverbullet.md/terms, covering Desktop, built by Zef Hemel) are governed by the laws of Poland.
// Last upstream update: 2026-12-22 (newest commit on main; latest GitHub release 3.0.1 on 2026-11-26; download page lists Desktop 3.0.2) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'silverbullet',
  name: 'SilverBullet',
  categories: ['notes-integrations'],
  interfaces: ['desktop', 'web'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Markdown', 'Lua', 'Docker', 'MCP', 'Claude Code', 'Codex'],
  engine: 'builtin', // the optional semantic search runs a bundled-and-downloaded embedding model (Granite Embedding 97M Multilingual R2) locally; no chat model is included
  license: 'MIT', // SilverBullet Server (GitHub API spdx MIT); Desktop is proprietary, free for personal and education use
  price: 'freemium', // Server free; Desktop free for personal use and education, Pro $50 per user per year for work use (silverbullet.md/pricing, 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: false }, // semantic search model about 490 MB of memory per the docs; no GPU needed
  stars: 6860, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'silverbullet.md',
  hqCountry: 'PL',
  hqCountrySource: 'https://silverbullet.md/terms',
  storeLinks: {
    web: 'https://silverbullet.md',
    github: 'https://github.com/silverbulletmd/silverbullet',
  },
  installEffort: 'installer',
  installEvidence: 'docs/Administration/Install.md and Desktop/Install.md (read 2026-12-22): Desktop installs as a disk image (macOS), installer (Windows), AppImage or Flatpak (Linux); Server runs from one Docker container or a single binary.',
  compare: { noteApp: 'SilverBullet (own app)', semanticSearch: true }, // semantic search is opt-in and local per docs/Features/Search.md; no built-in LLM chat
  lastUpstreamUpdate: '2027-01-01', // last push, GitHub API 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/silverbulletmd/silverbullet/commits/main',
  pqReview: { date: '2026-12-22', version: '3.0.1', versionSourceUrl: 'https://github.com/silverbulletmd/silverbullet/releases/tag/3.0.1' },
  tagline: {
    en: 'Markdown knowledge base on a folder of files, scripted with Lua, as desktop app or self-hosted server; optional local semantic search and an MCP server for AI assistants you connect',
    de: 'Markdown-Wissensdatenbank auf einem Ordner mit Dateien, per Lua skriptbar, als Desktop-App oder selbst gehosteter Server; optionale lokale semantische Suche und ein MCP-Server für KI-Assistenten, die Sie anbinden',
    fr: 'Base de connaissances Markdown sur un dossier de fichiers, scriptable en Lua, en application de bureau ou serveur auto-hébergé ; recherche sémantique locale optionnelle et serveur MCP pour les assistants d’IA que vous connectez',
    ja: 'ファイルのフォルダー上で動くMarkdownナレッジベース。Luaでスクリプト化でき、デスクトップアプリまたはセルフホストのサーバーとして使えます。任意のローカルセマンティック検索と、接続したAIアシスタント向けのMCPサーバーがあります',
    zh: '基于文件夹的 Markdown 知识库，可用 Lua 脚本扩展，提供桌面应用和自托管服务器；可选的本地语义搜索，以及供你所连接的 AI 助手使用的 MCP 服务器',
    es: 'Base de conocimiento en Markdown sobre una carpeta de archivos, programable con Lua, como app de escritorio o servidor autoalojado; búsqueda semántica local opcional y un servidor MCP para los asistentes de IA que conectes',
    pt: 'Base de conhecimento em Markdown sobre uma pasta de arquivos, programável com Lua, como app de desktop ou servidor auto-hospedado; busca semântica local opcional e um servidor MCP para os assistentes de IA que você conectar',
    ar: 'قاعدة معرفة بصيغة Markdown فوق مجلد ملفات، قابلة للبرمجة بلغة Lua، كتطبيق سطح مكتب أو خادم ذاتي الاستضافة؛ مع بحث دلالي محلي اختياري وخادم MCP لمساعدي الذكاء الاصطناعي الذين تربطهم',
    ko: '파일 폴더 위에서 동작하는 Markdown 지식 베이스로, Lua로 스크립트할 수 있으며 데스크톱 앱 또는 자체 호스팅 서버로 쓸 수 있습니다. 선택형 로컬 시맨틱 검색과, 연결한 AI 어시스턴트를 위한 MCP 서버가 있습니다',
  },
  reviewSlug: 'silverbullet-review',
  lastVerifiedDate: '2026-12-22',
}
