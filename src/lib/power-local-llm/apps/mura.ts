// Local AI App Directory — Mura (layer: iPhone and Android offline AI chat app with a downloadable open-model catalog)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: getmurai.com (home, models, support, privacy policy and terms last updated 2026-06-20; robots.txt allows all),
// the App Store listing id6783839112 (free, iOS 26.0+, 43.2 MB) and the iTunes lookup API (version 2.5, currentVersionReleaseDate 2026-10-19),
// and the Google Play listing com.paleblueapps.mura ("Updated on Dec 22, 2026", release notes for 1.2).
// HQ: the terms name Cyprus law and courts but the privacy policy has no address and there is no imprint -> no flag (rule: privacy policy or imprint only).
// Last upstream update: Google Play listing 2026-12-22 (newer than the App Store 2.5 of 2026-10-19) -> 4 days before the entry date, NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mura',
  name: 'Mura',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // models run on the phone; per its privacy policy only anonymous analytics, crash reports and remote settings leave it, plus model downloads from Hugging Face
  platforms: ['ios', 'android'],
  stars: null,
  worksWith: ['Hugging Face', 'Apple Intelligence', 'Llama', 'Gemma', 'Qwen'],
  engine: 'builtin', // own on-device runtime (MLX on Apple silicon per the website); optional Apple Intelligence model on supported iPhones
  license: 'Proprietary (closed source; no source repository linked on the site)',
  price: 'free', // free, no account or subscription per the maker (store listing and website, 2026-12-26)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // models page asks for 4 GB to 8 GB of phone memory depending on the model
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat'],
  url: 'www.getmurai.com',
  storeLinks: {
    web: 'https://www.getmurai.com/',
    appStore: 'https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.paleblueapps.mura',
  },
  installEffort: 'installer',
  installOn: ['ios', 'android'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6783839112, version 2.5, free, iOS 26.0+, 43.2 MB) and the Google Play listing (updated 2026-12-22) install with no terminal step; models are separate in-app downloads.',
  tagline: {
    en: 'Free offline AI chat app for iPhone and Android that downloads open models; its policy also lists Firebase and Mixpanel analytics',
    de: 'Kostenlose Offline-KI-Chat-App für iPhone und Android, die offene Modelle lädt; die Richtlinie nennt auch Firebase- und Mixpanel-Analytik',
    es: 'App de chat de IA sin conexión y gratuita para iPhone y Android que descarga modelos abiertos; su política cita también analítica de Firebase y Mixpanel',
    fr: 'Appli de chat d’IA hors ligne gratuite pour iPhone et Android qui télécharge des modèles ouverts ; sa politique cite aussi les analyses Firebase et Mixpanel',
    ja: 'オープンモデルをダウンロードして使う無料のiPhone／Android向けオフラインAIチャットアプリ。ポリシーにはFirebaseとMixpanelの解析も記載',
    pt: 'App de chat de IA offline e gratuito para iPhone e Android que baixa modelos abertos; a política também cita análises do Firebase e do Mixpanel',
    ar: 'تطبيق دردشة ذكاء اصطناعي مجاني دون إنترنت لـ iPhone وAndroid ينزّل نماذج مفتوحة؛ وتذكر سياسته أيضًا تحليلات Firebase وMixpanel',
    zh: '免费的iPhone和安卓离线AI聊天应用，下载开源模型使用；隐私政策也列出Firebase和Mixpanel统计',
    ko: '오픈 모델을 내려받아 쓰는 무료 iPhone·Android 오프라인 AI 채팅 앱. 방침에는 Firebase·Mixpanel 분석도 명시',
  },
  reviewSlug: 'mura-review',
  // Comparison attributes: each value verified against the maker's website, store listings and models page on 2026-12-26; a missing key = not stated there, never false.
  compare: { offline: true, modelDownloads: true, visionInput: true, voice: true },
  pqReview: {
    date: '2026-12-26',
    version: '2.5',
    versionSourceUrl: 'https://apps.apple.com/us/app/offline-llm-locally-ai-chat/id6783839112',
  },
  verdict: 'Best for iPhone (iOS 26) and Android users who want a free, account-free offline chat app with a catalog of downloadable open models; limited by an iOS 26 requirement, model downloads of up to 5.18 GB, anonymous Firebase and Mixpanel analytics listed in its privacy policy, a closed-source app and answer quality PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-22', // Google Play listing "Updated on Dec 22, 2026" (App Store 2.5 is dated 2026-10-19), read 2026-12-26
  lastUpstreamUpdateSource: 'https://play.google.com/store/apps/details?id=com.paleblueapps.mura',
}
