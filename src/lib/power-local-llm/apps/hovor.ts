// Local AI App Directory — Hovor (layer: dictation app / voice keyboard with optional on-device speech models)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against hovor.app (home, /mac-dictation-offline, /iphone-voice-keyboard, /privacy "Last updated: December 2026",
// /terms, on-device model articles) and the App Store listing id6760344624 (version 2.6.18, 2026-12-16; seller Kyrylo Holovchenko).
// In-app prices read 2026-12-25 per storefront (Monthly / Yearly / Local Unlock / BYOK / Bundle):
// US $11.99/$89.99/$49.99/$24.99/$69.99 · DE 10,49/80,99/48,49/23,99/63,99 € · FR 10,49/81,99/49,49/24,49/65,99 € · ES 8,89/67,99/40,99/20,49/53,99 €
// BR R$36,90/274,90/137,90/68,90/229,90 · JP ¥1,300/10,300/5,000/2,700/7,500 · KR ￦11,000/89,000/47,500/27,000/68,000.
// Website prices: $4.99/$33.99/$19.99/$9.99/$26.99. HQ: maker's own "Made in Ukraine" line on the product pages; privacy policy names no company country.
// Last upstream update 2026-12-16 (App Store version date). Stale warning: off. No Mac or Windows version number is published on the pages read.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hovor',
  name: 'Hovor',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // cloud transcription is the default; on-device Parakeet/Whisper is optional, and text clean-up uses the cloud unless turned off (privacy policy)
  platforms: ['mac', 'win', 'ios', 'ipados'], // Windows is a beta; Intel Mac build is legacy
  worksWith: ['Parakeet', 'Whisper', 'OpenAI API', 'Anthropic API', 'Ollama', 'LM Studio', 'vLLM'], // bring-your-own-key endpoints named on the home page
  engine: 'builtin',
  license: 'Closed source',
  price: 'freemium', // 2,000 words/week free; Pro subscription or one-time unlocks
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'hovor.app',
  storeLinks: {
    web: 'https://hovor.app',
    appStore: 'https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624',
  },
  hqCountry: 'UA',
  hqCountrySource: 'https://hovor.app/mac-dictation-offline',
  installEffort: 'installer',
  installEvidence: 'hovor.app links Hovor-AppleSilicon.dmg, a legacy Intel DMG, a Windows beta download and the App Store listing (2.6.18, 2026-12-16); checked 2026-12-25 (account sign-in required)',
  tagline: {
    en: 'Dictation app for Mac and iPhone (Windows in beta) with optional on-device speech models; cloud by default; free up to 2,000 words a week',
    de: 'Diktier-App für Mac und iPhone (Windows Beta) mit optionalen Sprachmodellen auf dem Gerät; standardmäßig Cloud; bis 2.000 Wörter pro Woche frei',
    fr: 'Dictée pour Mac et iPhone (Windows en bêta) avec modèles vocaux sur l’appareil en option ; cloud par défaut ; 2 000 mots gratuits par semaine',
    ja: 'Mac・iPhone向け音声入力アプリ（Windowsはベータ）。端末内の音声モデルは任意で、初期設定はクラウド。週2,000語まで無料',
    zh: 'Mac 和 iPhone 听写应用（Windows 测试版），可选设备端语音模型；默认走云端；每周 2,000 词免费',
    es: 'App de dictado para Mac y iPhone (Windows en beta) con modelos de voz en el dispositivo opcionales; nube por defecto; 2.000 palabras gratis por semana',
    pt: 'App de ditado para Mac e iPhone (Windows em beta) com modelos de voz no aparelho opcionais; nuvem por padrão; 2.000 palavras grátis por semana',
    ar: 'تطبيق إملاء لأجهزة Mac وiPhone (وWindows بنسخة تجريبية) مع نماذج صوتية اختيارية على الجهاز؛ السحابة هي الوضع الافتراضي؛ 2,000 كلمة مجانية أسبوعياً',
    ko: 'Mac·iPhone용 받아쓰기 앱(Windows 베타). 기기 내 음성 모델은 선택 사항이며 기본은 클라우드, 주 2,000단어 무료',
  },
  reviewSlug: 'hovor-review',
  // Comparison attributes from the product pages and App Store listing, 2026-12-25; a missing key = not stated there, never false.
  compare: { speakerLabels: true },
  pqReview: {
    date: '2026-12-25',
    version: '2.6.18',
    versionSourceUrl: 'https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624',
  },
  verdict: 'Best for people who dictate in several languages, including Ukrainian, on Mac or iPhone and want the option to keep audio on the device; limited by cloud transcription as the default, cloud text clean-up unless turned off, a required account, closed source, and US App Store in-app prices above the website prices when checked.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16', // App Store version 2.6.18, read 2026-12-25
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/hovor-voice-to-text-keyboard/id6760344624',
}
