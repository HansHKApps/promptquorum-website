// Local AI App Directory — Clearminutes (layer: private meeting recorder, iPhone app plus Mac/Windows desktop app)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: clearminutes.app (home; robots.txt allows all; /privacy last updated 18 October 2026), the App Store page and the
// iTunes lookup API for id6795281589 (v2.1.0, currentVersionReleaseDate 2026-12-23, first release 2026-09-04, free, minimum iOS 18.0, 610 MB, English only,
// seller an individual; in-app purchases Pro $4.99 monthly / $39.99 annual in the US store).
// HQ: the privacy policy names DevBytesUK, a trading name of an individual, "an individual based in the UK" (ICO named as regulator) -> GB.
// Last upstream update: 2026-12-23 (App Store version 2.1.0) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'clearminutes',
  name: 'Clearminutes',
  categories: ['meeting-notes'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // maker: audio, transcription and summaries run on the device; optional paired-computer transfer, iCloud archive and cloud keys are off by default
  platforms: ['ios', 'ipados', 'mac', 'win'], // App Store: iPhone and iPad; website: Mac (Apple Silicon) and Windows desktop apps, Linux "coming soon"
  worksWith: ['Apple Intelligence', 'WhisperKit', 'Ollama'], // privacy policy: WhisperKit, Parakeet or Apple Speech; summaries by Apple Foundation Models; website: own Ollama on desktop Pro
  engine: 'both', // built-in on-device engines plus optional own Ollama (desktop Pro)
  license: 'Closed source', // no public repository or license found on clearminutes.app or the App Store listing, read 2026-12-26
  price: 'freemium', // free: 5 AI summaries a month; Pro subscription
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'clearminutes.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589',
    web: 'https://clearminutes.app',
  },
  installEffort: 'installer',
  installOn: ['ios', 'mac', 'win'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6795281589 (iTunes lookup) shows version 2.1.0, free, iOS 18.0 or later, 610 MB; the website links a Mac download (Apple Silicon), a Windows installer and a Microsoft Store listing; no terminal step',
  hqCountry: 'GB',
  hqCountrySource: 'https://clearminutes.app/privacy',
  tagline: {
    en: 'Private meeting recorder for iPhone, Mac and Windows that transcribes and summarizes on the device; the free plan allows 5 AI summaries a month',
    de: 'Privater Meeting-Rekorder für iPhone, Mac und Windows, der auf dem Gerät transkribiert und zusammenfasst; der kostenlose Tarif erlaubt 5 KI-Zusammenfassungen pro Monat',
    fr: 'Enregistreur de réunions privé pour iPhone, Mac et Windows qui transcrit et résume sur l’appareil ; l’offre gratuite permet 5 résumés IA par mois',
    ja: 'iPhone・Mac・Windows向けのプライベートな会議レコーダー。端末上で文字起こしと要約を行い、無料プランはAI要約が月5回まで',
    zh: '适用于 iPhone、Mac 和 Windows 的私密会议录音应用，在设备上转写并生成摘要；免费方案每月可生成 5 次 AI 摘要',
    es: 'Grabador de reuniones privado para iPhone, Mac y Windows que transcribe y resume en el dispositivo; el plan gratuito permite 5 resúmenes de IA al mes',
    pt: 'Gravador de reuniões privado para iPhone, Mac e Windows que transcreve e resume no dispositivo; o plano gratuito permite 5 resumos de IA por mês',
    ar: 'مسجّل اجتماعات خاص لأجهزة iPhone وMac وWindows ينسخ ويلخّص على الجهاز نفسه؛ وتتيح الخطة المجانية 5 ملخصات بالذكاء الاصطناعي شهريًا',
    ko: 'iPhone, Mac, Windows용 비공개 회의 녹음 앱으로 기기에서 받아쓰기와 요약을 처리하며, 무료 플랜은 AI 요약을 월 5회까지 허용함',
  },
  // Comparison attributes (speech-to-text segment), verified 2026-12-26 against clearminutes.app: live transcription, speaker labels (free on iOS per the store text), six transcription languages.
  compare: { languages: 6, realtime: true, speakerLabels: true },
  reviewSlug: 'clearminutes-review',
  pqReview: {
    date: '2026-12-26',
    version: '2.1.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/clearminutes-local-ai-notes/id6795281589',
  },
  verdict: 'Best for people who want a private meeting recorder that runs on an iPhone, Mac or Windows PC and can live with 5 free AI summaries a month; limited by a Pro subscription for unlimited summaries and phone-to-computer pairing, six transcription languages, a single individual as operator and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-23', // App Store version 2.1.0, currentVersionReleaseDate via iTunes lookup, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6795281589',
}
