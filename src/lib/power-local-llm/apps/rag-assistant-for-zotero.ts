// Local AI App Directory — RAG Assistant for Zotero (Quiet Signals Lab).
// Added 2026-12-25. No maker outreach; no founder badge.
// Facts read 2026-12-25 from quietsignalslab.com/rag-assistant/, quietsignalslab.com/privacy/ (controller: sole
// proprietorship registered in the Netherlands), the GitHub README, docs/TECHNICAL_DETAILS.md and release v0.8.0.
// Note: the website says macOS 11 or later, the README says macOS 13 or later. No hands-on testing.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rag-assistant-for-zotero',
  name: 'RAG Assistant for Zotero',
  categories: ['document-pdf-chat', 'local-search'],
  interfaces: ['desktop'],
  locality: 'hybrid', // indexing and search run on the device; chat model is optional, local (Ollama, LM Studio) or a cloud provider with your own key
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Zotero', 'Ollama', 'LM Studio', 'OpenAI API', 'Anthropic', 'Google', 'Mistral', 'Groq', 'OpenRouter'],
  engine: 'external', // bundles embedding and reranking models; the chat model comes from Ollama, LM Studio or a cloud provider
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no minimum RAM or disk stated
  stars: 164, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'quietsignalslab.com/rag-assistant',
  storeLinks: {
    web: 'https://quietsignalslab.com/rag-assistant/',
    github: 'https://github.com/Quiet-Signals-Lab/RAG-Assistant-for-Zotero',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.8.0 assets: RAG.Assistant-0.8.0-mac-arm64.dmg, -win-x64.exe, -linux-amd64.deb; README also lists Homebrew cask and winget (checked 2026-12-25)',
  hqCountry: 'NL',
  hqCountrySource: 'https://quietsignalslab.com/privacy/',
  tagline: {
    en: 'Desktop app that searches the PDFs in your Zotero library by meaning and keyword, with page-level passages and an optional local model',
    de: 'Desktop-App, die PDFs Ihrer Zotero-Bibliothek nach Bedeutung und Stichwort durchsucht, mit Passagen samt Seitenzahl und optionalem lokalem Modell',
    fr: 'Application de bureau qui cherche dans les PDF de votre bibliothèque Zotero par le sens et les mots-clés, avec passages paginés et modèle local facultatif',
    ja: 'ZoteroのPDFを意味とキーワードで検索し、ページ番号つきの抜粋を示すデスクトップアプリ。ローカルモデルは任意',
    zh: '按语义和关键词检索 Zotero 文库中 PDF 的桌面应用，给出带页码的段落，本地模型可选',
    es: 'App de escritorio que busca en los PDF de tu biblioteca de Zotero por significado y palabras clave, con pasajes por página y modelo local opcional',
    pt: 'App de desktop que busca nos PDFs da sua biblioteca do Zotero por significado e palavras-chave, com trechos por página e modelo local opcional',
    ar: 'تطبيق مكتبي يبحث في ملفات PDF بمكتبة Zotero بالمعنى والكلمات المفتاحية مع مقاطع محددة الصفحات ونموذج محلي اختياري',
    ko: 'Zotero 서재의 PDF를 의미와 키워드로 검색해 페이지별 구절을 보여주는 데스크톱 앱. 로컬 모델은 선택 사항',
  },
  reviewSlug: 'rag-assistant-for-zotero-review',
  pqReview: { date: '2026-12-25', version: '0.8.0', versionSourceUrl: 'https://github.com/Quiet-Signals-Lab/RAG-Assistant-for-Zotero/releases/tag/v0.8.0' },
  compare: { localLlm: true, citations: true, desktopApp: true },
  verdict: 'Best for Zotero users who want page-level evidence from their own PDF library with an optional local model; limited because scanned PDFs without OCR are not indexed, the Windows installer is not code-signed and no independent quality measurement was found.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15',
  lastUpstreamUpdateSource: 'https://github.com/Quiet-Signals-Lab/RAG-Assistant-for-Zotero/releases/tag/v0.8.0',
}
