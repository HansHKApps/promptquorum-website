// Local AI App Directory — NativeMind (layer: browser extension for Chrome and Firefox; models run through Ollama, LM Studio or an in-browser WebLLM trial).
// Added 2026-12-22 from the owner's list (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-22: nativemind.app (home, /privacy dated 2025-06-05, /blog/tutorial/ollama-setup), github.com/NativeMindBrowser/NativeMindExtension
// (README, LICENSE, SECURITY.md, CHANGELOG.md, wxt.config.ts, utils/search.ts, GitHub API, Releases), Chrome Web Store listing and Firefox Add-ons API record.
// Notes:
// - License: AGPL-3.0 (README, GitHub API; Firefox Add-ons lists AGPL-3.0-only).
// - Price: free (website: "100% Free", no sign-up).
// - locality = local: the README and the privacy policy describe local inference only (Ollama, LM Studio per CHANGELOG/source, WebLLM trial in the browser);
//   the maker says no data goes to its servers. Web search opens a Google results page in a tab (utils/search.ts) — noted in the review.
// - Platforms: README says Chrome, Firefox, Brave, Edge "across all platforms"; its Edge badge says "Coming Soon"; listings found only for Chrome and Firefox.
// - Version: v1.12.4 (GitHub release published 2026-03-23). Chrome Web Store and Firefox Add-ons still showed 1.12.3 (updated 2026-03-09) on 2026-12-22.
// - HQ flag: NOT set. The website footer names SUPERMIND PTE. LIMITED, the privacy policy names no address, country or governing law, and no terms/imprint page was found.
// - Compare (autonomous-agents segment): localLlm + ollama (README), webBrowsing (README: search the web from the browser; Agent mode). Others not stated -> unset.
// Last upstream update: 2026-03-23 (GitHub pushed_at and release v1.12.4) -> more than 180 days before 2026-12-22 = 'dead' tier: grey tile + "likely a dead project" banner;
// the review carries the matching warning at the top in all 9 locales.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nativemind',
  name: 'NativeMind',
  categories: ['browser-sidebars', 'computer-browser-agents'],
  interfaces: ['plugin'],
  locality: 'local', // the maker says processing runs on your device through Ollama (or an in-browser WebLLM trial); no data goes to its servers
  platforms: ['mac', 'win', 'linux'], // desktop browsers; README says full feature compatibility across all platforms
  worksWith: ['Ollama', 'LM Studio', 'WebLLM', 'Chrome', 'Firefox'],
  engine: 'external', // inference by a separate local server (Ollama / LM Studio); the in-browser WebLLM option is a small trial model
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // depends on the local model; maker setup guide cites 16 GB RAM minimum for its macOS example
  stars: 1139, // github.com/NativeMindBrowser/NativeMindExtension, GitHub API 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'nativemind.app',
  storeLinks: {
    github: 'https://github.com/NativeMindBrowser/NativeMindExtension',
    web: 'https://nativemind.app',
  },
  installEffort: 'hosted',
  installEvidence: 'On 2026-12-22 the README and nativemind.app pointed to a Chrome Web Store listing (version 1.12.3, updated 2026-03-09) and a Firefox Add-ons listing (version 1.12.3); GitHub release v1.12.4 ships Chrome and Firefox zip files. A local model needs a separate Ollama install (or the small WebLLM trial model).',
  tagline: {
    en: 'Open-source browser extension for Chrome and Firefox that chats about pages, PDFs and images with models you run in Ollama; no update since March 2026.',
    de: 'Quelloffene Browser-Erweiterung für Chrome und Firefox, die mit in Ollama laufenden Modellen über Seiten, PDFs und Bilder chattet; seit März 2026 kein Update.',
    fr: 'Extension de navigateur open source pour Chrome et Firefox qui dialogue sur des pages, PDF et images avec des modèles exécutés dans Ollama ; aucune mise à jour depuis mars 2026.',
    ja: 'ChromeとFirefox向けのオープンソースの拡張機能。Ollamaで動かすモデルでページ、PDF、画像について会話できます。2026年3月以降、更新はありません。',
    zh: '适用于 Chrome 和 Firefox 的开源浏览器扩展，用 Ollama 运行的模型与网页、PDF 和图片对话；自 2026 年 3 月起无更新。',
    es: 'Extensión de navegador de código abierto para Chrome y Firefox que conversa sobre páginas, PDF e imágenes con modelos que ejecutas en Ollama; sin actualizaciones desde marzo de 2026.',
    pt: 'Extensão de navegador de código aberto para Chrome e Firefox que conversa sobre páginas, PDFs e imagens com modelos executados no Ollama; sem atualização desde março de 2026.',
    ar: 'إضافة متصفح مفتوحة المصدر لـ Chrome وFirefox تتحدث عن الصفحات وملفات PDF والصور بنماذج تشغّلها في Ollama؛ لا تحديث منذ مارس 2026.',
    ko: 'Ollama에서 실행하는 모델로 웹페이지, PDF, 이미지에 대해 대화하는 Chrome·Firefox용 오픈소스 확장 프로그램입니다. 2026년 3월 이후 업데이트가 없습니다.',
  },
  compare: { localLlm: true, ollama: true, webBrowsing: true, fullBrowser: false, pageChat: true }, // verified against the README on 2026-12-22; missing key = not stated, never false
  reviewSlug: 'nativemind-review',
  pqReview: {
    date: '2026-12-22',
    version: 'v1.12.4',
    versionSourceUrl: 'https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4',
  },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-03-23', // GitHub release v1.12.4 and pushed_at 2026-03-23T06:24:56Z (API), read 2026-12-22; Chrome and Firefox listings show 1.12.3 from 2026-03-09
  lastUpstreamUpdateSource: 'https://github.com/NativeMindBrowser/NativeMindExtension/releases/tag/v1.12.4',
}
