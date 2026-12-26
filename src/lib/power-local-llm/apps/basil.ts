// Local AI App Directory: Basil (Private AI Note Taker: Basil; layer: iPhone, iPad and Mac meeting recorder and note taker)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: basilai.app (robots.txt allows all; home, pricing, help, llms.txt), privacy.html (last updated 2026-11-15),
// terms.html (last updated 2026-11-02), the App Store page and the iTunes lookup API for id6749776500 (v2.3.1, currentVersionReleaseDate 2026-12-08,
// free, minimum OS 26.0 on iOS/iPadOS/macOS, 25.3 MB, in-app purchases Pro $15.99/month, $129.99/year, $199.00 lifetime, Basil for Law $19.99/month, $199.99/year).
// HQ: not clear. TONSOR LLC: no postal address or country in the privacy policy or terms; governing law "United States" only (does not count) -> no flag.
// Last upstream update: 2026-12-08 (App Store version 2.3.1) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'basil',
  name: 'Basil',
  categories: ['meeting-notes'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // maker: no servers, audio, transcripts and summaries stay on the device; optional iCloud sync to the user's own account, Apple speech service when on-device is off
  platforms: ['ios', 'mac'], // App Store: iOS, iPadOS and macOS 26.0 or later; Apple silicon Macs only
  worksWith: ['Apple Intelligence', 'Hugging Face'],
  engine: 'both', // summaries via Apple Intelligence, speech models downloaded from Hugging Face, optional Apple speech service
  license: 'Closed source', // no repository or licence text found
  price: 'freemium', // free tier 60 minutes a month; Pro and Basil for Law as in-app purchases
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'basilai.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500',
    web: 'https://basilai.app',
  },
  installEffort: 'installer',
  installOn: ['ios', 'mac'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6749776500 (iTunes lookup) shows version 2.3.1 released 2026-12-08, free download with in-app purchases, iOS, iPadOS and macOS 26.0 or later, 25.3 MB; no terminal step',
  tagline: {
    en: 'iPhone, iPad and Apple silicon Mac meeting recorder that transcribes and summarizes on the device without a meeting bot; needs OS 26 and the free plan stops at 60 minutes a month',
    de: 'Meeting-Recorder für iPhone, iPad und Macs mit Apple-Chip, der ohne Meeting-Bot auf dem Gerät transkribiert und zusammenfasst; braucht OS 26, der Gratis-Tarif endet bei 60 Minuten im Monat',
    fr: 'Enregistreur de réunions pour iPhone, iPad et Mac Apple silicon qui transcrit et résume sur l’appareil sans bot de réunion ; exige OS 26 et le forfait gratuit s’arrête à 60 minutes par mois',
    ja: '会議ボットなしで端末上で文字起こしと要約を行う、iPhone・iPad・Apple Silicon Mac向けの会議レコーダー。OS 26が必要で、無料プランは月60分まで',
    zh: '适用于 iPhone、iPad 和 Apple 芯片 Mac 的会议录音应用，无需会议机器人，在设备上转写并总结；需要 OS 26，免费版每月仅 60 分钟',
    es: 'Grabador de reuniones para iPhone, iPad y Mac con Apple silicon que transcribe y resume en el dispositivo sin bot de reunión; requiere OS 26 y el plan gratuito se detiene en 60 minutos al mes',
    pt: 'Gravador de reuniões para iPhone, iPad e Mac com Apple silicon que transcreve e resume no dispositivo sem bot de reunião; exige OS 26 e o plano gratuito para em 60 minutos por mês',
    ar: 'مسجّل اجتماعات لأجهزة iPhone وiPad وMac بمعالج Apple يفرّغ ويلخّص على الجهاز دون روبوت اجتماعات؛ يحتاج نظام 26 وتتوقف الخطة المجانية عند 60 دقيقة شهريًا',
    ko: '회의 봇 없이 기기 안에서 받아쓰기와 요약을 하는 iPhone, iPad, Apple 실리콘 Mac용 회의 녹음 앱으로, OS 26이 필요하고 무료 플랜은 월 60분까지',
  },
  reviewSlug: 'basil-review',
  pqReview: {
    date: '2026-12-26',
    version: '2.3.1',
    versionSourceUrl: 'https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500',
  },
  compare: { languages: 60, realtime: true, speakerLabels: true },
  verdict: 'Best for iPhone and Apple silicon Mac owners on OS 26 who want meeting notes on the device without a meeting bot and can live with 60 free minutes a month or pay for Pro; limited by the OS 26 requirement, conflicting free-plan details between the terms and the pricing page, and accuracy, speed and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-08', // App Store version 2.3.1, currentVersionReleaseDate via iTunes lookup, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6749776500',
}
