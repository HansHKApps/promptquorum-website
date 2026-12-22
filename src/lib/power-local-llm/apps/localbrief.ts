// Local AI App Directory — LocalBrief (layer: offline AI meeting recorder for iPhone, iPad and Mac with on-device transcription, briefs and cross-meeting search; closed source).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: localbrief-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: localbrief.codecocoa.com (home page, Quick Start Guide, Privacy Policy and Terms of Use, both "Last updated: December 2026"),
// App Store listing id6843663380 and the iTunes lookup API (version 1.4.0, currentVersionReleaseDate 2026-12-20, first release 2026-12-07, iOS 17.0+, macOS 14.2+).
// Notes:
// - Licence: proprietary; Terms: licensed through the App Store under Apple's standard EULA. No repository found.
// - Price: free starter; "LocalBrief Pro" one-time Universal Purchase (amount shown on the website and in the App Store, not typed in the review). Tile price 'freemium'.
// - Locality 'local': privacy policy says recording, SenseVoice transcription, local LLM summaries (Qwen3.5 or own .gguf) and cross-meeting RAG run on the device; no account, no telemetry.
//   Network uses named by the policy: user-initiated model downloads from Hugging Face / hf-mirror, opt-in Private iCloud (CloudKit) sync, local Wi-Fi transfer, App Store purchase.
// - HQ: UNSET. Privacy policy and terms name no company address, country or governing law (copyright line "CodeCocoa"; App Store seller "Zibo Qixian Network Technology Co., Ltd." without a stated country). Ask Hans.
// - Compare (speech-to-text segment): languages 99 and realtime true (live offline captions), speakerLabels true (3D-Speaker diarization, Pro). cpuUsable / apiServer not stated -> unset.
// - Platform roundups (intake step 4b) not applicable: meeting recorder / notes tool, not a chat or LLM app.
// Last upstream update: 2026-12-20 (App Store currentVersionReleaseDate for 1.4.0) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'localbrief',
  name: 'LocalBrief',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local',
  platforms: ['mac', 'ios', 'ipados'],
  worksWith: ['Whisper', 'SenseVoice', 'Qwen', 'iCloud'],
  engine: 'builtin', // on-device speech and language models downloaded in the app; own .gguf import
  license: 'Proprietary (Apple standard EULA)',
  price: 'freemium', // free starter; one-time Pro Universal Purchase
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; the app recommends a model tier by available RAM
  stars: null,
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'localbrief.codecocoa.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380',
    web: 'https://localbrief.codecocoa.com',
  },
  installEffort: 'installer',
  installOn: ['mac', 'ios'],
  installEvidence: 'App Store listing "LocalBrief: Offline AI Notes" (iPhone, iPad, Mac; iOS 17.0+, macOS 14.2+), read 2026-12-22; the speech and language models are downloaded inside the app (Quick Start Guide).',
  compare: { languages: 99, realtime: true, speakerLabels: true }, // website: 99-language offline ASR, live offline captions every 3-5 s, 3D-Speaker offline diarization (Pro)
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380',
  pqReview: { date: '2026-12-22', version: '1.4.0', versionSourceUrl: 'https://apps.apple.com/us/app/localbrief-offline-ai-notes/id6843663380' },
  tagline: {
    en: 'Closed-source offline meeting recorder for iPhone, iPad and Mac: on-device transcription in 99 languages, briefs and cross-meeting search, no account according to its policy; free to start, one-time Pro purchase',
    de: 'Proprietärer Offline-Meeting-Recorder für iPhone, iPad und Mac: Transkription in 99 Sprachen, Zusammenfassungen und Suche über Meetings auf dem Gerät, laut Richtlinie ohne Konto; kostenlos im Einstieg, einmaliger Pro-Kauf',
    fr: 'Enregistreur de réunions hors ligne à code fermé pour iPhone, iPad et Mac : transcription en 99 langues, synthèses et recherche entre réunions sur l’appareil, sans compte selon sa politique ; gratuit pour commencer, achat unique Pro',
    ja: 'iPhone、iPad、Mac向けのクローズドソースのオフライン会議レコーダー。端末内で99言語の文字起こし、要約、会議横断の検索を行い、ポリシーによればアカウント不要。無料で開始、Proは買い切り',
    zh: '适用于 iPhone、iPad 和 Mac 的闭源离线会议录音工具：在设备上完成 99 种语言转写、摘要和跨会议检索，据其政策无需账号；可免费开始，Pro 一次性购买',
    es: 'Grabadora de reuniones sin conexión de código cerrado para iPhone, iPad y Mac: transcripción en 99 idiomas, resúmenes y búsqueda entre reuniones en el dispositivo, sin cuenta según su política; gratis para empezar, compra única Pro',
    pt: 'Gravador de reuniões offline de código fechado para iPhone, iPad e Mac: transcrição em 99 idiomas, resumos e busca entre reuniões no dispositivo, sem conta segundo a política; grátis para começar, compra única Pro',
    ar: 'مسجّل اجتماعات مغلق المصدر ودون اتصال لأجهزة iPhone وiPad وMac: نسخ بـ 99 لغة وملخصات وبحث عبر الاجتماعات على الجهاز ودون حساب بحسب سياسته؛ مجاني للبدء وشراء Pro لمرة واحدة',
    ko: 'iPhone, iPad, Mac용 비공개 소스 오프라인 회의 녹음기로, 기기에서 99개 언어 전사, 요약, 회의 간 검색을 처리하며 정책상 계정이 필요 없습니다. 무료로 시작, Pro는 1회 구매',
  },
  reviewSlug: 'localbrief-review',
  lastVerifiedDate: '2026-12-22',
}
