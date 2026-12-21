// Local AI App Directory — Notely Voice (layer: phone voice notes, on-device transcription, live translator).
// Added 2026-12-21 from the owner's request (not hands-on tested). Review: notely-voice-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-21: github.com/Notely-Voice/NotelyVoice (README, docs/FEATURES.md, docs/LIVE_TRANSLATOR.md, GitHub API, Releases),
// notelyvoice.ai (pricing, FAQ, privacy), iTunes lookup id6745835691 (v2.0.8, seller Notely Voice, Inc., 2026-12-19), F-Droid listing (1.3.5).
// Notes:
// - Two different products under one name: the GitHub repo is the open-source GPL-3.0 build (F-Droid, Android, notes + on-device transcription);
//   the App Store / Google Play version is a proprietary rebuild with the Live Translator and subscriptions (README "Two versions of Notely Voice").
// - Pasted shortlist said "Android only, 824 stars": stale; the store version covers iPhone and the repo has 846 stars (GitHub API 2026-12-21).
// - Subscription prices (Private AI, Cloud AI) are not in the page text read (monthly/yearly toggle); only Free ($0) and the $49.99 one-time purchase are.
// - HQ: privacy policy and terms name no country; owner decision 2026-12-21: Notely Voice, Inc. is registered in Wilmington, Delaware (United States).
// Last upstream update: 2026-12-19 (App Store 2.0.8; repo commit 2026-12-19) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'notely-voice',
  name: 'Notely Voice',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['mobile'],
  locality: 'hybrid', // on-device transcription; Live Translator Conference/Conversation, cloud transcription/summaries and assistant sync use the cloud
  platforms: ['ios', 'android'],
  worksWith: ['ChatGPT', 'Claude', 'MCP clients'],
  engine: 'builtin',
  license: 'GPL-3.0 (open-source Android build); store version proprietary',
  price: 'freemium', // free tier; Private AI and Cloud AI subscriptions; $49.99 one-time purchase (notelyvoice.ai/pricing, 2026-12-21)
  hqCountry: 'US', // owner's decision 2026-12-21 (company registered in Delaware); not stated on the privacy/terms pages
  hqCountrySource: 'https://notelyvoice.ai/terms',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 846, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['audio'],
  url: 'notelyvoice.ai',
  storeLinks: {
    web: 'https://notelyvoice.ai',
    github: 'https://github.com/Notely-Voice/NotelyVoice',
    appStore: 'https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.module.notelycompose.android',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6745835691 (v2.0.8, 2026-12-19), Google Play listing and F-Droid package com.module.notelycompose.android (1.3.5) per the README; the GitHub Releases page carries an Android .apk (v1.3.4). Checked 2026-12-21.',
  mcpSupport: true, // pricing and FEATURES.md: notes connect to ChatGPT, Claude and other assistants through MCP
  compare: { languages: 100, realtime: true, speakerLabels: true }, // README/FEATURES.md 2026-12-21: 100+ languages on-device (store version), live translation, speaker labels on private meeting transcriptions
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/Notely-Voice/NotelyVoice/commits/main',
  pqReview: { date: '2026-12-21', version: '2.0.8', versionSourceUrl: 'https://apps.apple.com/us/app/notely-voice-ai-voice-to-text/id6745835691' },
  tagline: {
    en: 'Voice note taker for iPhone and Android with on-device transcription and a cloud live translator; the GPL-3.0 build on F-Droid is a separate Android app without the translator',
    de: 'Sprachnotiz-App für iPhone und Android mit Transkription auf dem Gerät und Live-Übersetzer per Cloud; der GPL-3.0-Build auf F-Droid ist eine eigene Android-App ohne Übersetzer',
    fr: 'Appli de notes vocales pour iPhone et Android avec transcription sur l’appareil et traducteur en direct via le cloud ; le build GPL-3.0 de F-Droid est une appli Android distincte, sans traducteur',
    ja: '端末内で文字起こしし、クラウドのライブ翻訳を備えたiPhone・Android用の音声メモアプリ。F-DroidのGPL-3.0版は翻訳機能のない別のAndroidアプリです',
    zh: '面向 iPhone 和 Android 的语音笔记应用，设备端转写，实时翻译走云端；F-Droid 上的 GPL-3.0 版本是没有翻译功能的独立 Android 应用',
    es: 'App de notas de voz para iPhone y Android con transcripción en el dispositivo y traductor en vivo en la nube; el build GPL-3.0 de F-Droid es una app de Android aparte, sin traductor',
    pt: 'App de notas de voz para iPhone e Android com transcrição no dispositivo e tradutor ao vivo na nuvem; o build GPL-3.0 do F-Droid é um app Android separado, sem o tradutor',
    ar: 'تطبيق ملاحظات صوتية لـ iPhone وAndroid بتفريغ على الجهاز ومترجم فوري سحابي؛ بناء GPL-3.0 على F-Droid تطبيق Android منفصل بلا مترجم',
    ko: '기기 내 받아쓰기와 클라우드 실시간 번역기를 갖춘 iPhone·Android 음성 노트 앱. F-Droid의 GPL-3.0 빌드는 번역기가 없는 별도의 Android 앱입니다',
  },
  reviewSlug: 'notely-voice-review',
  lastVerifiedDate: '2026-12-21',
}
