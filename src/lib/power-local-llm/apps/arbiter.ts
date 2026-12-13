// Local AI App Directory — Arbiter (layer: mobile)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'arbiter',
  name: 'Arbiter',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['ios', 'mac'],
  worksWith: ['LM Studio', 'Ollama'],
  engine: 'both',
  license: 'Closed source',
  price: 'free', // free; in-app purchases are optional tips (App Store, read 2026-12-13)
  hardware: { ramGb: 6, vramGb: null, cpuOnly: true }, // App Store listing (read 2026-12-13): iOS 18.4+ / macOS 15+, iPhone 13 Pro or later or 6 GB RAM recommended for smooth on-device use
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'apps.apple.com/app/arbiter-local-ai-chat/id6747954532',
  tagline: {
    en: 'iOS on-device chat models, or LAN to LM Studio/Ollama',
    de: 'iOS-On-Device-Chat-Modelle oder LAN-Verbindung zu LM Studio/Ollama',
    fr: 'Chat local iOS ou connexion LAN à LM Studio/Ollama',
    ja: 'iOSオンデバイスチャットモデル、またはLAN経由でLM Studio/Ollamaに接続',
    zh: 'iOS 本地聊天模型，或通过局域网连接 LM Studio/Ollama',
    es: 'Chat local en iOS o conexión LAN a LM Studio/Ollama',
    pt: 'Chat local no iOS ou conexão LAN com LM Studio/Ollama',
    ar: 'دردشة محلية على iOS أو اتصال عبر الشبكة المحلية بـLM Studio/Ollama',
    ko: 'iOS 온디바이스 채팅 모델, 또는 LAN으로 LM Studio/Ollama 연결',
  },
  reviewSlug: 'arbiter-local-ai-chat-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-11-16', // App Store (iTunes lookup) v0.3.0, read 2026-12-13
  lastUpstreamUpdateSource: 'https://apps.apple.com/app/arbiter-local-ai-chat/id6747954532',
}
