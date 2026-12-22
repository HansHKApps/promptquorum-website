// Local AI App Directory — Colloqio (layer: mobile; on-device AI companion chat with memory and a journal for iPhone and iPad).
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: colloqio-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: App Store listing id6756658665 (iTunes lookup: "AI Companion Colloqio Chat Bot", version 1.6, currentVersionReleaseDate 2026-01-23,
// first release 2026-01-06, free + in-app purchases, iOS/iPadOS 18.6+, seller Daniel Spencer, English only, 25.3 MB, privacy label "Data Not Collected"),
// colloqio.app (home, about, features, faq, privacy policy last updated December 2025, terms last updated December 2025, contact, blog).
// Notes:
// - Locality 'local': privacy policy and terms say the AI runs entirely on the device after a one-time model download of about 2 GB, no internet needed for conversations;
//   the only cloud feature is optional premium avatar generation (sends style preferences only, per the policy). Model name and size of the model are not stated in the sources read.
// - Price: free download; App Store lists in-app purchases (Colloqio Premium 1 Month $2.99, Colloqio Premium 1 Year $29.99, 10 Avatar generations $1.99). The website says avatars are the only
//   premium feature and gives no price; the listing's premium subscription is not explained on the site -> price 'freemium', wording attributed in the review.
// - Closed source (no repository found; terms forbid extracting the model). Platforms: iPhone and iPad (the listing also shows a Mac line "Not verified for macOS"; Mac NOT listed).
// - HQ flag left UNSET on purpose: privacy policy, terms (governing law "the jurisdiction in which we operate"), about, contact and the website name no company, address or country;
//   the App Store seller is an individual (Daniel Spencer, copyright "DSDevelopment 2026"); a seller name alone is weak.
// - Wellbeing: the app has a mood-tracking journal; the terms say it is not medical advice and not for emergencies -> not-medical-advice note in the review.
// Last upstream update: 2026-01-23 (App Store version 1.6) -> 333 days on 2026-12-22 = DEAD tier (>180 days): grey tile + "likely a dead project" banner, plus the written warning at the top of the review.
// The website blog still shows posts until 2026-02-21, but the app itself has had no store update since 1.6.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'colloqio',
  name: 'Colloqio',
  categories: ['general-chat-clients', 'roleplay-companions'],
  interfaces: ['mobile'],
  locality: 'local', // maker: AI runs entirely on the device after a one-time model download (about 2 GB); optional premium avatar generation uses cloud servers (privacy policy)
  platforms: ['ios', 'ipados'], // App Store: iPhone and iPad, iOS/iPadOS 18.6+; the listing's Mac line says "Not verified for macOS" -> not listed
  worksWith: null,
  engine: 'builtin', // the model ships inside the app's own download; no external backend
  license: 'Closed source', // no repository found; terms of service forbid extracting or repurposing the AI model (colloqio.app/terms.html)
  price: 'freemium', // App Store (US, 2026-12-22): Free; in-app purchases: Premium 1 Month $2.99, Premium 1 Year $29.99, 10 Avatar generations $1.99
  hardware: null, // no RAM figure stated; the 1.5 release notes add a low-memory pop-up; model download about 2 GB, app 25.3 MB (listing, FAQ)
  stars: null,
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'colloqio.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665',
    web: 'https://colloqio.app',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'App Store listing id6756658665 (free, iOS/iPadOS 18.6+, 25.3 MB plus a one-time model download of about 2 GB per the FAQ), read 2026-12-22',
  tagline: {
    en: 'iPhone and iPad AI companion that chats with memory and keeps a mood journal on the device; free with in-app purchases',
    de: 'KI-Begleiter für iPhone und iPad mit Gedächtnis und Stimmungstagebuch auf dem Gerät; kostenlos mit In-App-Käufen',
    fr: 'Compagnon IA pour iPhone et iPad avec mémoire et journal d’humeur sur l’appareil ; gratuit avec achats intégrés',
    ja: '記憶機能と気分ジャーナルを端末内で動かすiPhone・iPad向けAIコンパニオン。無料（アプリ内課金あり）',
    zh: '适用于 iPhone 和 iPad 的 AI 陪伴应用，带记忆功能，并在设备上保存情绪日记；免费，含应用内购买',
    es: 'Compañero de IA para iPhone y iPad con memoria y diario de estado de ánimo en el dispositivo; gratis con compras integradas',
    pt: 'Companheiro de IA para iPhone e iPad com memória e diário de humor no dispositivo; grátis com compras no app',
    ar: 'رفيق ذكاء اصطناعي لأجهزة iPhone وiPad بذاكرة ويوميات مزاج على الجهاز؛ مجاني مع عمليات شراء داخل التطبيق',
    ko: '기기에서 기억 기능과 기분 일기를 제공하는 iPhone·iPad용 AI 컴패니언입니다. 무료이며 앱 내 구매가 있습니다',
  },
  // Comparison attributes (mobile-chat segment): each value from the maker's website and App Store listing, 2026-12-22; a missing key = not stated there, never false.
  // offline = "works completely offline" after the one-time model download (FAQ); modelDownloads = the AI model is downloaded inside the app once (privacy policy).
  compare: { offline: true, modelDownloads: true },
  reviewSlug: 'colloqio-review',
  pqReview: {
    date: '2026-12-22',
    version: '1.6',
    versionSourceUrl: 'https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665',
  },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-01-23', // App Store (iTunes lookup) version 1.6, currentVersionReleaseDate 2026-01-23T13:46:26Z, read 2026-12-22
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665',
}
