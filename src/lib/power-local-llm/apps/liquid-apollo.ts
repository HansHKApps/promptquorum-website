// Local AI App Directory — Liquid Apollo (layer: mobile)
// Hybrid local + cloud chat client by Liquid AI, Inc. — on-device Liquid AI LFM models,
// plus OpenRouter cloud access (bring-your-own API key) and custom self-hosted backend
// support (LM Studio, Ollama). locality is 'hybrid', not 'local' — see liquid-apollo-review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'liquid-apollo',
  name: 'Liquid Apollo',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['ios', 'mac', 'android'],
  worksWith: ['OpenRouter', 'LM Studio', 'Ollama'],
  engine: 'both',
  license: 'Closed source',
  price: 'free',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null }, // per liquid.ai's own LEAP/Apollo launch post (liquid.ai/blog/liquid-ai-launches-leap-and-apollo...): compact LFM2 models are "lightweight enough for modern phones with as little as 4GB of RAM"; mobile SoC uses on-device NPU/GPU rather than discrete VRAM, so cpuOnly doesn't cleanly apply, verified 2026-09-13
  stars: null,
  addedDate: '2026-09-12',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'apps.apple.com/us/app/liquid-apollo/id6448019325',
  tagline: {
    en: 'On-device LFM chat, plus OpenRouter cloud and custom backends',
    de: 'On-Device-LFM-Chat, plus OpenRouter-Cloud und Custom Backends',
    fr: 'Chat LFM local, plus cloud OpenRouter et backends personnalisés',
    ja: 'オンデバイスLFMチャット、プラスOpenRouterクラウドとカスタムバックエンド',
    zh: '本地LFM聊天，附带OpenRouter云端和自定义后端',
    es: 'Chat LFM local, más nube OpenRouter y backends personalizados',
    pt: 'Chat LFM local, mais nuvem OpenRouter e backends personalizados',
    ar: 'محادثة LFM محلية، بالإضافة إلى سحابة OpenRouter وخوادم مخصصة',
    ko: '온디바이스 LFM 채팅, 플러스 OpenRouter 클라우드 및 커스텀 백엔드',
  },
  reviewSlug: 'liquid-apollo-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { modelDownloads: true },
  pqReview: { date: '2026-12-23', version: '2.3.5', versionSourceUrl: 'https://apps.apple.com/us/app/liquid-apollo/id6448019325' }, // App Store 2.3.5 released 2026-12-21; ratings 4.5 / 703; read 2026-12-23
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-22', // newer of App Store 2.3.5 (2026-12-21) and Google Play "Updated on" (2026-12-22), both read 2026-12-23
  lastUpstreamUpdateSource: 'https://play.google.com/store/apps/details?id=ai.liquid.chatapp',
  hqCountry: 'US', // privacy policy lists Liquid AI, Inc., 314 Main Street, Cambridge, Massachusetts 02142; terms name a Delaware corporation (read 2026-12-23)
  hqCountrySource: 'https://www.liquid.ai/privacy-policy',
}
