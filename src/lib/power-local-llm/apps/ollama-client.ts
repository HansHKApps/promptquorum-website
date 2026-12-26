// Local AI App Directory — Ollama Client (free MIT browser extension for Chrome, Edge, Brave and Firefox that chats with local models from Ollama, LM Studio and llama.cpp).
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: ollamaclient.in (home, legal/privacy-policy; robots.txt allows all), github.com/Shishir435/ollama-client (README, releases, commits).
// HQ: no flag (not clear). The privacy policy names no company, address or country; no impressum found.
// Last upstream update: 2026-12-22 (stable release 0.15.5; a 0.16.0-rc.1 pre-release followed on 2026-12-25) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ollama-client',
  name: 'Ollama Client',
  categories: ['browser-sidebars'],
  interfaces: ['plugin'],
  locality: 'local', // local providers keep everything on the machine (README, privacy policy); remote and Anthropic endpoints are optional custom providers
  platforms: ['mac', 'win', 'linux'], // browser extension: Chrome, Edge, Brave (Chrome Web Store) and Firefox
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'LocalAI', 'KoboldCPP', 'OpenAI-compatible', 'Anthropic'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // MIT; the site lists no price
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 75, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'www.ollamaclient.in',
  storeLinks: {
    web: 'https://www.ollamaclient.in',
    github: 'https://github.com/Shishir435/ollama-client',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: README says install from the Chrome Web Store (Chrome, Edge, Brave) or Firefox Add-ons; the optional olc helper (Node.js 22.12+) is installed with a curl or PowerShell one-liner; release 0.15.5 published 2026-12-22',
  tagline: {
    en: 'Free MIT browser extension for Chrome, Edge, Brave and Firefox that chats with local models from Ollama, LM Studio or llama.cpp, with files, RAG and optional web search',
    de: 'Kostenlose MIT-Browser-Erweiterung für Chrome, Edge, Brave und Firefox, die mit lokalen Modellen von Ollama, LM Studio oder llama.cpp chattet, mit Dateien, RAG und optionaler Websuche',
    fr: 'Extension de navigateur MIT gratuite pour Chrome, Edge, Brave et Firefox qui discute avec des modèles locaux d’Ollama, LM Studio ou llama.cpp, avec fichiers, RAG et recherche web facultative',
    es: 'Extensión de navegador MIT gratuita para Chrome, Edge, Brave y Firefox que chatea con modelos locales de Ollama, LM Studio o llama.cpp, con archivos, RAG y búsqueda web opcional',
    pt: 'Extensão de navegador MIT gratuita para Chrome, Edge, Brave e Firefox que conversa com modelos locais do Ollama, LM Studio ou llama.cpp, com arquivos, RAG e pesquisa na web opcional',
    ja: 'Chrome、Edge、Brave、Firefox向けの無料MIT拡張機能。Ollama・LM Studio・llama.cppのローカルモデルとチャットし、ファイル、RAG、任意のウェブ検索に対応',
    zh: '适用于 Chrome、Edge、Brave 和 Firefox 的免费 MIT 扩展，可与 Ollama、LM Studio 或 llama.cpp 的本地模型聊天，支持文件、RAG 和可选网页搜索',
    ar: 'إضافة مجانية بترخيص MIT لـ Chrome وEdge وBrave وFirefox تدردش مع نماذج محلية من Ollama أو LM Studio أو llama.cpp مع ملفات وRAG وبحث ويب اختياري',
    ko: 'Chrome, Edge, Brave, Firefox용 무료 MIT 확장. Ollama·LM Studio·llama.cpp의 로컬 모델과 대화하며 파일, RAG, 선택형 웹 검색을 지원',
  },
  reviewSlug: 'ollama-client-review',
  pqReview: { date: '2026-12-25', version: '0.15.5', versionSourceUrl: 'https://github.com/Shishir435/ollama-client/releases/tag/0.15.5' },
  verdict: 'Best for Ollama, LM Studio and llama.cpp users who want a full chat client with files and branches in the browser; read the olc install script first and keep the endpoint local if privacy matters.',
  compare: { fullBrowser: false, ollama: true, customEndpoint: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/Shishir435/ollama-client/releases/tag/0.15.5',
}
