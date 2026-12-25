// Local AI App Directory — Hermes One, formerly Hermes Desktop (layer: community desktop app for Hermes Agent)
// Added 2026-12-25 from the owner's app list; independent PromptQuorum entry, no maker outreach, no founder badge.
// Facts verified 2026-12-25 against github.com/fathah/hermes-desktop (README, release v0.8.0, lat.md, changelogs; MIT)
// and hermesone.org (home, download, privacy, terms, about). Not affiliated with Nous Research; separate from the hermes-agent tile.
// Freshness: v0.8.0 released 2026-12-14; default-branch code commits the same day -> NOT stale.
// HQ: unset — privacy policy, terms (governing law names no jurisdiction) and about page name no country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hermes-desktop',
  name: 'Hermes One',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local mode or remote Hermes API server; cloud providers optional
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp', 'OpenRouter', 'OpenAI', 'Anthropic'],
  engine: 'external', // no built-in model runner (README)
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // none stated for the app
  stars: 14718,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'hermesone.org',
  storeLinks: {
    web: 'https://hermesone.org',
    github: 'https://github.com/fathah/hermes-desktop',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.8.0 (2026-12-14) ships macOS .dmg (arm64, x64), Windows setup and portable .exe, Linux AppImage, .deb and .rpm; checked 2026-12-25',
  tagline: {
    en: 'Community desktop app for Hermes Agent, with local model servers or cloud providers',
    de: 'Community-Desktop-App für Hermes Agent mit lokalen Modellservern oder Cloud-Anbietern',
    fr: 'Application communautaire pour Hermes Agent, avec serveurs de modèles locaux ou cloud',
    ja: 'ローカルまたはクラウドのモデルで使える、Hermes Agent用の有志製デスクトップアプリ',
    zh: 'Hermes Agent 的社区桌面应用，可接本地模型服务器或云服务商',
    es: 'App comunitaria de escritorio para Hermes Agent, con modelos locales o en la nube',
    pt: 'App comunitário de desktop para o Hermes Agent, com modelos locais ou na nuvem',
    ar: 'تطبيق سطح مكتب مجتمعي لوكيل Hermes مع خوادم نماذج محلية أو مزوّدين سحابيين',
    ko: '로컬 모델 서버나 클라우드 제공업체와 쓰는 Hermes Agent용 커뮤니티 데스크톱 앱',
  },
  reviewSlug: 'hermes-desktop-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.8.0',
    versionSourceUrl: 'https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0',
  },
  // Comparison attributes: read in the README on 2026-12-25; a missing key = not stated there, never false.
  compare: { localLlm: true, memory: true, toolUse: true, codeExecution: true, webBrowsing: true },
  verdict: 'Best for people who want Hermes Agent without the command line; it is a community app, not from Nous Research, and its account sync and wallet features are not covered by its privacy page.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-14', // release v0.8.0 and default-branch commits
  lastUpstreamUpdateSource: 'https://github.com/fathah/hermes-desktop/releases/tag/v0.8.0',
}
