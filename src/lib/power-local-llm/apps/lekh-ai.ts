// Local AI App Directory — Lekh AI (layer: mobile; on-device LLM chat, image tools and local API server for iPhone and iPad).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: lekh-ai-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: App Store listing id6757496953 (iTunes lookup: version 8.2, released 2026-11-02, free + in-app purchases, iOS 18.0+),
// kailalabs.com (home, /privacy-policy/ last updated 2025-10-28, /terms/ last updated 2025-02-04).
// Notes:
// - Locality 'local': the privacy policy says "100% of AI processing occurs locally on your device" and "no cloud API calls for AI functionality"; works offline after the model download.
// - Price: free download with in-app purchases (App Store lists "Monthly Subscription $0.99" and "Lifetime"); the listing text also says "no subscriptions" and "Start your trial today" -> price 'freemium', wording attributed in the review.
// - Closed source (no repository found). Platforms: the App Store listing is a universal iPhone/iPad app; the privacy policy also lists a separate "Lekh AI Mac" that was not found in the Mac App Store search on 2026-12-22 -> Mac not listed.
// - HQ flag left UNSET on purpose: the privacy policy names Ontario, Canada as governing law, the terms name California, United States (conflicting countries).
// - Not the unrelated diagram app "Lekh: Diagram & Flowchart App" (LEKHAPP LLC).
// Last upstream update: 2026-11-02 (App Store version 8.2) -> 50 days, NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lekh-ai',
  name: 'Lekh AI',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  exposesApi: true, // listing: "Turn your iPhone into an AI API server", REST API on the local network — App Store listing, read 2026-12-22
  locality: 'local',
  platforms: ['ios'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source', // no repository found; App Store listing and kailalabs.com name no licence (2026-12-22)
  price: 'freemium', // App Store (US, 2026-12-22): Free; in-app purchases listed: Monthly Subscription $0.99 and Lifetime
  hardware: { ramGb: 6, vramGb: null, cpuOnly: null, variesByModel: true }, // listing: "iPhone 13 or newer recommended (6GB+ RAM)", iPhone 15 Pro / 16 Pro for larger models; 5-15 GB storage per model
  stars: null,
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['phone', 'chat', 'image'],
  url: 'kailalabs.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953',
    web: 'https://kailalabs.com',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'App Store listing id6757496953 (free, iOS/iPadOS 18.0+, about 1.7 GB download plus in-app model downloads), read 2026-12-22',
  tagline: {
    en: 'iPhone and iPad AI chat with downloadable on-device models, image tools, voice and a local API server; free with in-app purchases',
    de: 'KI-Chat für iPhone und iPad mit ladbaren On-Device-Modellen, Bildwerkzeugen, Sprache und lokalem API-Server; kostenlos mit In-App-Käufen',
    fr: 'Chat IA pour iPhone et iPad avec modèles téléchargeables sur l’appareil, outils d’image, voix et serveur d’API local ; gratuit avec achats intégrés',
    ja: 'ダウンロード可能なオンデバイスモデル、画像ツール、音声、ローカルAPIサーバーを備えたiPhone/iPad用AIチャット。無料（アプリ内課金あり）',
    zh: '适用于 iPhone 和 iPad 的 AI 聊天应用，含可下载的设备端模型、图像工具、语音和本地 API 服务器；免费，含应用内购买',
    es: 'Chat de IA para iPhone y iPad con modelos descargables en el dispositivo, herramientas de imagen, voz y servidor de API local; gratis con compras integradas',
    pt: 'Chat de IA para iPhone e iPad com modelos baixáveis no dispositivo, ferramentas de imagem, voz e servidor de API local; grátis com compras no app',
    ar: 'دردشة ذكاء اصطناعي لأجهزة iPhone وiPad بنماذج قابلة للتنزيل على الجهاز وأدوات صور وصوت وخادم API محلي؛ مجاني مع عمليات شراء داخل التطبيق',
    ko: '내려받을 수 있는 온디바이스 모델, 이미지 도구, 음성, 로컬 API 서버를 갖춘 iPhone·iPad용 AI 채팅 앱입니다. 무료이며 앱 내 구매가 있습니다',
  },
  // Comparison attributes (mobile-chat segment): each value from the App Store listing, 2026-12-22; a missing key = not stated there, never false.
  compare: { offline: true, modelDownloads: true, visionInput: true, voice: true },
  reviewSlug: 'lekh-ai-review',
  pqReview: {
    date: '2026-12-22',
    version: '8.2',
    versionSourceUrl: 'https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953',
  },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-11-02', // App Store (iTunes lookup) version 8.2, currentVersionReleaseDate, read 2026-12-22
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953',
}
