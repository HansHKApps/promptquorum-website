// Local AI App Directory — Cabin AI (layer: iPhone chat app with on-device models)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: getcabinai.com (home, /support, /privacy last updated 24 September 2026, /guides/offline-ai-iphone,
// /guides/cabin-ai-vs-chatgpt; robots.txt allows all) and the iTunes lookup API for id6815649499 (v1.6, currentVersionReleaseDate 2026-12-07,
// first release 2026-10-09, free, iOS 26.0 or later, 27 MB, English only, seller Polen Works, Unipessoal, LDA).
// HQ: the privacy policy states "a company registered in Portugal" (no street address) -> PT.
// Last upstream update: 2026-12-07 (App Store version 1.6) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cabin-ai',
  name: 'Cabin AI',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // maker: runs on the iPhone, works in Airplane Mode; online only to download models and packs
  platforms: ['ios'],
  worksWith: ['Apple Intelligence', 'MLX', 'Hugging Face'], // privacy policy: Apple on-device Foundation Model; models run through MLX; downloads from Hugging Face
  engine: 'builtin',
  license: 'Closed source',
  price: 'free', // site: no subscription, no in-app purchases, no ads; App Store: Free
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat'],
  url: 'getcabinai.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499',
    web: 'https://getcabinai.com',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6815649499 (iTunes lookup) shows version 1.6, free, iOS 26.0 or later, 27 MB; standard App Store install, no terminal step; models download inside the app',
  hqCountry: 'PT',
  hqCountrySource: 'https://getcabinai.com/privacy',
  tagline: {
    en: 'Free iPhone chat app that runs Apple’s built-in model or downloaded Qwen, Gemma and Ministral models offline, with offline knowledge packs; needs iOS 26',
    de: 'Kostenlose iPhone-Chat-App, die Apples integriertes Modell oder geladene Modelle Qwen, Gemma und Ministral offline ausführt, mit Offline-Wissenspaketen; braucht iOS 26',
    fr: 'Application de chat gratuite pour iPhone qui exécute le modèle intégré d’Apple ou les modèles Qwen, Gemma et Ministral téléchargés hors ligne, avec des packs de connaissances hors ligne ; exige iOS 26',
    ja: 'Appleの内蔵モデル、またはダウンロードしたQwen・Gemma・Ministralをオフラインで動かす無料のiPhoneチャットアプリ。オフライン知識パック付きでiOS 26が必要',
    zh: '免费的 iPhone 聊天应用，可离线运行苹果内置模型或下载的 Qwen、Gemma、Ministral 模型，并带离线知识包；需要 iOS 26',
    es: 'App de chat gratuita para iPhone que ejecuta sin conexión el modelo integrado de Apple o los modelos Qwen, Gemma y Ministral descargados, con paquetes de conocimiento sin conexión; requiere iOS 26',
    pt: 'App de chat gratuito para iPhone que executa offline o modelo integrado da Apple ou os modelos Qwen, Gemma e Ministral baixados, com pacotes de conhecimento offline; exige iOS 26',
    ar: 'تطبيق دردشة مجاني لـ iPhone يشغّل نموذج Apple المدمج أو نماذج Qwen وGemma وMinistral المنزّلة دون اتصال، مع حزم معرفة دون اتصال؛ يتطلب iOS 26',
    ko: 'Apple 내장 모델이나 내려받은 Qwen·Gemma·Ministral 모델을 오프라인으로 실행하는 무료 iPhone 채팅 앱으로, 오프라인 지식 팩을 제공하며 iOS 26이 필요함',
  },
  // Comparison attributes (mobile chat segment), verified 2026-12-26 against getcabinai.com; a missing key = not stated there, never false.
  compare: { offline: true, modelDownloads: true, visionInput: true },
  reviewSlug: 'cabin-ai-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.6',
    versionSourceUrl: 'https://apps.apple.com/us/app/cabin-ai-offline-private/id6815649499',
  },
  verdict: 'Best for people with a recent iPhone on iOS 26 who want a free offline chat app with a few small models and offline knowledge packs; limited by iPhone-only support, closed source, no published speed figures and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-07', // App Store version 1.6, currentVersionReleaseDate via iTunes lookup, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6815649499',
}
