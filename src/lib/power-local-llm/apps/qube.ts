// Local AI App Directory — Qube (layer: desktop AI assistant with document Library)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/dagaza/Qube (README, LICENSE, CHANGELOG.md, docs/user/*,
// docs/privacy-policy.md, release v1.5.0), qubeapp.eu (pricing, privacy, terms, about, contact).
// HQ: the site says only "EU-based" (no country, no impressum) -> no flag.
// Pro is pay-what-you-want (suggested €19, vendor-billed); pricing page says tier gating is not active yet.
// Last upstream update: v1.5.0, published 2026-12-25 UTC (changelog date 2026-12-24) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'qube',
  name: 'Qube',
  categories: ['document-pdf-chat', 'general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'local', // inference and data local; web search / Live Sources are used on request or opt-in
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'both', // built-in GGUF engine, or an external OpenAI-compatible server
  license: 'MIT',
  price: 'freemium', // app free; Pro pay-what-you-want
  hardware: { ramGb: 16, vramGb: null, cpuOnly: true }, // docs/user/system-requirements.md
  stars: 8,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'qubeapp.eu',
  storeLinks: {
    web: 'https://www.qubeapp.eu/',
    github: 'https://github.com/dagaza/Qube',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.5.0 assets: Windows Setup.exe, macOS .dmg, Linux AppImage/.deb/.rpm; checked 2026-12-25',
  tagline: {
    en: 'Desktop assistant with local models, a document Library with cited answers and editable memory',
    de: 'Desktop-Assistent mit lokalen Modellen, Dokumentenbibliothek mit Quellenangaben und Gedächtnis',
    fr: 'Assistant de bureau avec modèles locaux, bibliothèque de documents citée et mémoire modifiable',
    es: 'Asistente de escritorio con modelos locales, biblioteca de documentos con citas y memoria editable',
    pt: 'Assistente de desktop com modelos locais, biblioteca de documentos com fontes e memória editável',
    ja: 'ローカルモデル、出典付きの文書ライブラリ、編集できるメモリを備えたデスクトップアシスタント',
    zh: '桌面助手：本地模型、带引用的文档资料库和可编辑记忆',
    ar: 'مساعد مكتبي بنماذج محلية ومكتبة مستندات مع ذكر المصادر وذاكرة قابلة للتحرير',
    ko: '로컬 모델, 출처를 표시하는 문서 라이브러리, 편집 가능한 메모리를 갖춘 데스크톱 어시스턴트',
  },
  reviewSlug: 'qube-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.5.0',
    versionSourceUrl: 'https://github.com/dagaza/Qube/releases/tag/v1.5.0',
  },
  // Comparison attributes: each value from the README, user docs and pricing page read 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true, builtInEngine: true, ollama: true, customEndpoint: true, mcp: true, fileChat: true, voice: true },
  verdict: 'Best for people who want a desktop app that answers from their own documents with citations; limited by a 16 GB RAM minimum and desktop-only use; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30', // GitHub release v1.6.1, read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/dagaza/Qube/releases/tag/v1.6.1',
}
