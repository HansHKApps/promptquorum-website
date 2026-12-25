// Local AI App Directory — Talk DAT! by Knight AI+AV (layer: desktop dictation)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against talkdat.app (download, pricing, help, privacy and terms of 2026-11-18, security, changelog),
// github.com/KNIGHT-AI-AV/talk-dat-releases (binary-only; v0.4.202-beta published 2026-12-23) and Microsoft Store 9NF64GDNBPF5.
// Proprietary since 0.4.181. HQ from terms.html (Knight AI+AV LLC, Sacramento, California).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'talk-dat',
  name: 'Talk DAT!',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // desktop app runs speech models on the computer; web voice trial is not the app
  platforms: ['win', 'mac'],
  worksWith: ['Parakeet', 'Whisper', 'Ollama'],
  engine: 'builtin',
  license: 'Closed source',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null, // no public source repository
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'talkdat.app',
  storeLinks: {
    web: 'https://www.talkdat.app',
  },
  installEffort: 'installer',
  installEvidence: 'talkdat.app/download.html checked 2026-12-25: Microsoft Store listing 9NF64GDNBPF5 for Windows; Talk-DAT-0.4.202-beta.dmg (Apple silicon) on KNIGHT-AI-AV/talk-dat-releases',
  hqCountry: 'US',
  hqCountrySource: 'https://www.talkdat.app/terms.html',
  tagline: {
    en: 'Push-to-talk dictation for Windows and Apple Silicon Macs with on-device speech models and a weekly free limit',
    de: 'Diktieren per Tastendruck für Windows und Apple-Silicon-Macs mit lokalen Sprachmodellen und Wochenlimit',
    fr: 'Dictée par raccourci pour Windows et Mac Apple Silicon avec modèles vocaux locaux et limite hebdomadaire',
    ja: '端末内の音声モデルを使うWindowsとApple Silicon Mac向けのショートカット音声入力。無料枠は週単位',
    zh: '适用于 Windows 和 Apple Silicon Mac 的快捷键听写，本机语音模型，免费额度按周限制',
    es: 'Dictado con atajo para Windows y Mac con Apple Silicon, con modelos de voz locales y límite semanal gratis',
    pt: 'Ditado por atalho para Windows e Macs Apple Silicon, com modelos de voz locais e limite semanal grátis',
    ar: 'إملاء باختصار لوحة المفاتيح على Windows وأجهزة Mac بنماذج صوتية محلية وحد مجاني أسبوعي',
    ko: '기기 내 음성 모델을 쓰는 Windows·Apple Silicon Mac용 단축키 받아쓰기, 주간 무료 한도',
  },
  reviewSlug: 'talk-dat-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.4.202',
    versionSourceUrl: 'https://github.com/KNIGHT-AI-AV/talk-dat-releases/releases/tag/v0.4.202-beta',
  },
  // From the changelog, read 2026-12-25; a missing key = not stated, never false.
  compare: { cpuUsable: true }, // 0.4.199: speech runs on the processor when the graphics card is slow or fails
  verdict: 'Best for people who dictate short messages on Windows or a newer Mac and want on-device processing without setting up an open-source tool; limited by the weekly word cap on the free plan, beta status and closed source.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // GitHub release v0.4.202-beta and Microsoft Store update, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/KNIGHT-AI-AV/talk-dat-releases/releases/tag/v0.4.202-beta',
}
