// Local AI App Directory — Plainsay (conrader/plainsay), free Mac dictation app with on-device speech models. Added 2026-12-25 at the owner's request.
// No maker outreach, no founder badge.
// Facts verified 2026-12-25 against: plainsay.app (home, privacy, terms; robots.txt allows all crawlers), github.com/conrader/plainsay (README, COMPATIBILITY.md,
// LICENSE = MIT, release v0.2.41 of 2026-12-11 with Plainsay-0.2.41.dmg ~16 MB, commits to 2026-12-12).
// Price: Local free; optional Cloud US$4/month incl. VAT, 900 transcription minutes per rolling 30 days (website). Cloud service is not open source.
// Speech models are separate downloads: Parakeet Ultra 632.2 MB (default), Cohere Transcribe 2.0 Nano 529.8 MB / Full 4.26 GB, Whisper (README benchmark table).
// Not found: a supported-dictation-language list on the website; Intel support is unclear (site says Apple silicon only, README recommends Whisper "on Intel").
// HQ: privacy policy and terms name DMT sp. z o.o., ul. Budowlanych 1A, 62-081 Baranowo, Poland (KRS 0000836521) -> PL.
// Last upstream update: 2026-12-12 (fix(core) commit; release 2026-12-11) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'plainsay',
  name: 'Plainsay',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local Whisper/Parakeet/Cohere models in Local mode; optional Cloud, hosted Polishing and own providers send audio or text off the Mac
  platforms: ['mac'], // macOS 14+, Apple silicon (website and README)
  worksWith: ['Parakeet', 'Whisper', 'Cohere Transcribe'],
  engine: 'builtin',
  license: 'MIT (Mac client); Cloud service is separate and not open source',
  price: 'freemium', // Local free, no account; Cloud US$4/month incl. VAT (plainsay.app, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 27, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'plainsay.app',
  storeLinks: { web: 'https://plainsay.app', github: 'https://github.com/conrader/plainsay' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: release v0.2.41 lists Plainsay-0.2.41.dmg (about 16 MB) and a .zip, the README links a notarized DMG and a Homebrew cask; speech models download separately on first run.',
  hqCountry: 'PL',
  hqCountrySource: 'https://plainsay.app/privacy/',
  lastUpstreamUpdate: '2026-12-12',
  lastUpstreamUpdateSource: 'https://github.com/conrader/plainsay/commits/main',
  pqReview: { date: '2026-12-25', version: '0.2.41', versionSourceUrl: 'https://github.com/conrader/plainsay/releases' },
  tagline: {
    en: 'Free Mac dictation app with on-device Parakeet, Cohere or Whisper models; the 16 MB app needs a separate 632 MB model download',
    de: 'Kostenlose Mac-Diktier-App mit Parakeet-, Cohere- oder Whisper-Modellen auf dem Gerät; zur 16-MB-App kommt ein Modell-Download von 632 MB',
    fr: 'Appli de dictée Mac gratuite avec modèles Parakeet, Cohere ou Whisper sur l’appareil ; l’appli de 16 Mo exige un modèle de 632 Mo à part',
    ja: 'Parakeet、Cohere、Whisperを端末上で使う無料のMac用ディクテーションアプリ。16MBのアプリに632MBのモデルが別途必要',
    zh: '使用设备端 Parakeet、Cohere 或 Whisper 模型的免费 Mac 听写应用；16 MB 的应用另需下载 632 MB 模型',
    es: 'App de dictado gratuita para Mac con modelos Parakeet, Cohere o Whisper en el dispositivo; la app de 16 MB necesita un modelo de 632 MB aparte',
    pt: 'App de ditado gratuito para Mac com modelos Parakeet, Cohere ou Whisper no dispositivo; o app de 16 MB precisa de um modelo de 632 MB à parte',
    ar: 'تطبيق إملاء مجاني لماك بنماذج Parakeet وCohere وWhisper على الجهاز؛ التطبيق 16 ميغابايت ويحتاج نموذجًا منفصلًا بحجم 632 ميغابايت',
    ko: '기기에서 Parakeet, Cohere, Whisper 모델을 쓰는 무료 Mac 받아쓰기 앱. 16MB 앱에 632MB 모델을 따로 받아야 함',
  },
  reviewSlug: 'plainsay-review',
  verdict: 'Best for Apple-silicon Mac owners who want free on-device dictation with an open-source client and are fine with a separate model download and three system permissions; AI rewrites need your own provider, and PromptQuorum did not test accuracy or speed.',
  lastVerifiedDate: '2026-12-25',
}
