// Local AI App Directory — Vanta: iPhone and iPad chat client for your own server, on-device GGUF/MLX models and your own API keys (layer: mobile)
// Slug is `vanta-client` on purpose: the site also covers Vanta (vanta.com), an unrelated compliance platform.
// Added 2026-12-12 after the developer (Ezel Bayraktar) emailed the owner and disclosed that the app is their own.
// Facts verified 2026-12-12 against the App Store listing / iTunes lookup (id6758898098: version 3.1.3, current version dated 2026-12-08, first release 2026-03-18,
// iOS 18.0+, about 66 MB, US $5.99, 7 US ratings), vantaclient.app (/privacy, /about, /pricing, /compatibility, /changelog, /faq, /docs/on-device) and github.com/EzeLLM/vanta (docs and issue tracker only, app not open source).
// Locality = hybrid: on-device GGUF/MLX and Apple Intelligence run on the phone; self-hosted servers and cloud APIs with the user's own key receive the request directly.
// Not hands-on tested, no network capture. No terms or imprint page (both 404 on 2026-12-12).
// Prices per App Store storefront (iTunes lookup 2026-12-12): US $5.99, DE/FR/ES EUR 6,99, JP JPY 1,000, CN CNY 38.00, BR R$ 19,90, KR KRW 9,900, SA SAR 24.99.
// HQ country: NOT set. The privacy policy, about, support and pricing pages name no country or governing law (the developer's personal GitHub profile says Istanbul; owner to decide).
// Last upstream update: 2026-12-08 (App Store current version date). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vanta-client',
  name: 'Vanta',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['ios', 'ipados'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'OpenRouter', 'Apple Foundation Models', 'Hugging Face', 'ModelScope'],
  engine: 'both',
  license: 'Closed source',
  price: 'paid', // US $5.99 once, no subscription, no in-app purchase (App Store, vantaclient.app/pricing)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null, // app is not open source; github.com/EzeLLM/vanta holds docs and issues only
  addedDate: '2026-12-12',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'vantaclient.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/id6758898098',
    web: 'https://vantaclient.app',
    github: 'https://github.com/EzeLLM/vanta',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6758898098 checked 2026-12-12: US $5.99, iOS 18.0+, version 3.1.3 (2026-12-08), about 66 MB; connected mode needs your own server or API key, on-device models download inside the app',
  tagline: {
    en: 'iPhone and iPad chat app for your own Ollama or LM Studio server, offline GGUF and MLX models, and your own API keys, bought once',
    de: 'Chat-App für iPhone und iPad für den eigenen Ollama- oder LM-Studio-Server, Offline-Modelle in GGUF und MLX und eigene API-Schlüssel, Einmalkauf',
    fr: 'Appli de chat pour iPhone et iPad : votre serveur Ollama ou LM Studio, des modèles GGUF et MLX hors ligne et vos clés API, en achat unique',
    ja: '自分のOllamaやLM Studioサーバー、オフラインのGGUF・MLXモデル、自分のAPIキーを使える、買い切りのiPhone・iPad向けチャットアプリ',
    zh: '连接自建 Ollama 或 LM Studio 服务器、离线运行 GGUF 和 MLX 模型、使用自有 API 密钥的 iPhone 和 iPad 聊天应用，一次买断',
    es: 'App de chat para iPhone y iPad para tu servidor Ollama o LM Studio, modelos GGUF y MLX sin conexión y tus claves API, en un solo pago',
    pt: 'App de chat para iPhone e iPad para o seu servidor Ollama ou LM Studio, modelos GGUF e MLX offline e suas chaves de API, em compra única',
    ar: 'تطبيق دردشة لـ iPhone وiPad لخادم Ollama أو LM Studio الخاص بك ونماذج GGUF وMLX دون اتصال ومفاتيح API خاصة بك، بشراء لمرة واحدة',
    ko: '직접 운영하는 Ollama·LM Studio 서버, 오프라인 GGUF·MLX 모델, 본인 API 키를 쓰는 iPhone·iPad 채팅 앱으로 한 번만 구매',
  },
  // mobile-chat attributes, all stated on the App Store listing / vantaclient.app 2026-12-12 (image input: vision-capable MLX or remote models; voice = input and read-aloud).
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true, voice: true },
  reviewSlug: 'vanta-client-review',
  pqReview: { date: '2026-12-12', version: '3.1.3', versionSourceUrl: 'https://apps.apple.com/us/app/id6758898098' },
  verdict: 'Best for iPhone and iPad owners on iOS 18 or later who want one paid-once chat app for their own Ollama or LM Studio server, offline GGUF or MLX models and their own API keys; limited by closed source, a price paid before trying, few store ratings, and privacy claims PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-12',
  lastUpstreamUpdate: '2026-12-08',
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/id6758898098',
}
