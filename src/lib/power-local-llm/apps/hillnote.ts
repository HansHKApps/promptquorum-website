// Local AI App Directory — Hillnote (layer: notes workspace with local AI; macOS, Windows, iPhone/iPad, Android)
// Added 2026-11-01 on request. Re-verified 2026-12-18 against: hillnote.com (download, desktop, mobile, pricing, privacy (updated
// 2026-12-16), terms, about, security, docs), colloqi.com/privacy and /terms (maker: Colloqi Consulting (OPC) Private Limited, Bengaluru, India), github.com/Rajathbail/hillnote (README
// only, no LICENSE file; latest release v0.46.0 of 2026-12-15: arm64 .dmg and .zip for Mac, Setup .exe for Windows), the iTunes lookup
// API (id6754959344: v0.33.86 of 2026-12-13, iOS 16.0+, seller Rajath Bail, free) and Google Play (v0.33.86, updated 2026-12-12).
// Pricing (USD): Free $0, Plus $20/year, Pro $200/year or $20/month, Team $100/month or $1,000/year incl. 20 members, then $5/member/month.
// LOCALITY = hybrid: notes are Markdown files on disk and local AI runs on-device; premium models, optional sync (AWS) and anonymous
// usage analytics (on by default, can be switched off) use the network. Not tested hands-on.
// LICENCE: the terms call the core application proprietary ("licensed, not sold"); only helper npm packages are MIT.
// Not found: minimum macOS version, an Intel Mac or Linux file in releases (the desktop page names Intel Macs), store in-app prices.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hillnote',
  name: 'Hillnote',
  categories: ['notes-integrations'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // Markdown files on disk + local AI (Ollama, Apple Intelligence, iOS offline models); premium cloud models and optional AWS sync are separate (pricing page, privacy policy)
  platforms: ['mac', 'win', 'ios', 'ipados', 'android'], // download page + store listings; no Linux or Intel Mac build found
  worksWith: ['Ollama', 'Apple Intelligence', 'Claude', 'ChatGPT', 'Gemini', 'Cursor', 'Codex'],
  engine: 'both', // Ollama is built in on the desktop (or uses a running system Ollama); downloadable on-device models on iPhone
  license: 'Proprietary', // hillnote.com/terms: the core application is licensed, not sold; checked 2026-12-18
  price: 'freemium', // Free $0; Plus $20/year; Pro $200/year or $20/month; Team $100/month or $1,000/year (hillnote.com/pricing, USD)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirement stated; local models depend on the machine, iOS offers an "Check eligibility" test
  stars: null, // the GitHub repo holds no source; its star count is not a measure of the product
  addedDate: '2026-11-01',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'hillnote.com',
  hqCountry: 'IN',
  hqCountrySource: 'https://colloqi.com/privacy', // Colloqi Consulting (OPC) Private Limited, registered office Bengaluru, India
  storeLinks: {
    appStore: 'https://apps.apple.com/app/hillnote/id6754959344',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.hilltask.mobile.android',
    web: 'https://hillnote.com',
    github: 'https://github.com/Rajathbail/hillnote',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.46.0 (2026-12-15) checked 2026-12-18: Hillnote-0.46.0-arm64.dmg, Hillnote-0.46.0-arm64-mac.zip, Hillnote-Setup-0.46.0.exe; App Store id6754959344 (free, iOS 16.0+, v0.33.86) and Google Play com.hilltask.mobile.android; double-click install, no terminal step',
  tagline: {
    en: 'Local-first Markdown notes workspace for Mac, Windows, iPhone and Android with on-device AI through Ollama and Apple Intelligence, optional cloud models and sync',
    de: 'Lokal-first-Notiz-Workspace in Markdown für Mac, Windows, iPhone und Android mit KI auf dem Gerät über Ollama und Apple Intelligence, optionalen Cloud-Modellen und Sync',
    fr: 'Espace de notes Markdown local d’abord pour Mac, Windows, iPhone et Android, avec IA sur l’appareil via Ollama et Apple Intelligence, modèles cloud et synchronisation en option',
    ja: 'Mac、Windows、iPhone、Android向けのローカルファーストなMarkdownノート環境。OllamaとApple Intelligenceによる端末内AI、任意のクラウドモデルと同期に対応',
    zh: '面向 Mac、Windows、iPhone 和 Android 的本地优先 Markdown 笔记工作区，通过 Ollama 和 Apple Intelligence 提供设备端 AI，云端模型与同步可选',
    es: 'Espacio de notas en Markdown con enfoque local para Mac, Windows, iPhone y Android, con IA en el dispositivo mediante Ollama y Apple Intelligence, y modelos en la nube y sincronización opcionales',
    pt: 'Espaço de notas em Markdown com foco local para Mac, Windows, iPhone e Android, com IA no aparelho via Ollama e Apple Intelligence, além de modelos na nuvem e sincronização opcionais',
    ar: 'مساحة عمل لملاحظات Markdown تحفظ البيانات محليًا أولًا لأجهزة Mac وWindows وiPhone وAndroid، مع ذكاء اصطناعي على الجهاز عبر Ollama وApple Intelligence ونماذج سحابية ومزامنة اختيارية',
    ko: 'Mac, Windows, iPhone, Android용 로컬 우선 Markdown 노트 작업 공간으로, Ollama와 Apple Intelligence를 통한 기기 내 AI와 선택형 클라우드 모델·동기화를 제공합니다',
  },
  // Comparison attributes (notes segment), read from hillnote.com/pricing and the App Store description on 2026-11-01, re-checked 2026-12-18: localLlm (Ollama,
  // Apple Intelligence, offline iOS models) and chatNotes ("Built-in chat reads your own files, edits them") are stated; semanticSearch is not — unset, never false.
  compare: { noteApp: 'Hillnote', localLlm: true, chatNotes: true },
  reviewSlug: 'hillnote-review',
  pqReview: {
    date: '2026-12-18',
    version: '0.46.0',
    versionSourceUrl: 'https://github.com/Rajathbail/hillnote/releases/tag/v0.46.0',
  },
  verdict: 'Best for note-takers who want plain Markdown files on their own disk with optional local AI and who accept a proprietary app with usage analytics on by default. PromptQuorum has not tested it hands-on.',
  lastVerifiedDate: '2026-12-18',
  lastUpstreamUpdate: '2026-12-15', // GitHub Releases v0.46.0 published 2026-12-15T05:45:33Z (App Store 2026-12-13, Google Play 2026-12-12), read 2026-12-18
  lastUpstreamUpdateSource: 'https://github.com/Rajathbail/hillnote/releases/tag/v0.46.0',
}
