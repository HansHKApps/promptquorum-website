// Local AI App Directory — VoiceTypr (layer: Mac and Windows dictation, local Whisper/Parakeet models by default, AGPL-3.0 source, one-time price).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: voicetypr-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/ideaplexa/voicetypr (README, LICENSE, GitHub API, Releases v2.1.0 on 2026-12-15, commits),
// voicetypr.com (home, pricing, privacy policy updated 2026-12-04, terms updated 2026-11-18).
// Notes:
// - Pasted shortlist facts are stale; GitHub API 2026-12-22: AGPL-3.0, 744 stars, v2.1.0 (Mac Apple Silicon + Intel, Windows x64), Microsoft Store listing per README.
// - Price: $39 / 1 device, $69 / 2 devices, $99 / 4 devices, one time; 7-day free trial, no card (voicetypr.com home + terms, 2026-12-22).
// - Local transcription is the default; cloud speech-to-text (Soniox, OpenAI, Groq, Deepgram, Cohere) and AI formatting are optional. Built-in Polish
//   (on for new installs) sends transcript text to Cloudflare Workers AI; crash reporting (GlitchTip) and usage analytics (PostHog EU) are ON by default, can be switched off.
// - Not "no telemetry": the review says so. HQ: terms name Ideaplexa LLC and Wyoming governing law / Sheridan County courts -> US.
// Last upstream update: 2026-12-22 (last commit; release 2.1.0 on 2026-12-15) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voicetypr',
  name: 'VoiceTypr',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local Whisper/Parakeet transcription by default; cloud speech-to-text and AI formatting are opt-in; built-in Polish and licence checks use the network
  platforms: ['mac', 'win'],
  worksWith: ['Whisper', 'Parakeet', 'Claude Code', 'Cursor'],
  engine: 'builtin',
  license: 'AGPL-3.0',
  price: 'paid', // $39 (1 device), $69 (2), $99 (4), one time; 7-day trial (voicetypr.com, 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 744, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'voicetypr.com',
  storeLinks: {
    web: 'https://voicetypr.com',
    github: 'https://github.com/ideaplexa/voicetypr',
  },
  installEffort: 'installer',
  installEvidence: 'Signed and notarized DMG (Apple Silicon and Intel) and x64 setup.exe on the GitHub release v2.1.0; Windows also via Microsoft Store (README). Needs macOS 14+ or 64-bit Windows 10 build 19041+. Checked 2026-12-22.',
  compare: { languages: 99, realtime: true, cpuUsable: true }, // voicetypr.com home ("99 languages"), README/release notes (live words for supported engines; Windows CPU path on every supported PC) 2026-12-22
  hqCountry: 'US',
  hqCountrySource: 'https://voicetypr.com/terms',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/ideaplexa/voicetypr/commits/main',
  pqReview: { date: '2026-12-22', version: '2.1.0', versionSourceUrl: 'https://github.com/ideaplexa/voicetypr/releases' },
  tagline: {
    en: 'Mac and Windows dictation app with local Whisper and Parakeet models, AGPL-3.0 source and a one-time price; cloud options are opt-in',
    de: 'Diktier-App für Mac und Windows mit lokalen Whisper- und Parakeet-Modellen, AGPL-3.0-Quellcode und Einmalpreis; Cloud-Optionen sind optional',
    fr: 'Appli de dictée Mac et Windows avec modèles Whisper et Parakeet locaux, code AGPL-3.0 et prix unique ; options cloud facultatives',
    ja: 'ローカルのWhisper・Parakeetモデルを使うMac・Windows用音声入力アプリ。ソースはAGPL-3.0、買い切り価格。クラウドは任意です',
    zh: '适用于 Mac 和 Windows 的听写应用，默认使用本地 Whisper 与 Parakeet 模型，源码 AGPL-3.0，一次性买断；云端选项需自行开启',
    es: 'App de dictado para Mac y Windows con modelos Whisper y Parakeet locales, código AGPL-3.0 y pago único; las opciones en la nube son opcionales',
    pt: 'App de ditado para Mac e Windows com modelos Whisper e Parakeet locais, código AGPL-3.0 e preço único; as opções na nuvem são opcionais',
    ar: 'تطبيق إملاء لماك وويندوز بنماذج Whisper وParakeet محلية وشيفرة AGPL-3.0 وسعر لمرة واحدة؛ خيارات السحابة اختيارية',
    ko: '로컬 Whisper·Parakeet 모델을 쓰는 Mac·Windows 받아쓰기 앱. 소스는 AGPL-3.0, 1회 결제이며 클라우드 옵션은 선택입니다',
  },
  reviewSlug: 'voicetypr-review',
  lastVerifiedDate: '2026-12-22',
}
