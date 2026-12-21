// Local AI App Directory — VoiceInk (layer: Mac dictation with local speech models, GPL-3.0 source, one-time price).
// Added 2026-12-21 from the owner's request (not hands-on tested). Review: voiceink-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-21: github.com/Beingpax/VoiceInk (README, LICENSE, GitHub API, Releases v2.30 on 2026-12-08),
// tryvoiceink.com (home, pricing, FAQ, terms, privacy, iOS page), iTunes lookup id6751431158 (iOS app v1.43, seller Prakash Joshi, 2026-12-09).
// Notes:
// - Pasted shortlist said "MIT, 7,133 stars": stale; the LICENSE is GPL-3.0 (terms: GPL-3.0 source + commercial EULA for the compiled app) and the repo has 7,430 stars (GitHub API 2026-12-21).
// - The README claims "100% offline" and "99% accuracy"; not repeated in the review. Cloud transcription and AI enhancement are optional and BYO key.
// - iPhone/iPad app is a separate App Store app (free during beta, one-time purchase later per tryvoiceink.com/ios); Mac licence does not cover it.
// - HQ: privacy policy and terms name no country and no company address ("Made by Pax"); flag left unset, ask the owner.
// Last upstream update: 2026-12-21 (repository push; release v2.30 on 2026-12-08) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voiceink',
  name: 'VoiceInk',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local Whisper/Parakeet/SenseVoice models by default; cloud transcription and AI enhancement are opt-in with the user's own key
  platforms: ['mac'],
  worksWith: ['Claude Code', 'Cursor', 'Whisper', 'Parakeet'],
  engine: 'builtin',
  license: 'GPL-3.0 (source); compiled app under commercial licence',
  price: 'paid', // $25 (1 Mac), $39 (2), $49 (3), $159 (10), one time; 7-day trial (tryvoiceink.com, 2026-12-21)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 7430, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['audio'],
  url: 'tryvoiceink.com',
  storeLinks: {
    web: 'https://tryvoiceink.com',
    github: 'https://github.com/Beingpax/VoiceInk',
  },
  installEffort: 'installer',
  installEvidence: 'Signed DMG from tryvoiceink.com (GitHub release v2.30 carries VoiceInk.dmg) or `brew install --cask voiceink`; requires macOS 15 or later. Checked 2026-12-21.',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/Beingpax/VoiceInk/commits/main',
  pqReview: { date: '2026-12-21', version: '2.30', versionSourceUrl: 'https://github.com/Beingpax/VoiceInk/releases' },
  tagline: {
    en: 'Mac dictation app with local speech models (Whisper, Parakeet), GPL-3.0 source and a one-time price; the iPhone app is separate',
    de: 'Mac-Diktier-App mit lokalen Sprachmodellen (Whisper, Parakeet), GPL-3.0-Quellcode und Einmalpreis; die iPhone-App ist separat',
    fr: 'Appli de dictée Mac avec modèles vocaux locaux (Whisper, Parakeet), code GPL-3.0 et prix unique ; l’appli iPhone est distincte',
    ja: 'ローカル音声モデル（Whisper、Parakeet）を使うMac用音声入力アプリ。ソースはGPL-3.0、買い切り価格。iPhone版は別アプリです',
    zh: '使用本地语音模型（Whisper、Parakeet）的 Mac 听写应用，源码 GPL-3.0，一次性买断；iPhone 版为独立应用',
    es: 'App de dictado para Mac con modelos de voz locales (Whisper, Parakeet), código GPL-3.0 y pago único; la app de iPhone es aparte',
    pt: 'App de ditado para Mac com modelos de voz locais (Whisper, Parakeet), código GPL-3.0 e preço único; o app de iPhone é separado',
    ar: 'تطبيق إملاء لماك بنماذج صوتية محلية (Whisper وParakeet) وشيفرة GPL-3.0 وسعر لمرة واحدة؛ تطبيق iPhone منفصل',
    ko: '로컬 음성 모델(Whisper, Parakeet)을 쓰는 Mac 받아쓰기 앱. 소스는 GPL-3.0, 1회 결제이며 iPhone 앱은 별도입니다',
  },
  reviewSlug: 'voiceink-review',
  lastVerifiedDate: '2026-12-21',
}
