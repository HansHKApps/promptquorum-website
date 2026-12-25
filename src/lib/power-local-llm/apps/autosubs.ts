// Local AI App Directory — AutoSubs (layer: on-device subtitle generator)
// Added 2026-12-25 from the owner's app list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against tom-moroney.com/auto-subs (robots.txt allows all) and github.com/tmoroney/auto-subs
// (README, LICENSE MIT, releases, commits, v3.11.0 source). No privacy policy or imprint found -> hqCountry left unset.
// Last upstream update: 2026-12-13 (commit on main); latest release v3.11.0 (2026-09-29) -> NOT stale.
// Translation other than Whisper->English and Canary-native goes to Google Translate (languages.ts, translation_client.rs) -> locality 'hybrid'.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'autosubs',
  name: 'AutoSubs',
  categories: ['speech-to-text', 'subtitles-dubbing'],
  interfaces: ['desktop', 'cli', 'plugin'],
  locality: 'hybrid', // transcription on device; most translation routes use Google Translate
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT', // app code; optional MMS aligner weights are CC BY-NC 4.0
  price: 'free',
  hardware: null,
  stars: 4700,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'tom-moroney.com/auto-subs',
  storeLinks: {
    web: 'https://tom-moroney.com/auto-subs/',
    github: 'https://github.com/tmoroney/auto-subs',
  },
  installEffort: 'installer',
  installEvidence: 'Release v3.11.0 assets: AutoSubs-Mac-ARM.pkg, AutoSubs-Mac-Intel.pkg, AutoSubs-windows-x86_64.exe, Linux .deb and .rpm; README also lists the Homebrew cask auto-subs; checked 2026-12-25',
  tagline: {
    en: 'Free MIT subtitle generator that transcribes on your computer and links to Resolve, Premiere Pro and After Effects; many translations use Google',
    de: 'Kostenloser MIT-Untertitelgenerator mit Transkription auf dem Rechner und Anbindung an Resolve, Premiere Pro und After Effects; viele Übersetzungen über Google',
    fr: 'Générateur de sous-titres MIT gratuit, transcription sur votre ordinateur, lié à Resolve, Premiere Pro et After Effects ; beaucoup de traductions via Google',
    es: 'Generador MIT gratuito de subtítulos que transcribe en tu equipo y conecta con Resolve, Premiere Pro y After Effects; muchas traducciones usan Google',
    pt: 'Gerador MIT gratuito de legendas que transcreve no computador e se liga ao Resolve, Premiere Pro e After Effects; muitas traduções usam o Google',
    ja: '手元で文字起こしし、Resolve・Premiere Pro・After Effectsと連携する無料のMIT字幕生成アプリ。翻訳の多くはGoogleを使用',
    zh: '免费的 MIT 字幕生成工具，在本机转写，可对接 Resolve、Premiere Pro 和 After Effects；许多翻译使用 Google',
    ar: 'مولّد ترجمات مجاني برخصة MIT يفرّغ على حاسوبك ويرتبط بـ Resolve وPremiere Pro وAfter Effects؛ وكثير من الترجمات عبر Google',
    ko: '내 컴퓨터에서 받아쓰고 Resolve, Premiere Pro, After Effects와 연동하는 무료 MIT 자막 생성기. 번역 대부분은 Google 사용',
  },
  reviewSlug: 'autosubs-review',
  pqReview: {
    date: '2026-12-25',
    version: '3.11.0',
    versionSourceUrl: 'https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0',
  },
  compare: {
    languages: 1600,
    speakerLabels: true,
    cpuUsable: true,
  },
  verdict: 'Best for video editors who want local transcription sent straight into Resolve or Adobe tools; limited by translation, which for most target languages goes to Google Translate.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/tmoroney/auto-subs/commits/main',
}
