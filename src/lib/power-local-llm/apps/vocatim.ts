// Local AI App Directory — Vocatim (layer: iPhone/iPad/Mac/Apple Watch transcription app, on-device)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26: App Store listing id6761047706 + iTunes lookup (version 1.9.0, currentVersionReleaseDate 2026-12-04, released 2026-08-19, free, iOS 17.0 / macOS 14.0 on Apple M1+ / watchOS 10.0),
// vocatim.app (home, /support/, /support/licenses/, /whats-new/, /privacy/ last updated 2026-12-04; robots.txt allows all).
// Release 2026-12-04 -> NOT stale (3-month rule).
// HQ: no flag. The privacy policy and site name the seller (an individual) but give no address, imprint or country.
// Prices: free download, one-time unlock; the maker's regional pages list $39.99 (US), 39,99 EUR (EU), 6,000 JPY, 55,000 KRW, R$ 129,90 (BR); the time-limited NEWYEAR promotion is not quoted.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vocatim',
  name: 'Vocatim',
  categories: ['speech-to-text', 'meeting-notes'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // maker: recording, transcription, speaker recognition and summaries run on the device; only model downloads and optional iCloud/translation metrics use the network (privacy policy)
  platforms: ['ios', 'ipados', 'mac', 'watchos'],
  worksWith: ['Whisper', 'Parakeet', 'Qwen'], // support page: Whisper (accurate), Parakeet v3 and Nemotron (fast), Qwen3.5 (summaries)
  engine: 'builtin',
  license: 'Closed source', // models carry their own licenses, listed at vocatim.app/support/licenses
  price: 'freemium', // free download, first 10 minutes of every recording free; one-time unlock (US $39.99 per vocatim.app)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // support page: Qwen3.5 4B needs 8 GB on iPhone/iPad, 9B needs 16 GB on Mac; no minimum RAM stated
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio', 'phone'],
  url: 'vocatim.app',
  storeLinks: {
    web: 'https://vocatim.app',
    appStore: 'https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706',
  },
  installEffort: 'installer',
  installOn: ['ios', 'mac'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6761047706, version 1.9.0, free download with in-app purchase, iOS 17.0+, macOS 14.0+ on Apple M1 or later, watchOS 10.0+) installs with no terminal step; speech and language models download inside the app on first use (privacy policy).',
  tagline: {
    en: 'iPhone, iPad, Mac and Apple Watch transcription app that, per its maker, transcribes, labels speakers and summarizes on the device; the first 10 minutes of each recording are free',
    de: 'Transkriptions-App für iPhone, iPad, Mac und Apple Watch, die laut Hersteller auf dem Gerät transkribiert, Sprecher kennzeichnet und zusammenfasst; die ersten 10 Minuten jeder Aufnahme sind gratis',
    fr: 'Application de transcription pour iPhone, iPad, Mac et Apple Watch qui, selon son éditeur, transcrit, identifie les locuteurs et résume sur l’appareil ; les 10 premières minutes de chaque enregistrement sont gratuites',
    ja: 'iPhone、iPad、Mac、Apple Watch向けの文字起こしアプリ。開発元によると端末上で文字起こし、話者の識別、要約を行い、各録音の最初の10分は無料',
    zh: '面向 iPhone、iPad、Mac 和 Apple Watch 的转写应用，据开发者称在设备上完成转写、说话人标注和摘要；每段录音前 10 分钟免费',
    es: 'App de transcripción para iPhone, iPad, Mac y Apple Watch que, según su fabricante, transcribe, etiqueta a los hablantes y resume en el dispositivo; los primeros 10 minutos de cada grabación son gratis',
    pt: 'App de transcrição para iPhone, iPad, Mac e Apple Watch que, segundo o fabricante, transcreve, identifica quem fala e resume no dispositivo; os primeiros 10 minutos de cada gravação são grátis',
    ar: 'تطبيق نسخ صوتي لأجهزة iPhone وiPad وMac وApple Watch ينسخ ويميّز المتحدثين ويلخّص على الجهاز بحسب مطوّره؛ وأول 10 دقائق من كل تسجيل مجانية',
    ko: 'iPhone, iPad, Mac, Apple Watch용 전사 앱으로, 개발사에 따르면 기기에서 전사하고 화자를 구분하며 요약함. 녹음마다 처음 10분은 무료',
  },
  reviewSlug: 'vocatim-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.9.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706',
  },
  // realtime and speakerLabels from vocatim.app (text appears line by line while recording; speakers separated and named) read 2026-12-26. Languages, CPU and API not set.
  compare: { realtime: true, speakerLabels: true },
  verdict: 'Best for iPhone and Mac users who want maker-stated on-device transcription with speaker labels and a one-time price; limited by a free tier that ends at 10 minutes per recording, first-use model downloads, translation that needs the newest operating systems, and accuracy and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-04', // App Store lookup currentVersionReleaseDate (version 1.9.0), read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/vocatim-offline-transcription/id6761047706',
}
