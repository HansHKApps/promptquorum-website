// Local AI App Directory — TypingMind (layer: chat client / front end; web app with a macOS app, bring-your-own-key, can connect to local model servers, so hybrid).
// Added 2026-12-24 from the owner's list (Group A; the list is only a pointer). NOT hands-on tested; no maker outreach; no founder-review badge.
// Sources read 2026-12-24: typingmind.com (home: "The private frontend for AI"), typingmind.com/buy (plans, FAQ), docs.typingmind.com (Ollama, LM Studio, Local AI, "Set up HTTPS for Custom Models on TypingMind MacApp",
// Static Self-host FAQs and package pages, Privacy Policy (Last Updated September 19, 2026), Terms of Service (Last updated September 17, 2026), "TypingMind Pricing 2026" (prices checked November 9, 2026), "TypingMind Review (2026)"),
// feedback.typingmind.com/changelog (newest entry Dec 22, 2026).
// Local vs cloud (maker statements, attributed in the review): by default a static web app; "All of your data - including API keys, chat history, prompts, and messages - is stored locally on your device's browser using Local Storage and IndexedDB";
// requests to AI providers go "directly from your device's browser to the AI provider's server" (optional opt-in proxy; opt-in TypingMind Cloud sync). Local models: any model served through an OpenAI-compatible endpoint, with docs for Ollama,
// LM Studio and LocalAI; the macOS and Setapp versions block plain http, so a local HTTPS proxy is needed there. TypingMind runs no model itself -> engine external, locality hybrid.
// Prices (maker's buy page, USD, one-time): Standard $39, Extended $79, Premium $99 (shown reduced from $198), Bulk license $395 (up to 10 users, 50 devices); 14-day money-back; 5 devices per key. API usage billed by the providers.
// Licence: not open source (self-host FAQ: "the app is not open-source"; the self-host package is compiled code on github.com/TypingMind/typingmind).
// HQ: Terms of Service name Typing Technology Co. Ltd. and are governed by the laws of Singapore (16.1); the privacy policy names no country (EU representative Prighter) -> SG.
// Last upstream update: 2026-12-22 (changelog: Claude Opus 5.6 and Claude Sonnet 5.6) -> NOT stale (3-month rule). No version number published -> no pqReview.
// 2027-01-01: changelog re-read (newest entry Dec 31, 2026); buy-page prices unchanged.
// Platform roundups (intake step 4b): N/A. The tile lists no ios/android; the maker only says it installs as a PWA on phones (not a store app).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'typingmind',
  name: 'TypingMind',
  categories: ['general-chat-clients'],
  interfaces: ['web', 'desktop'],
  locality: 'hybrid', // runs no model itself; connects to cloud providers with your own keys and, per the maker's docs, to local servers such as Ollama and LM Studio
  platforms: ['mac', 'web'], // web app; macOS app and Setapp version per docs; phones via PWA install (not a store app)
  worksWith: ['Ollama', 'LM Studio', 'LocalAI'],
  engine: 'external', // no built-in model engine: models come from provider APIs or a local OpenAI-compatible endpoint
  license: 'Proprietary (closed source)', // self-host FAQ: "the app is not open-source"
  price: 'paid', // one-time license: Standard $39, Extended $79, Premium $99, Bulk $395 (typingmind.com/buy, USD, read 2026-12-24); API usage billed by providers
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no hardware figure stated; local models depend on the server you run
  stars: null, // closed source; the self-host package repo is not the app's source
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat'],
  url: 'typingmind.com',
  storeLinks: {
    web: 'https://www.typingmind.com',
    github: 'https://github.com/TypingMind/typingmind',
  },
  installEffort: 'hosted',
  installEvidence: 'typingmind.com checked 2026-12-24: runs in the browser (no install); docs describe a macOS app and a Setapp version, and a PWA install on phones and tablets; static self-host package on GitHub for a license holder',
  hqCountry: 'SG',
  hqCountrySource: 'https://docs.typingmind.com/security-and-compliance/terms-of-service', // Terms: Typing Technology Co. Ltd., governed by the laws of Singapore (16.1)
  tagline: {
    en: 'Chat front end for your own AI provider keys and local model servers; one-time license from $39',
    de: 'Chat-Oberfläche für eigene API-Schlüssel und lokale Modellserver; einmalige Lizenz ab 39 $',
    fr: 'Interface de chat pour vos propres clés d’API et serveurs de modèles locaux ; licence unique dès 39 $',
    ja: '自分のAPIキーとローカルモデルサーバーに接続するチャット用フロントエンド。買い切りライセンスは39ドルから',
    zh: '可连接自有 API 密钥和本地模型服务器的聊天前端；一次性许可 $39 起',
    es: 'Interfaz de chat para tus propias claves de API y servidores de modelos locales; licencia única desde 39 $',
    pt: 'Interface de chat para suas próprias chaves de API e servidores de modelos locais; licença única a partir de US$ 39',
    ar: 'واجهة محادثة لمفاتيح API الخاصة بك وخوادم النماذج المحلية؛ ترخيص لمرة واحدة بدءًا من 39 دولارًا',
    ko: '직접 보유한 API 키와 로컬 모델 서버에 연결하는 채팅 프런트엔드. 일회성 라이선스 39달러부터',
  },
  // Maker's docs (Ollama, LM Studio, Local AI pages; Add custom model: API type + endpoint URL; plugins/MCP; document upload; voice input) read 2026-12-24; a missing key = not stated, never false.
  compare: { builtInEngine: false, ollama: true, customEndpoint: true, mcp: true, fileChat: true, voice: true },
  reviewSlug: 'typingmind-review',
  verdict: 'Best for people who already use several AI providers and want one paid chat front end with a one-time license and the option to connect their own local model server; limited by closed source, local models needing a technical setup (plus a local HTTPS proxy in the macOS app), and speed and quality that PromptQuorum could not check.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31', // newest changelog entry (AI can read Knowledge Base files directly), read 2027-01-01
  lastUpstreamUpdateSource: 'https://feedback.typingmind.com/changelog',
}
