// Local AI App Directory — Ragondin (layer: mobile chat, iPhone and Android)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: ragondin.ai (home, /privacy-policy updated 2026-11-01, /terms updated 2026-05-20, /support, /whats-new; robots.txt allows all),
// App Store listing id6769707577 (iTunes lookup API: v1.0.9, currentVersionReleaseDate 2026-12-22, 155.1 MB, iOS 16.4+, free, in-app purchase
// "Ragondin Assistant Premium Lifetime" $29.99, seller Ragondin Dev Inc; listing also shows Mac (M1+) and Apple Vision compatibility) and the Google Play
// listing assistant.ragondin.ai (v1.0.9, "Updated on Dec 22, 2026").
// HQ: privacy policy and terms name no address or country (terms: Delaware governing law only, which does not count) -> no flag.
// Last upstream update: 2026-12-22 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ragondin',
  name: 'Ragondin',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // maker: AI processing runs on the device; optional DuckDuckGo web search, page reading and linking a Ragondin Core (own computer or a hosted Core run by Ragondin) send data out, all off by default (privacy policy 2026-11-01)
  platforms: ['ios', 'android'], // App Store (iPhone; also lists Mac M1+ and Apple Vision compatibility, native build not stated) and Google Play; free browser version on the website
  worksWith: ['Ragondin Core'], // optional own server for larger models, per the website
  engine: 'builtin', // runs open models on the phone; the models listed on the site are Qwen 3.5, MiniCPM, Gemma 4 and Bonsai (Apache 2.0 per the site)
  license: 'Closed source', // no source repository or app license text found
  price: 'freemium', // free download, one month free trial, then one-time in-app purchase $29.99 (website and App Store IAP "Ragondin Assistant Premium Lifetime"), read 2026-12-26
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null, variesByModel: true }, // website: iPhone A14 or later, Android at least 4 GB RAM; largest model needs 8 GB
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['phone', 'chat', 'docs', 'image'],
  url: 'ragondin.ai',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577',
    googlePlay: 'https://play.google.com/store/apps/details?id=assistant.ragondin.ai',
    web: 'https://ragondin.ai',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: App Store listing id6769707577 (v1.0.9, iOS 16.4 or later, 155.1 MB) and Google Play listing assistant.ragondin.ai (updated Dec 22, 2026); standard store install, then one model download of about 0.5 to 1.6 GB on first launch, no terminal step',
  tagline: {
    en: 'iPhone and Android app that runs open models on the phone, offline; one month free, then a one-time purchase; linking a Core sends chats to it',
    de: 'iPhone- und Android-App, die offene Modelle offline auf dem Handy ausführt; ein Monat gratis, danach Einmalkauf; ein gekoppelter Core empfängt die Chats',
    fr: "Application iPhone et Android qui exécute des modèles ouverts hors ligne sur le téléphone ; un mois gratuit, puis achat unique ; un Core lié reçoit les chats",
    ja: 'オープンなモデルをスマートフォン上でオフライン実行するiPhone・Androidアプリ。1か月無料、その後は買い切りで、Coreを連携するとチャットがCoreへ送られる',
    zh: '在手机上离线运行开放模型的 iPhone 和 Android 应用；免费一个月，之后一次性购买；链接 Core 后聊天会发送到该 Core',
    es: 'App para iPhone y Android que ejecuta modelos abiertos sin conexión en el teléfono; un mes gratis y luego compra única; un Core enlazado recibe los chats',
    pt: 'App para iPhone e Android que executa modelos abertos offline no celular; um mês grátis e depois compra única; um Core ligado recebe os chats',
    ar: 'تطبيق لهواتف iPhone وAndroid يشغّل نماذج مفتوحة دون اتصال على الهاتف؛ شهر مجاني ثم شراء لمرة واحدة؛ وCore المرتبط يتلقى المحادثات',
    ko: '오픈 모델을 휴대폰에서 오프라인으로 실행하는 iPhone·Android 앱으로, 한 달 무료 뒤 일회성 결제이며 Core를 연결하면 채팅이 Core로 전송됨',
  },
  // Comparison attributes (mobile chat segment), verified 2026-12-26 against ragondin.ai and the App Store text; a missing key = not stated there, never false.
  // offline = "works fully offline" after the model download; modelDownloads = in-app model list; visionInput = photo questions; voice = on-device dictation.
  compare: { offline: true, modelDownloads: true, visionInput: true, voice: true },
  reviewSlug: 'ragondin-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.0.9',
    versionSourceUrl: 'https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577',
  },
  verdict: 'Best for people who want a private offline chat app for iPhone or Android and prefer a one-time purchase after a one-month trial; limited by chats leaving the phone when a Core is linked, a store privacy label that lists user content as linked data, no source or license found and speed, quality and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-22', // App Store (iTunes lookup currentVersionReleaseDate) and Google Play "Updated on Dec 22, 2026", v1.0.9, read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/ragondin-offline-ai-chat/id6769707577',
}
