// Local AI App Directory — OpenClient (layer: mobile/desktop chat client for your own server)
// Added 2026-10-24 on the owner's request (link to the maker's product page). Facts read on 2026-10-24 from: the maker's page
// arturocarreterocalvo.com/openclient-llm and its privacy page (policy dated 15 July 2026), the GitHub repo artcc/openclient-llm
// (README, AGPL-3.0 licence field, Releases), and the App Store listing id6761379499 via the iTunes lookup API (free in the US, DE, FR,
// JP, ES, BR and KR storefronts; v1.7.30 current since 2026-10-23). No hands-on testing, no maker comment yet.
// Refreshed 2026-12-18: since App Store v1.8.0 (2026-12-18) it also runs models on the device (Apple Intelligence or a downloaded MLX model)
// and names LM Studio as a server (App Store notes, GitHub README, maker's site, privacy policy and terms dated 2026-12-14). `locality` stays
// hybrid because the user chooses between on-device and server models. Free; optional tips/subscriptions (US $2.99 to $8.99, checked 2026-12-18).
// No company country is named on the privacy or terms pages, so no hqCountry.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openclient',
  name: 'OpenClient',
  categories: ['general-chat-clients'],
  interfaces: ['mobile', 'desktop'],
  locality: 'hybrid', // client for a server the user configures (Ollama, LiteLLM or any OpenAI-compatible API); that server may forward to cloud providers
  platforms: ['ios', 'mac'], // iPhone, iPad (App Store) and Mac (App Store + signed .dmg on GitHub Releases); all need version 26 of the OS
  worksWith: ['Ollama', 'LiteLLM', 'LM Studio', 'OpenAI-compatible servers', 'MLX', 'Apple Foundation Models'],
  engine: 'both', // runs MLX / Apple Foundation Models on the device AND connects to servers (README, v1.8.0 notes, read 2026-12-18)
  license: 'AGPL-3.0', // GitHub API licence field spdx AGPL-3.0 + README, read 2026-10-24
  price: 'free', // App Store price "Free" in 7 storefronts; privacy page mentions voluntary StoreKit purchases (README: tip jar)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // needs iOS/iPadOS/macOS 26.6; on-device use depends on the device, server use on the server
  stars: 45, // github.com/artcc/openclient-llm via GitHub API, read 2026-12-18
  addedDate: '2026-10-24',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'arturocarreterocalvo.com/openclient-llm',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/id6761379499',
    github: 'https://github.com/artcc/openclient-llm',
  },
  installEffort: 'installer', // see InstallEffortKey in ./types.ts
  installEvidence: 'App Store listing id6761379499 (free, iPhone/iPad/Mac, v1.8.0 updated 2026-12-18); GitHub Releases v1.8.5-build-162 (2026-12-15) ships a macOS .dmg, which the README calls signed and notarized; a TestFlight beta also exists. checked 2026-12-18',
  tagline: {
    en: 'Free, open-source iPhone, iPad and Mac chat app: on-device models or your own Ollama, LM Studio or LiteLLM server',
    de: 'Kostenlose, quelloffene Chat-App für iPhone, iPad und Mac: Modelle auf dem Gerät oder eigener Ollama-, LM-Studio- oder LiteLLM-Server',
    fr: 'App de chat gratuite et open source pour iPhone, iPad et Mac : modèles sur l’appareil ou votre serveur Ollama, LM Studio ou LiteLLM',
    ja: '端末上のモデルか自分のOllama・LM Studio・LiteLLMサーバーを使う、無料のオープンソースiPhone/iPad/Mac用チャットアプリ',
    zh: '免费开源的 iPhone、iPad 和 Mac 聊天应用：设备端模型，或你自己的 Ollama、LM Studio、LiteLLM 服务器',
    es: 'App de chat gratuita y de código abierto para iPhone, iPad y Mac: modelos en el dispositivo o tu servidor Ollama, LM Studio o LiteLLM',
    pt: 'App de chat gratuito e de código aberto para iPhone, iPad e Mac: modelos no aparelho ou seu servidor Ollama, LM Studio ou LiteLLM',
    ar: 'تطبيق دردشة مجاني ومفتوح المصدر لـ iPhone وiPad وMac: نماذج على الجهاز أو خادم Ollama أو LM Studio أو LiteLLM الخاص بك',
    ko: '기기 내 모델 또는 직접 운영하는 Ollama·LM Studio·LiteLLM 서버를 쓰는 무료 오픈소스 iPhone·iPad·Mac 채팅 앱',
  },
  mcpSupport: true, // README: MCP tools exposed through the LiteLLM backend can be discovered, enabled and run from the chat bar
  reviewSlug: 'openclient-review',
  // Comparison attributes (desktop + mobile chat segments), each read from the README / maker's page on 2026-10-24, engine re-read 2026-12-18; a missing key = not stated, never false.
  compare: { builtInEngine: true, ollama: true, customEndpoint: true, mcp: true, voice: true, visionInput: true },
  pqReview: {
    date: '2026-12-18',
    version: '1.8.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/id6761379499',
  },
  verdict: 'Best for Apple users who want one native, open-source app for on-device chat and their own Ollama, LM Studio or LiteLLM server; requires OS 26.6, on-device use needs supported hardware, and the project is under nine months old with a single maintainer.',
  lastVerifiedDate: '2026-12-18',
  lastUpstreamUpdate: '2026-12-23', // App Store v1.8.10 current version date 2026-12-23T17:31Z (iTunes lookup, read 2026-12-26); newest GitHub release v1.8.10 2026-12-21
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/id6761379499',
}
