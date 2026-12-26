// Local AI App Directory — AskBotty (layer: mobile chat client)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: ask-botty.com (home, privacy.html and terms.html both updated 2026-12-25) and the App Store listing id6736393254
// (iTunes lookup: version 3.0.0, currentVersionReleaseDate 2026-12-07T20:52:38Z, free with in-app purchases, iOS 17.0+ in the store).
// HQ: privacy policy and terms name Venus Cloud Ltd, registered in England and Wales (company number 07563716) and set England and Wales law -> GB.
// Last upstream update: 3.0.0 on 2026-12-07 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'askbotty',
  name: 'AskBotty',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // since 3.0 the model (LFM3 1.7B, MLX) runs on the device, per the website; iCloud sync, analytics and subscription checks are separate network flows
  platforms: ['ios', 'mac'], // store lists iPhone, iPad and Mac (M1+) but its header says "Designed for iPad. Not verified for macOS"; the site claims macOS 15
  worksWith: null,
  engine: 'builtin', // LFM3 1.7B via Apple MLX, per the website
  license: 'Closed source',
  price: 'freemium', // free with 3 messages a day; Premium $4.99 a week or $52 a year, per the website and store listing, read 2026-12-26
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // one model, 991 MB download, about 1.2 GB free space; no RAM figure published
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'ask-botty.com',
  storeLinks: {
    web: 'https://ask-botty.com',
    appStore: 'https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6736393254 (version 3.0.0, free with in-app purchases, 35 MB, iOS and iPadOS 17.0 or later in the store, chat needs iOS 18 per the website); standard App Store install, model downloaded inside the app',
  hqCountry: 'GB',
  hqCountrySource: 'https://ask-botty.com/privacy.html',
  tagline: {
    en: 'iPhone and iPad chat app with a small local AI model; free for 3 messages a day, Premium $4.99 a week, chat needs iOS 18',
    de: 'Chat-App für iPhone und iPad mit kleinem lokalem KI-Modell; gratis 3 Nachrichten am Tag, Premium 4,99 $ pro Woche, Chat braucht iOS 18',
    fr: 'Application de chat pour iPhone et iPad avec un petit modèle d’IA locale ; 3 messages gratuits par jour, Premium 4,99 $ par semaine, chat sous iOS 18',
    ja: 'iPhone・iPad向けの小型ローカルAIモデル搭載チャットアプリ。無料は1日3通、Premiumは週$4.99、チャットにはiOS 18が必要',
    zh: '面向iPhone和iPad的小型本地AI模型聊天应用；免费每天3条消息，Premium每周$4.99，聊天需要iOS 18',
    es: 'App de chat para iPhone y iPad con un pequeño modelo de IA local; 3 mensajes gratis al día, Premium 4,99 $ por semana, el chat exige iOS 18',
    pt: 'App de chat para iPhone e iPad com um pequeno modelo de IA local; 3 mensagens grátis por dia, Premium US$ 4,99 por semana, chat exige iOS 18',
    ar: 'تطبيق دردشة لأجهزة iPhone وiPad بنموذج ذكاء اصطناعي محلي صغير؛ 3 رسائل مجانية يوميًا وPremium بـ 4.99 دولارًا أسبوعيًا والدردشة تتطلب iOS 18',
    ko: 'iPhone·iPad용 작은 로컬 AI 모델 채팅 앱으로 무료는 하루 3건, Premium은 주 $4.99, 채팅은 iOS 18 필요',
  },
  reviewSlug: 'askbotty-review',
  // Comparison attributes (segment mobile-chat): read on ask-botty.com 2026-12-26; a missing key = not stated, never false.
  compare: { offline: true, modelDownloads: true },
  pqReview: {
    date: '2026-12-26',
    version: '3.0.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254',
  },
  verdict: 'Best for iPhone and iPad owners on iOS 18 who want a simple local AI chat for short tasks and can live with 3 free messages a day; limited by the paid Premium tier, a small model, Google usage statistics and crash reports without an in-app opt-out, unconfirmed Mac support and privacy and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-07', // App Store version 3.0.0, iTunes lookup currentVersionReleaseDate 2026-12-07T20:52:38Z, read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254',
}
