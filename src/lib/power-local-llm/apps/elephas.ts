// Local AI App Directory — Elephas, document chat with citations for Mac and Windows.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: elephas.app home, about, pricing, terms-of-use, privacy, docs (release notes, local models).
// HQ: about page names Liberation Softwares LLP, Chennai, India; terms: laws of India, courts Bangalore.
// Last upstream update: release notes 1.0.2 dated 2026-10-26 (1.0.5 listed undated) -> not stale yet; turns quiet about late January 2027 without a newer dated release.
// Pricing (US$): Personal 19/mo or 180/yr, Professional 29/mo or 288/yr, Team 29/seat/mo or 288/yr; 7-day trial.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'elephas',
  name: 'Elephas',
  categories: ['document-pdf-chat'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['OpenAI', 'Anthropic', 'Google Gemini', 'OpenAI-compatible endpoints'],
  engine: 'both',
  license: 'Proprietary',
  price: 'paid',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['documents', 'chat'],
  url: 'elephas.app',
  storeLinks: {
    web: 'https://elephas.app',
  },
  installEffort: 'installer',
  installEvidence: 'elephas.app/downloads/Elephas-mac.dmg and Microsoft Store 9mv391fbl0ll; checked 2027-01-02 (not run)',
  exposesApi: false,
  tagline: {
    en: 'Ask your documents on Mac or Windows and get answers with page citations; optional local AI',
    de: 'Dokumente auf Mac oder Windows befragen, Antworten mit Seitenangabe; lokale KI wählbar',
    fr: 'Interrogez vos documents sur Mac ou Windows avec citations de page ; IA locale en option',
    es: 'Pregunta a tus documentos en Mac o Windows con citas de página; IA local opcional',
    pt: 'Pergunte aos seus documentos no Mac ou Windows com citações de página; IA local opcional',
    ja: 'MacとWindowsで文書に質問し、ページ引用付きの回答。ローカルAIも選択可',
    zh: '在 Mac 或 Windows 上向文档提问，回答附页码引用；可选本地 AI',
    ar: 'اسأل مستنداتك على Mac أو Windows بإجابات تذكر الصفحة، مع ذكاء محلي اختياري',
    ko: 'Mac·Windows에서 문서에 질문하고 페이지 인용 답변을 받기. 로컬 AI 선택 가능',
  },
  reviewSlug: 'elephas-review',
  pqReview: { date: '2027-01-02', version: '1.0.5', versionSourceUrl: 'https://elephas.app/docs/resources/release-notes' },
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true, dockerDeploy: false },
  verdict: 'Best for people who want cited answers from their own files in a ready-made paid app; the default mode uses the maker’s cloud, so select Local AI if files must stay on the computer.',
  smallestLlm: { basis: 'smallest-named', model: 'Qwen 2B', paramSize: '2B', downloadSize: '1.2 GB', sourceUrl: 'https://elephas.app/docs/ai-options/choose-a-local-model', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-10-26',
  lastUpstreamUpdateSource: 'https://elephas.app/docs/resources/release-notes',
  hqCountry: 'IN',
  hqCountrySource: 'https://elephas.app/about',
}
