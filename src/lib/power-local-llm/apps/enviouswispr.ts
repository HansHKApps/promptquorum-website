// Local AI App Directory — EnviousWispr (layer: free hotkey dictation app for Apple Silicon Macs and Android with on-device speech models, optional AI polish and a beta meeting recorder)
// Added 2026-12-25 from the discovery sweep (not hands-on tested). Review: enviouswispr-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: enviouswispr.com (home, Android page, privacy policy updated 2026-12-22, terms; robots.txt allows all crawlers), github.com/saurabhav88/EnviousWispr
// (README, EG-1-MODEL-LICENSE.txt, GitHub API: repo, releases, commits).
// Mac release v2.6.4 published 2026-12-20 (assets EnviousWispr-2.6.4.dmg); v2.6.3 2026-12-12. Last commits on main 2026-12-25 are docs/tests, so the release date is used. NOT stale (3-month rule).
// HQ: privacy policy section 15 gives the postal address Envious Labs LLC, 9 High Plains Rd, Shelton, CT 06484, United States; the terms call it a New York LLC -> US.
// Licence: app code GPLv3; EG-1 polish models under the EG-1 Community Model License (not open source); EG-M summary model Apache-2.0 (README).
// Telemetry: PostHog usage analytics and Sentry crash reports are on by default in the Mac app (switchable off); the Android app has no in-app switch (privacy policy section 12).
// 2027-01-01: Windows 11 app released (v1.0.1, 2026-12-31); iPhone still pre-release per the README and not listed. The Android app is in a separate repository (Envious-Labs-LLC/EnviousWispr-Android).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'enviouswispr',
  name: 'EnviousWispr',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local', // audio capture, transcription and the default polish run on the device per the privacy policy; optional cloud polish providers receive text (never audio); usage analytics and crash reports are on by default
  platforms: ['mac', 'win', 'android'],
  worksWith: ['Parakeet', 'Whisper', 'Cohere Transcribe', 'Apple Intelligence', 'Ollama', 'OpenAI', 'Claude', 'Gemini'],
  engine: 'builtin',
  license: 'GPL-3.0 (app code); EG-1 models under own license',
  price: 'free', // free, no account or subscription per website; cloud polish providers bill on the user's own account
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 266, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'enviouswispr.com',
  storeLinks: {
    web: 'https://enviouswispr.com/',
    github: 'https://github.com/saurabhav88/EnviousWispr',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.envi.wispr',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: GitHub release v2.6.5 (2026-12-27) ships EnviousWispr-2.6.5.dmg, the Windows repo release v1.0.1 ships EnviousWispr-1.0.1-Setup.exe, the README says to drag it to Applications and grant Microphone and Accessibility permissions (a Homebrew cask also exists); the Android app is listed on Google Play per the README.',
  tagline: {
    en: 'Free hotkey dictation app for Apple Silicon Macs, Windows 11 and Android with on-device speech models, optional AI polish and a beta meeting recorder',
    de: 'Kostenlose Diktier-App per Tastenkürzel für Macs mit Apple Silicon, Windows 11 und Android mit Sprachmodellen auf dem Gerät, optionaler KI-Aufbereitung und Meeting-Rekorder (Beta)',
    fr: 'Appli de dictée gratuite par raccourci pour Mac Apple Silicon, Windows 11 et Android, avec modèles vocaux sur l’appareil, polissage IA facultatif et enregistreur de réunions en bêta',
    ja: 'Apple Silicon搭載Mac、Windows 11、Android向けの無料のホットキー音声入力アプリ。端末上の音声モデル、任意のAI整形、ベータ版の会議録音を備えます',
    zh: '适用于 Apple 芯片 Mac、Windows 11 和 Android 的免费热键听写应用，设备端语音模型、可选 AI 润色，另有测试版会议录音',
    es: 'App de dictado gratuita con atajo para Mac con Apple Silicon, Windows 11 y Android, con modelos de voz en el dispositivo, pulido con IA opcional y grabador de reuniones en beta',
    pt: 'App de ditado gratuito com atalho para Macs com Apple Silicon, Windows 11 e Android, com modelos de voz no dispositivo, polimento com IA opcional e gravador de reuniões em beta',
    ar: 'تطبيق إملاء مجاني بمفتاح مختصر لأجهزة Mac بمعالج Apple Silicon ولنظامي Windows 11 وAndroid بنماذج كلام على الجهاز وتنقيح اختياري بالذكاء الاصطناعي ومسجّل اجتماعات تجريبي',
    ko: '기기 내 음성 모델, 선택형 AI 다듬기, 베타 회의 녹음을 갖춘 Apple Silicon Mac·Windows 11·Android용 무료 단축키 받아쓰기 앱',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://enviouswispr.com/privacy-policy/',
  compare: { languages: 99, speakerLabels: true },
  reviewSlug: 'enviouswispr-review',
  pqReview: { date: '2027-01-01', version: '2.6.5', versionSourceUrl: 'https://github.com/saurabhav88/EnviousWispr/releases/tag/v2.6.5' },
  verdict: 'Best for Mac, Windows and Android users who want free dictation with on-device speech models and will switch off the default usage analytics and crash reports; limited by EG-1 models that are not open source, an app the maker may discontinue at any time, and accuracy and speed PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/Envious-Labs-LLC/enviouswispr-windows/releases/tag/v1.0.1',
}
