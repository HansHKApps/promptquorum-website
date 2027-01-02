// Local AI App Directory — Rechly Desktop (layer: offline invoicing app with optional local AI drafting; Finance)
// Added 2027-01-02. No maker outreach; no founder-review badge; not hands-on tested. Review: rechly-review.
// Facts read 2027-01-02 from rechly.de (/, /desktop, /impressum, /datenschutz), github.com/myaxyo/rechly_desktop (README, docs, ui/i18n.js,
//   release v1.15.0; GitHub API: AGPL-3.0, 5 stars, created 2026-10-24) and huggingface.co/jonprompter/rechly-v6-2b.
// Locality 'hybrid': local SQLite and Ollama; own OpenAI / Anthropic key is an opt-in.
// HQ: site imprint gives a German address (private, non-commercial project).
// README: offline storage alone does not establish GoBD or DSGVO compliance -> never claim compliance.
// Last upstream update: release v1.15.0 on 2027-01-01 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rechly',
  name: 'Rechly Desktop',
  categories: ['finance'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic', 'DATEV export', 'XRechnung', 'ZUGFeRD'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 5,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'rechly.de',
  storeLinks: { web: 'https://rechly.de/desktop', github: 'https://github.com/myaxyo/rechly_desktop' },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.15.0 (read 2027-01-02): Rechly-Desktop-Setup-win-x64.exe, Rechly-Desktop-mac-arm64.dmg, Rechly-Desktop-mac-x64.dmg.',
  hqCountry: 'DE',
  hqCountrySource: 'https://rechly.de/impressum',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0',
  pqReview: { date: '2027-01-02', version: '1.15.0', versionSourceUrl: 'https://github.com/myaxyo/rechly_desktop/releases/tag/v1.15.0' },
  menuLanguages: { codes: ['de', 'en'], sourceUrl: 'https://github.com/myaxyo/rechly_desktop/blob/main/ui/i18n.js', readDate: '2027-01-02' },
  smallestLlm: {
    basis: 'smallest-named',
    model: 'rechly-v6-2b (default, fine-tuned from Qwen3.5-2B)',
    paramSize: '2B',
    downloadSize: '2.0 GB',
    memoryNeed: '1.7 GB (in Ollama, per model card)',
    externalServers: ['Ollama'],
    sourceUrl: 'https://huggingface.co/jonprompter/rechly-v6-2b',
    readDate: '2027-01-02',
  },
  compare: { ollama: true, liveTrading: false },
  tagline: {
    en: 'Free open-source invoicing app with local data, XRechnung and ZUGFeRD export and optional local AI drafting',
    de: 'Kostenloses quelloffenes Rechnungsprogramm mit lokalen Daten, XRechnung- und ZUGFeRD-Export und optionalen lokalen KI-Entwürfen',
    fr: 'Logiciel de facturation gratuit et open source : données locales, export XRechnung et ZUGFeRD, brouillons par IA locale en option',
    ja: 'データを手元に保存し、XRechnungとZUGFeRDを出力できる無料のオープンソース請求書ソフト。ローカルAIの下書きは任意',
    zh: '免费开源开票软件：数据保存在本地，可导出 XRechnung 与 ZUGFeRD，可选本地 AI 起草',
    es: 'Programa de facturas gratuito y de código abierto con datos locales, exportación XRechnung y ZUGFeRD y borradores opcionales con IA local',
    pt: 'Programa de faturas gratuito e de código aberto com dados locais, exportação XRechnung e ZUGFeRD e rascunhos opcionais com IA local',
    ar: 'برنامج فواتير مجاني مفتوح المصدر ببيانات محلية وتصدير XRechnung وZUGFeRD ومسودات اختيارية بذكاء محلي',
    ko: '데이터를 로컬에 두고 XRechnung·ZUGFeRD를 내보내며 선택형 로컬 AI 초안을 지원하는 무료 오픈소스 청구서 앱',
  },
  reviewSlug: 'rechly-review',
  verdict: 'For freelancers writing German invoices who want a free program with local records; you stay responsible for correctness and retention.',
  lastVerifiedDate: '2027-01-02',
}
