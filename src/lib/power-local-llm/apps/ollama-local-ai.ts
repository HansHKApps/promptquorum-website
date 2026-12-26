// Local AI App Directory — AI Workspace: LLM & Terminal, formerly Ollama Local AI (layer: mobile)
// Added 2026-10-02 at the operator's request (Google Play package com.llmproxy). Re-verified 2026-12-13:
// renamed on Google Play, developer FreeRouter Team, 50K+ downloads, 4.5 stars / 561 reviews, updated
// 2026-11-28, version 1.74, free with ads and in-app purchases. Developer privacy policy dated 2026-11-26.
// NOT affiliated with the Ollama project. No license or public source found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ollama-local-ai',
  name: 'AI Workspace (Ollama Local AI)',
  categories: ['general-chat-clients', 'routers-gateways'],
  interfaces: ['mobile'],
  exposesApi: true, // seeded 2026-11-01 from the former `api-servers` category (taxonomy v2: API serving is a facet, not a category)
  locality: 'hybrid', // own Ollama servers and cloud providers; privacy policy also mentions downloaded GGUF models
  platforms: ['android'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'NVIDIA NIM', 'Hugging Face', 'MCP'],
  engine: 'both', // downloaded GGUF models (privacy policy) + external servers and providers
  license: 'Not stated', // License: not stated in the Google Play listing; no public source repository was identified. Do NOT infer a license from the separate Ollama project.
  price: 'freemium', // free tier with ads; in-app purchases
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // listing gives no RAM/Android-version floor; the on-device model size sets the real RAM need
  stars: null,
  addedDate: '2026-10-02',
  status: 'listed',
  uses: ['phone', 'serve', 'code', 'chat'],
  url: 'play.google.com/store/apps/details?id=com.llmproxy',
  storeLinks: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.llmproxy',
  },
  tagline: {
    en: 'Android client and LAN router for your Ollama servers and cloud AI, formerly Ollama Local AI',
    de: 'Android-Client und LAN-Router für eigene Ollama-Server und Cloud-KI, früher Ollama Local AI',
    fr: 'Client Android et routeur réseau pour serveurs Ollama et IA cloud, ex-Ollama Local AI',
    ja: '自前のOllamaサーバーとクラウドAI向けのAndroidクライアント兼LANルーター（旧Ollama Local AI）',
    zh: '连接自有 Ollama 服务器与云端 AI 的 Android 客户端与局域网路由器（原 Ollama Local AI）',
    es: 'Cliente y router Android para tus servidores Ollama e IA en la nube, antes Ollama Local AI',
    pt: 'Cliente e roteador Android para seus servidores Ollama e IA na nuvem, antes Ollama Local AI',
    ar: 'عميل وموجّه على أندرويد لخوادم Ollama والذكاء السحابي (Ollama Local AI سابقاً)',
    ko: '자체 Ollama 서버와 클라우드 AI용 Android 클라이언트 겸 LAN 라우터(이전 Ollama Local AI)',
  },
  // Comparison attributes: only what the listing or privacy policy states; a missing key = not stated.
  compare: {  },
  hqCountry: 'DE', // developer address in the Play "About the developer" section, read 2026-12-13
  hqCountrySource: 'https://play.google.com/store/apps/details?id=com.llmproxy',
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2026-11-28', // Google Play updated-on, read 2026-12-13
  lastUpstreamUpdateSource: 'https://play.google.com/store/apps/details?id=com.llmproxy',
  reviewSlug: 'ollama-local-ai-review',
  verdict: 'Worth a look if you want one Android app for your own Ollama server and several cloud providers; Android only, no published license or source, and its privacy policy describes analytics and ads.',
}
