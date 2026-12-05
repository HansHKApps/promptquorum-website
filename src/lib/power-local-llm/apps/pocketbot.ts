// Local AI App Directory — Pocketbot: private AI chat for iPhone and iPad that runs open models on the device (layer: mobile)
// Added 2026-12-05 at the owner's request (App Store listing id6832368909). Facts verified 2026-12-05 against pocketbotapp.com (home, /privacy and /terms, both "last updated 25 November 2026")
// and the App Store listing / iTunes lookup (version 1.1, current version dated 2026-11-26, first release 2026-11-25, minimum iOS 26.0, 846 MB, Free with in-app purchase).
// Locality = local: chat, dictation, voice and photo reading run on the device; the network is used only to download a model (Hugging Face), to read the public model list (can be turned off),
// and for the Pro purchase (Apple), per the privacy policy. Closed source, no public repository found. Not independently checked: no network capture, no hands-on test by PromptQuorum.
// Price: app is free; Pocketbot Pro is a one-time in-app purchase, $9.99 in the United States per the website ("may vary by country"), Family Sharing, no subscription.
// Platforms: iPhone and iPad (iOS/iPadOS 26 or later). Android is "coming soon" per the maker, no store listing, so it is NOT listed. No Mac build found.
// Last upstream update: 2026-11-26 (App Store current version date). Stale warning OFF. App Store rating count was 0 at the time of the check (new app).
// HQ country: CH. Privacy policy names the Swiss FADP and the Swiss Federal Data Protection and Information Commissioner; terms section 9: Swiss law, courts at the publisher's domicile in Switzerland.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pocketbot',
  name: 'Pocketbot',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // privacy policy: answers generated on the device; network only for model download, public model list (optional) and the Apple purchase
  platforms: ['ios', 'ipados'], // iPhone and iPad on iOS/iPadOS 26 or later (App Store); Android announced as "coming soon", not released
  worksWith: null,
  engine: 'builtin', // runs open models itself, downloaded from Hugging Face inside the app (catalog of 16 per the website)
  license: 'Closed source',
  price: 'freemium', // free app with 4 small models; Pocketbot Pro one-time purchase, $9.99 in the US per pocketbotapp.com
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no numeric RAM minimum stated; the app rates each model against the device's memory; iPhone 11 / iPhone SE (2nd gen) and newer, iOS 26+
  stars: null, // no public source repository
  addedDate: '2026-12-05',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'pocketbotapp.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/app/pocketbot-private-ai-chat/id6832368909',
    web: 'https://pocketbotapp.com',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6832368909 checked 2026-12-05: free download, 846 MB, iOS/iPadOS 26.0 or later, version 1.1; models (0.4 to 12 GB) download inside the app on tap, from Hugging Face',
  tagline: {
    en: 'Private AI chat for iPhone and iPad that runs open models on the device, with a free tier and a one-time Pro purchase',
    de: 'Private KI-Chat-App für iPhone und iPad, die offene Modelle auf dem Gerät ausführt, mit kostenloser Stufe und einmaligem Pro-Kauf',
    fr: 'Chat IA privé pour iPhone et iPad qui exécute des modèles ouverts sur l’appareil, avec une version gratuite et un achat Pro unique',
    ja: 'オープンモデルを端末上で実行するiPhone・iPad向けのプライベートAIチャット。無料版と買い切りのProあり',
    zh: '在设备上运行开放模型的 iPhone 和 iPad 私密 AI 聊天应用，提供免费版和一次性购买的 Pro',
    es: 'Chat de IA privado para iPhone y iPad que ejecuta modelos abiertos en el dispositivo, con nivel gratuito y compra Pro única',
    pt: 'Chat de IA privado para iPhone e iPad que executa modelos abertos no aparelho, com nível gratuito e compra Pro única',
    ar: 'دردشة ذكاء اصطناعي خاصة لـ iPhone وiPad تشغّل نماذج مفتوحة على الجهاز، مع مستوى مجاني وشراء Pro لمرة واحدة',
    ko: '오픈 모델을 기기에서 실행하는 iPhone·iPad용 비공개 AI 채팅 앱으로, 무료 단계와 일회성 Pro 구매를 제공합니다',
  },
  // Comparison attributes (mobile-chat segment) from pocketbotapp.com and the App Store description, verified 2026-12-05: offline after a model download, in-app model downloads,
  // photo input (Pro, vision models) and on-device dictation (free) / voice conversation (Pro). "Import your own models" is not stated, so the key is omitted (never false).
  compare: { offline: true, modelDownloads: true, visionInput: true, voice: true },
  reviewSlug: 'pocketbot-review',
  pqReview: {
    date: '2026-12-05',
    version: '1.1',
    versionSourceUrl: 'https://apps.apple.com/app/pocketbot-private-ai-chat/id6832368909',
  },
  verdict: 'Best for iPhone and iPad owners on iOS 26 or later who want a ready-made chat app whose answers, dictation and photo reading, per the maker, run on the device, with a free tier and a one-time Pro purchase instead of a subscription; limited by closed source, an iOS 26 requirement, no Android or Mac version yet, a brand-new release with no store ratings, and privacy statements PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-05',
  hqCountry: 'CH', // privacy policy: Swiss FADP and Swiss Federal Data Protection and Information Commissioner; terms section 9: Swiss law, courts at the publisher's domicile in Switzerland
  hqCountrySource: 'https://pocketbotapp.com/terms',
  lastUpstreamUpdate: '2026-11-26', // App Store: version 1.1, current version release date 2026-11-26 (iTunes lookup, read 2026-12-05)
  lastUpstreamUpdateSource: 'https://apps.apple.com/app/pocketbot-private-ai-chat/id6832368909',
}
