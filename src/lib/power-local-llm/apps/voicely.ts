// Local AI App Directory — Voicely (layer: desktop dictation app, speech-to-text)
// Added 2026-12-21 (owner request). Facts read 2026-12-21 from voicely.de/en (home, features, privacy-mode, privacy-policy,
// pricing, terms, imprint, faq, download). Not hands-on tested.
// hybrid: Cloud Mode (default) sends audio to ElevenLabs/Deepgram and text to Nebius; Privacy Mode (Pro only) is on-device,
// but login, plan checks, update checks and model downloads need the internet.
// Version/date: the maker's /api/download links serve Voicely_0.5.0 installers; file last-modified 2026-11-25. Stale warning OFF.
// HQ: RelationFlow Ltd., Paphos, Cyprus (imprint). The terms choose German law; the registered office is used.
// Re-read 2027-01-01: installers still 0.5.0 (last-modified 2026-11-25), prices unchanged.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voicely',
  name: 'Voicely',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: null,
  engine: 'builtin',
  license: 'Proprietary',
  price: 'freemium', // Free 5,000 words total; Pro €12/month (€9 billed yearly), Enterprise €15 (€12), plus VAT
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['audio'],
  url: 'voicely.de',
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-21: voicely.de/api/download serves Voicely_0.5.0 .dmg (Apple Silicon, Intel) and setup.exe (x64, ARM64).',
  hqCountry: 'CY',
  hqCountrySource: 'https://www.voicely.de/en/imprint',
  tagline: {
    en: "Dictation for Mac and Windows: cloud by default, with an on-device Privacy Mode in the Pro plan",
    de: "Diktat für Mac und Windows: standardmäßig in der Cloud, mit lokalem Privacy Mode im Pro-Tarif",
    fr: "Dictée pour Mac et Windows : cloud par défaut, avec un mode confidentiel local dans l’offre Pro",
    ja: "MacとWindows向け音声入力。標準はクラウド処理で、Proプランには端末内処理のPrivacy Modeあり",
    zh: "适用于 Mac 和 Windows 的听写应用：默认云端处理，Pro 套餐提供本机隐私模式",
    es: "Dictado para Mac y Windows: en la nube por defecto, con modo de privacidad local en el plan Pro",
    pt: "Ditado para Mac e Windows: na nuvem por padrão, com modo de privacidade local no plano Pro",
    ar: "إملاء لأجهزة Mac وWindows: سحابي افتراضيًا، مع وضع خصوصية على الجهاز في خطة Pro",
    ko: "Mac·Windows용 받아쓰기: 기본은 클라우드, Pro 요금제에 기기 내 프라이버시 모드",
  },
  reviewSlug: 'voicely-review',
  pqReview: {
    date: '2027-01-01',
    version: '0.5.0',
    versionSourceUrl: 'https://www.voicely.de/en/download',
  },
  compare: { languages: 50, realtime: true },
  verdict: 'Best for Mac and Windows users who want polished cloud dictation with an optional on-device mode; limited by local processing being Pro only, account and internet checks, closed source, no Linux version, and by PromptQuorum not having tested it.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-11-25',
  lastUpstreamUpdateSource: 'https://www.voicely.de/en/download',
}
