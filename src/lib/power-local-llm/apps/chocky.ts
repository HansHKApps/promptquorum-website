// Local AI App Directory — Chocky: offline AI assistant for iPhone, iPad and Mac with a small model built into the download (layer: mobile)
// Added 2026-12-07 after the maker (seller name on the App Store: Mark Glen Barry) emailed the owner and disclosed that the app is his own.
// Facts verified 2026-12-07 against chocky.app (home, /privacy "last updated 11 November 2026", /support, /local-llm-iphone, /offline-ai-apps-iphone)
// and the App Store listing / iTunes lookup (id6829019066: version 1.2, current version dated 2026-12-01, first release 2026-11-15, iOS 17.0+, 3,782,149,120 bytes, US $0.99, 12+).
// Locality = local: the maker and its privacy policy say the assistant model (Qwen3 0.6B, built into the download), voice, encyclopedia and facts database run on the device, with no account and no Chocky servers.
// Optional internet features (weather, news, email, Wikipedia lookups, area chat over Nostr/Tor) and an optional "Answers by" setting that sends questions to the user's own ChatGPT or Claude account are opt-in/switchable per the policy.
// Closed source, no public repository found. Not independently checked: no network capture, no hands-on test by PromptQuorum. The model scores on chocky.app/local-llm-iphone are the maker's own numbers (one English question set, maker's retrieval step).
// Prices per App Store storefront (iTunes lookup 2026-12-07): US $0.99, DE EUR 0,99, ES EUR 0,99, JP JPY 150, BR R$ 6,90, KR KRW 1,100, SA SAR 4.99. The lookup returned no listing for the French and mainland-China storefronts.
// HQ country: NOT set. The privacy policy, support page and site name no country, company address or governing law; the App Store seller is an individual. Owner rule 2026-11-18: leave unset when not clear.
// Last upstream update: 2026-12-01 (App Store current version date). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chocky',
  name: 'Chocky',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // privacy policy: AI models, voice and encyclopedia run on the device; internet features are optional and can be switched off in Settings
  platforms: ['ios', 'ipados', 'mac', 'watchos'], // iPhone/iPad (iOS 17+), Mac with Apple silicon (M1 or later) per the support page, Apple Watch app since version 1.2; no Android
  worksWith: ['Qwen3', 'Qwen3.5', 'Ministral 3', 'Gemma 3n'], // Qwen3 0.6B is built in; the others are optional downloads from Hugging Face (chocky.app/local-llm-iphone)
  engine: 'builtin', // ships its own model and runs optional GGUF downloads itself; "Answers by" can instead use the user's own ChatGPT or Claude account
  license: 'Closed source',
  price: 'paid', // US $0.99 once for iPhone, iPad and Mac, Family Sharing, no subscription (App Store and chocky.app)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM minimum stated; the maker's page says built-in model fits a 4 GB iPhone, Qwen3 1.7B needs about 6 GB, 4B models about 8 GB
  stars: null, // no public source repository
  addedDate: '2026-12-07',
  status: 'listed',
  uses: ['phone', 'chat', 'audio'],
  url: 'chocky.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/chocky-offline-ai-assistant/id6829019066',
    web: 'https://chocky.app',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6829019066 checked 2026-12-07: $0.99, iOS 17.0+, version 1.2, about 3.78 GB; the model (Qwen3 0.6B), voice and offline encyclopedia are inside the download, so no model download is needed before it answers',
  tagline: {
    en: 'Offline assistant for iPhone, iPad and Mac with a small local AI model built into the download, voice answers and a one-time $0.99 price',
    de: 'Offline-Assistent für iPhone, iPad und Mac mit einem kleinen lokalen KI-Modell im Download, Sprachantworten und einem einmaligen Preis von 0,99 $',
    fr: 'Assistant hors ligne pour iPhone, iPad et Mac avec un petit modèle d’IA locale intégré au téléchargement, réponses vocales et prix unique de 0,99 $',
    ja: '小さなローカルAIモデルをダウンロードに内蔵し、音声で答えるiPhone・iPad・Mac向けオフラインアシスタント。価格は買い切り0.99ドル',
    zh: '下载包内置小型本地 AI 模型、可语音回答的 iPhone、iPad 和 Mac 离线助手，一次性付费 0.99 美元',
    es: 'Asistente sin conexión para iPhone, iPad y Mac con un pequeño modelo de IA local incluido en la descarga, respuestas por voz y pago único de 0,99 $',
    pt: 'Assistente offline para iPhone, iPad e Mac com um pequeno modelo de IA local incluído no download, respostas por voz e preço único de US$ 0,99',
    ar: 'مساعد دون اتصال لأجهزة iPhone وiPad وMac مع نموذج ذكاء اصطناعي محلي صغير ضمن التنزيل وإجابات صوتية وسعر لمرة واحدة 0.99 دولار',
    ko: '작은 로컬 AI 모델이 다운로드에 포함된 iPhone·iPad·Mac용 오프라인 어시스턴트로, 음성 답변을 지원하며 일회성 0.99달러입니다',
  },
  // Comparison attributes (mobile-chat segment) from chocky.app and the App Store listing, verified 2026-12-07: answers with no internet right after install (model built in),
  // optional in-app model downloads, a user-supplied .gguf file can be added (chocky.app/local-llm-iphone), and voice input/output. Image input to the chat model is not stated
  // (the camera is described for plant identification and sign translation), so that key is omitted (never false).
  compare: { offline: true, importModels: true, modelDownloads: true, voice: true },
  reviewSlug: 'chocky-review',
  pqReview: {
    date: '2026-12-07',
    version: '1.2',
    versionSourceUrl: 'https://apps.apple.com/us/app/chocky-offline-ai-assistant/id6829019066',
  },
  verdict: 'Best for iPhone, iPad and Mac owners on iOS 17 or later who want a local AI assistant that, per its maker, answers by voice or text with no internet right after install, for a one-time $0.99; limited by closed source, a large 3.8 GB download, a small built-in model that can be wrong, an app only weeks old with almost no store ratings, and privacy and test claims PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-07',
  lastUpstreamUpdate: '2026-12-01', // App Store: version 1.2, current version release date 2026-12-01 (iTunes lookup, read 2026-12-07)
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/chocky-offline-ai-assistant/id6829019066',
}
