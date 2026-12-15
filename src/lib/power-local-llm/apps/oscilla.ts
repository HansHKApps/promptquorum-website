// Local AI App Directory — Oscilla (layer: mobile / iOS)
// Refreshed 2026-12-15: v2.4.0 iOS (App Store 2026-12-09), native Mac app (direct download, macOS 26, Apple silicon), 65 models, OS Bridge; verified against App Store lookup API, oscilla.ai (download, products, changelog, privacy).
// Added 2026-10-04 from the app queue. Facts verified against the App Store listing
// (id6759628356) and oscilla.ai on 2026-10-04 — the site is currently a "coming soon" V2 landing page
// with no technical detail, so engine, licence and source status come only from the store listing.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'oscilla',
  name: 'Oscilla',
  categories: ['general-chat-clients'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local',
  platforms: ['ios', 'mac'], // iPhone (iOS 26+) via App Store; Mac app (macOS 26+, Apple silicon) as direct download per oscilla.ai/download, verified 2026-12-15. iPad support not confirmed.
  worksWith: null,
  engine: 'builtin', // runs 65 downloadable open models on-device per oscilla.ai/products (Llama 3.2, Gemma 4, Ministral 3, LFM3, Bonsai, ...) plus OSLO 1.5B; the inference runtime is not named in any public source
  license: 'Closed source', // no public repository found; store listing and site state no licence
  price: 'free', // App Store price 0.0 and oscilla.ai/download: "No subscription, no purchase" — verified 2026-12-15
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // iOS 26+ / macOS 26+ Apple silicon (M1+); no RAM figure given; floor depends on the model chosen
  stars: null,
  addedDate: '2026-10-04',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'www.oscilla.ai',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/oscilla-local-ai/id6759628356',
    web: 'https://www.oscilla.ai',
  },
  tagline: {
    en: 'Free iPhone and Mac app that runs 65 open models on-device, with voice, memory and OS Bridge',
    de: 'Kostenlose iPhone- und Mac-App, die 65 offene Modelle auf dem Gerät ausführt, mit Sprache, Gedächtnis und OS Bridge',
    fr: 'App gratuite iPhone et Mac qui exécute 65 modèles ouverts sur l’appareil, avec voix, mémoire et OS Bridge',
    ja: '65のオープンモデルを端末上で動かす、音声・メモリ・OS Bridge対応の無料iPhone・Macアプリ',
    zh: '免费iPhone与Mac应用，在设备端运行65个开源模型，支持语音、记忆与OS Bridge',
    es: 'App gratuita para iPhone y Mac que ejecuta 65 modelos abiertos en el dispositivo, con voz, memoria y OS Bridge',
    pt: 'App gratuito para iPhone e Mac que executa 65 modelos abertos no dispositivo, com voz, memória e OS Bridge',
    ar: 'تطبيق iPhone وMac مجاني يشغّل 65 نموذجًا مفتوحًا على الجهاز، مع الصوت والذاكرة وOS Bridge',
    ko: '65개 오픈 모델을 기기에서 실행하는 음성·메모리·OS Bridge 지원 무료 아이폰·맥 앱',
  },
  reviewSlug: 'oscilla-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: {
    date: '2026-12-15', // 2.4.0 = iOS version on the App Store (iTunes lookup API) on that date; changelog lists Mac 2.0.9
    version: '2.4.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/oscilla-local-ai/id6759628356',
  },
  // Comparison attributes: each value taken from the App Store listing on 2026-10-04; a missing key = not stated there, never false.
  compare: { voice: true, offline: true, modelDownloads: true, visionInput: true },
  lastVerifiedDate: '2026-12-15',
  lastUpstreamUpdate: '2026-12-09', // App Store currentVersionReleaseDate for 2.4.0 (iTunes lookup API), read 2026-12-15
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/oscilla-local-ai/id6759628356',
  // HQ: privacy policy (updated 2026-12-09) names Martechia LLC dba Oscilla, mailing address 915 L ST NW, Washington, DC, United States.
  hqCountry: 'US',
  hqCountrySource: 'https://www.oscilla.ai/privacy/',
}
