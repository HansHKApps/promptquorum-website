// Local AI App Directory — Read Frog: browser translation extension for language learners (layer: browser extension)
// Added 2026-12-25. Facts verified 2026-12-25 against www.readfrog.app (installation, provider, pricing, privacy policy,
// about pages; llms-full.txt) and the GitHub repo mengxi-ream/read-frog (GPL-3.0, Releases, commits).
// Release v1.71.1 published 2026-12-24; newest commit 2026-12-25. Country from the About page ("Canada-based").
// No hands-on testing by PromptQuorum.
// Re-read 2027-01-01: release v1.72.3 (2026-12-31), commit 2027-01-01, privacy policy dated 2026-12-31.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'read-frog',
  name: 'Read Frog',
  categories: ['translation', 'tutors-learning'],
  interfaces: ['plugin'],
  locality: 'hybrid', // docs/installation: fresh install uses cloud Built-in AI or machine translation; local providers optional
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'GPL-3.0',
  price: 'freemium', // pricing page: Free, Pro US$49/year, Ultra US$129/year, read 2026-12-25
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 10785, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'readfrog.app',
  storeLinks: {
    github: 'https://github.com/mengxi-ream/read-frog',
    web: 'https://readfrog.app',
  },
  installEffort: 'hosted', // browser extension from the add-on store
  installEvidence: 'Chrome Web Store, Edge Add-ons and Firefox Add-ons listings linked from www.readfrog.app; release v1.72.3 (2026-12-31); checked 2027-01-01',
  tagline: {
    en: 'GPL-3.0 browser extension for in-page and subtitle translation; starts on cloud AI, with Ollama or LM Studio as options you set up',
    de: 'GPL-3.0-Erweiterung für Seiten- und Untertitelübersetzung; startet mit Cloud-KI, Ollama oder LM Studio richten Sie selbst ein',
    fr: 'Extension GPL-3.0 pour traduire pages et sous-titres ; démarre sur une IA cloud, Ollama ou LM Studio à configurer',
    ja: 'ページと字幕を翻訳するGPL-3.0拡張機能。初期はクラウドAIで、OllamaやLM Studioは自分で設定',
    zh: '翻译网页和字幕的 GPL-3.0 浏览器扩展；默认使用云端 AI，Ollama 或 LM Studio 需自行配置',
    es: 'Extensión GPL-3.0 para traducir páginas y subtítulos; arranca con IA en la nube y Ollama o LM Studio se configuran aparte',
    pt: 'Extensão GPL-3.0 para traduzir páginas e legendas; começa com IA na nuvem, Ollama ou LM Studio você configura',
    ar: 'إضافة GPL-3.0 لترجمة الصفحات والترجمات؛ تبدأ بذكاء سحابي ويمكنك إعداد Ollama أو LM Studio',
    ko: '페이지와 자막을 번역하는 GPL-3.0 확장. 기본은 클라우드 AI이며 Ollama나 LM Studio는 직접 설정',
  },
  compare: { localEngine: true, webPages: true, subtitles: true, ollama: true }, // docs, read 2026-12-25
  reviewSlug: 'read-frog-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.72.3',
    versionSourceUrl: 'https://github.com/mengxi-ream/read-frog/releases/latest',
  },
  verdict: 'For language learners who want in-page translation; it starts on cloud AI or machine translation, so local use needs setup, and analytics is on by default in Chrome and Edge.',
  hqCountry: 'CA',
  hqCountrySource: 'https://www.readfrog.app/en/about',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // newest commit (release v1.72.3 2026-12-31)
  lastUpstreamUpdateSource: 'https://github.com/mengxi-ream/read-frog/commits/main',
}
