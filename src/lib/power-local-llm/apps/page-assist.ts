// Local AI App Directory — Page Assist (layer: webui)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'page-assist',
  name: 'Page Assist',
  categories: ['browser-sidebars', 'general-chat-clients'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['web'],
  worksWith: ['Ollama', 'OpenAI API', 'LM Studio'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // per github.com/n4ze3m/page-assist README: a Chrome/Firefox browser extension and sidebar UI that talks to a separately-installed backend (Ollama or any OpenAI-compatible endpoint) — the extension itself never runs inference, so it needs no GPU of its own — verified 2026-09-13
  stars: 8394, // GitHub API 2026-12-23
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['chat'],
  url: 'github.com/n4ze3m/page-assist',
  tagline: {
    en: 'Browser sidebar AI for Chrome and Firefox',
    de: 'Browser-Sidebar-KI für Chrome und Firefox',
    fr: 'IA en barre latérale navigateur pour Chrome et Firefox',
    ja: 'ChromeとFirefox向けブラウザサイドバーAI',
    zh: 'Chrome和Firefox的浏览器侧边栏AI',
    es: 'IA en barra lateral del navegador para Chrome y Firefox',
    pt: 'IA na barra lateral do navegador para Chrome e Firefox',
    ar: 'ذكاء اصطناعي في شريط جانبي للمتصفح لـChrome وFirefox',
    ko: 'Chrome 및 Firefox용 브라우저 사이드바 AI',
  },
  reviewSlug: 'page-assist-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-12-23', version: 'v1.5.97', versionSourceUrl: 'https://github.com/n4ze3m/page-assist/releases/tag/v1.5.97' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { ollama: true, customEndpoint: true, fullBrowser: false },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-20', // GitHub API (latest release v1.5.97 on 2026-12-20), read 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/n4ze3m/page-assist',
}
