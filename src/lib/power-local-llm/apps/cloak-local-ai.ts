// Local AI App Directory — Polyaura Cloak: Offline AI, formerly Cloak: Local AI (layer: mobile / iPhone, iPad)
// Added 2026-10-30 on request. Re-verified 2026-12-20: App Store id6781878402, iTunes lookup (v1.2.17 released 2026-12-17, iOS/iPadOS 18.0+,
// English only, 4 ratings, 18.5 MB; price $19.99 US / 22,99 EUR DE-ES-FR / JPY 3,000 / KRW 33,000 / BRL 129,90), polyaura.com/cloak, /changelog
// and /privacy (last updated 2026-12-19). The Mac listing id6821064382 (Cloak: Local AI Chat) was not found in any checked storefront on
// 2026-12-20 and polyaura.com/cloak/mac/ forwards to the iPhone page.
// LOCALITY = local: chat, Voice Memos and Recap run on the device. Network paths per the policy: model downloads from Hugging Face, an optional
// setup survey and OPT-IN daily feature-use counts (off by default; no device identifier). Model name not published. Closed source.
// Not tested hands-on; no maker contact.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cloak-local-ai',
  name: 'Polyaura Cloak: Offline AI',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // on-device after a one-time model download; optional survey + opt-in usage counts (no content, no identifiers, per the policy)
  platforms: ['ios'], // iPhone/iPad (iOS/iPadOS 18.0+)
  worksWith: ['Apple Intelligence', 'Hugging Face'], // Apple Intelligence answers until the model is ready; models are downloaded from Hugging Face
  engine: 'builtin', // one recommended model chosen and downloaded by the app; no model picker, model name not published
  license: 'Closed source', // no public repository found
  price: 'paid', // one-time purchase $19.99 (US); no subscription or in-app purchases per polyaura.com (read 2026-12-20)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // model and its size are not stated
  stars: null,
  addedDate: '2026-10-30',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'polyaura.com/cloak', // official product page; the App Store listing is in storeLinks
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402',
    web: 'https://polyaura.com/cloak/',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6781878402 (paid download, iOS/iPadOS 18.0+, v1.2.17 released 2026-12-17); no other install path, read 2026-12-20',
  tagline: {
    en: 'Paid-once iPhone and iPad chat app that prepares one recommended model and answers on the device, with Voice Memos and Recap',
    de: 'Chat-App für iPhone und iPad zum Einmalkauf, die ein empfohlenes Modell vorbereitet und auf dem Gerät antwortet, mit Sprachmemos und Recap',
    fr: 'Appli de chat à achat unique pour iPhone et iPad qui prépare un modèle recommandé et répond sur l’appareil, avec mémos vocaux et Recap',
    ja: '推奨モデルを準備して端末内で回答する、買い切りのiPhone・iPad向けチャットアプリ。ボイスメモとRecapあり',
    zh: '一次性付费的 iPhone 和 iPad 聊天应用：准备一个推荐模型并在设备上作答，带语音备忘录和 Recap',
    es: 'App de chat de pago único para iPhone y iPad que prepara un modelo recomendado y responde en el dispositivo, con notas de voz y Recap',
    pt: 'App de chat de pagamento único para iPhone e iPad que prepara um modelo recomendado e responde no aparelho, com Notas de Voz e Recap',
    ar: 'تطبيق دردشة بشراء لمرة واحدة لأجهزة iPhone وiPad يجهّز نموذجًا موصى به ثم يجيب على الجهاز، مع مذكرات صوتية وRecap',
    ko: '추천 모델을 준비해 기기에서 답하는 1회 구매형 iPhone·iPad 채팅 앱. 음성 메모와 Recap 제공',
  },
  // Comparison attributes, read 2026-10-30 (rechecked 2026-12-20): offline (policy: the AI works without internet once the model is downloaded), modelDownloads (the app
  // downloads its model from Hugging Face, but the user cannot choose it). importModels,
  // visionInput, voice (Voice Memos are transcribed by Apple speech recognition, which is not model voice I/O), ollama, customEndpoint, mcp and
  // fileChat are not stated for the chat — left unset, never false.
  compare: { offline: true, modelDownloads: true },
  reviewSlug: 'cloak-local-ai-review',
  pqReview: {
    date: '2026-12-20',
    version: '1.2.17',
    versionSourceUrl: 'https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402',
  },
  verdict: 'Worth a look for iPhone and iPad owners who want setup-free on-device chat as a $19.99 one-time purchase and accept that the model is unnamed, the code is closed and no hands-on test was done here.',
  lastVerifiedDate: '2026-12-20',
  lastUpstreamUpdate: '2026-12-17', // App Store version 1.2.17 (iTunes lookup currentVersionReleaseDate 2026-12-17T16:26:16Z); no stale warning
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/polyaura-cloak-offline-ai/id6781878402',
}
