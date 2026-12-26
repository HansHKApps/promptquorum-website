// Local AI App Directory — Ondia (layer: iPhone and iPad offline speech-to-text with a downloadable Whisper model)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: getondia.com (home with pricing and FAQ, privacy policy and terms effective 2026-10-28, support; robots.txt allows all; Spanish site at /es/)
// and the App Store listing id6827977930 (free, iOS 18.0+, 14.3 MB) with the iTunes lookup API (version 1.0.2, currentVersionReleaseDate 2026-12-13, first release 2026-11-09).
// HQ: the privacy policy and terms name NORVANI HOLDINGS LLC but give no address or country and there is no imprint -> no flag.
// Last upstream update: App Store version 1.0.2 on 2026-12-13 -> 13 days before the entry date, NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ondia',
  name: 'Ondia',
  categories: ['speech-to-text', 'meeting-notes'],
  interfaces: ['mobile'],
  locality: 'local', // Whisper Large V3 Turbo runs on the device after a one-time download from Hugging Face; per the policy no server receives recordings
  platforms: ['ios'],
  stars: null,
  worksWith: ['Whisper', 'Hugging Face', 'Apple Intelligence', 'Apple Watch'],
  engine: 'builtin', // own on-device runtime with the downloaded Whisper model; summaries use Apple Intelligence on supported devices
  license: 'Proprietary (closed source; no source repository found)',
  price: 'freemium', // free: first 3 minutes of every recording; Pro $3.99/month, $17.99/year or $34.99 once, billed in USD via Apple (maker's site, 2026-12-26)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // iOS 18+, works best on iPhone 13 or newer per the maker; no RAM figure published
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'getondia.com',
  storeLinks: {
    web: 'https://getondia.com/',
    appStore: 'https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6827977930, version 1.0.2, free, iOS 18.0+, 14.3 MB) installs with no terminal step; the speech model is a separate in-app download.',
  tagline: {
    en: 'Free offline speech-to-text app for iPhone and iPad using Whisper on the device; the free plan covers the first 3 minutes of each recording',
    de: 'Kostenlose Offline-Sprache-zu-Text-App für iPhone und iPad mit Whisper auf dem Gerät; der Gratisplan deckt die ersten 3 Minuten jeder Aufnahme ab',
    es: 'App de voz a texto sin conexión para iPhone y iPad con Whisper en el dispositivo; el plan gratis cubre los primeros 3 minutos de cada grabación',
    fr: 'Appli de transcription hors ligne pour iPhone et iPad avec Whisper sur l’appareil ; l’offre gratuite couvre les 3 premières minutes de chaque enregistrement',
    ja: 'iPhone・iPad向けのオフライン文字起こしアプリ。端末上でWhisperを動かし、無料プランは各録音の最初の3分まで',
    pt: 'App de voz para texto offline para iPhone e iPad com Whisper no aparelho; o plano grátis cobre os primeiros 3 minutos de cada gravação',
    ar: 'تطبيق تحويل كلام إلى نص دون إنترنت لـ iPhone وiPad يشغّل Whisper على الجهاز؛ وتغطي الخطة المجانية أول 3 دقائق من كل تسجيل',
    zh: '面向iPhone和iPad的离线语音转文字应用，在设备上运行Whisper；免费版覆盖每段录音的前3分钟',
    ko: 'iPhone·iPad용 오프라인 음성 인식 앱. 기기에서 Whisper를 실행하며 무료 플랜은 각 녹음의 처음 3분까지',
  },
  reviewSlug: 'ondia-review',
  // Comparison attributes: each value verified against the maker's website and store listing on 2026-12-26; a missing key = not stated there, never false.
  compare: { languages: 100, speakerLabels: true },
  pqReview: {
    date: '2026-12-26',
    version: '1.0.2',
    versionSourceUrl: 'https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930',
  },
  verdict: 'Best for iPhone and iPad owners who want private on-device transcription of short recordings with speaker labels; limited by a free plan that stops after 3 minutes per recording, Pro needed for longer recordings and summaries, a closed-source app and accuracy and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-13', // App Store version 1.0.2, currentVersionReleaseDate 2026-12-13, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6827977930',
}
