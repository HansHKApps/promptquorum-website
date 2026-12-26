// Local AI App Directory — massCode (developer workspace: snippets, Markdown notes, HTTP client; optional AI assistant and local MCP server; AGPL-3.0).
// Added 2026-12-25 (not hands-on tested). Review: masscode-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: github.com/massCodeIO/massCode (README, releases, API), masscode.io (download, documentation: ai, storage, sync, mcp, ios, search; privacy).
// Notes:
// - Locality 'hybrid': data is plain files on disk; the assistant connects to cloud providers or to Ollama / LM Studio (documented). Search by meaning uses a built-in local model.
// - iOS/iPadOS companion (free read/search, one-time Pro unlock; not in the EU App Store). The desktop app is free.
// - HQ: the only privacy policy (iOS app) names no country; no impressum or terms. UNSET.
// Last upstream update: 2026-12-23 (release v6.5.1) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'masscode',
  name: 'massCode',
  categories: ['notes-integrations', 'dev-tools-testing-docs', 'mcp-servers-skills'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios'],
  worksWith: ['Ollama', 'LM Studio', 'OpenRouter', 'OpenAI', 'Anthropic', 'MCP', 'Claude Code', 'Cursor'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free', // desktop app free and open source; the iOS companion has an optional one-time Pro unlock
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 7140, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'docs'],
  url: 'masscode.io',
  storeLinks: {
    web: 'https://masscode.io',
    github: 'https://github.com/massCodeIO/massCode',
    appStore: 'https://apps.apple.com/app/id6850101128',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux', 'ios'],
  installEvidence: 'GitHub release v6.5.1 (2026-12-23) assets: .dmg (macOS arm64 and Intel), x64 .exe and portable .exe (Windows), .AppImage (Linux); iOS companion linked from the README and masscode.io/download (not in the EU App Store). Checked 2026-12-25.',
  compare: { noteApp: 'massCode (own app)', localLlm: true, semanticSearch: true, chatNotes: true, ollama: true, desktopApp: true }, // AI Assistant guide: Ollama / LM Studio, built-in local semantic search, vault search and edits from chat
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/massCodeIO/massCode/releases/tag/v6.5.1',
  pqReview: { date: '2026-12-25', version: '6.5.1', versionSourceUrl: 'https://github.com/massCodeIO/massCode/releases/tag/v6.5.1' },
  tagline: {
    en: 'Free, open-source workspace for code snippets, Markdown notes and HTTP requests, stored as local files, with an optional assistant for cloud or local models and a built-in MCP server',
    de: 'Freier, quelloffener Arbeitsbereich für Code-Snippets, Markdown-Notizen und HTTP-Anfragen als lokale Dateien, mit optionalem Assistenten für Cloud- oder lokale Modelle und eingebautem MCP-Server',
    fr: 'Espace de travail libre et gratuit pour extraits de code, notes Markdown et requêtes HTTP en fichiers locaux, avec assistant facultatif (modèles cloud ou locaux) et serveur MCP intégré',
    ja: 'コードスニペット、Markdownノート、HTTPリクエストをローカルファイルで管理する無料のオープンソースアプリ。クラウド／ローカルモデル対応の任意アシスタントと内蔵MCPサーバーを備えます',
    zh: '免费开源的工作区，以本地文件管理代码片段、Markdown 笔记和 HTTP 请求，可选接入云端或本地模型的助手，并内置 MCP 服务器',
    es: 'Espacio de trabajo gratuito y de código abierto para fragmentos de código, notas Markdown y peticiones HTTP en archivos locales, con asistente opcional (nube o modelos locales) y servidor MCP',
    pt: 'Espaço de trabalho gratuito e de código aberto para trechos de código, notas Markdown e requisições HTTP em arquivos locais, com assistente opcional (nuvem ou modelos locais) e servidor MCP',
    ar: 'مساحة عمل مجانية مفتوحة المصدر لمقاطع الشيفرة وملاحظات Markdown وطلبات HTTP في ملفات محلية، مع مساعد اختياري لنماذج سحابية أو محلية وخادم MCP مدمج',
    ko: '코드 스니펫, Markdown 노트, HTTP 요청을 로컬 파일로 관리하는 무료 오픈소스 작업 공간. 클라우드·로컬 모델용 선택형 도우미와 내장 MCP 서버 제공',
  },
  reviewSlug: 'masscode-review',
  lastVerifiedDate: '2026-12-25',
}
