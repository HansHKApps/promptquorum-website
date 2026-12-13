// Local AI App Directory — Chapper (layer: mobile)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chapper',
  name: 'Chapper',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['ios', 'mac'], // iPhone/iPad app; Apple Silicon Mac and Vision Pro run the iPad app; no Android app (App Store, chapper.app, read 2026-12-13)
  worksWith: ['LM Studio', 'OpenAI API'],
  engine: 'external',
  license: 'Closed source',
  price: 'freemium', // free with 20-conversation cap; one-time Pro and on-device purchases
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // official site (prevolut.uk) states no minimum RAM/hardware; connects to any LM Studio or OpenAI-compatible server, so the floor depends on that backend, verified 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'prevolut.uk',
  tagline: {
    en: 'Native Ollama and LM Studio mobile client',
    de: 'Nativer Mobile-Client für Ollama und LM Studio',
    fr: 'Client mobile natif pour Ollama et LM Studio',
    ja: 'OllamaとLM Studio対応のネイティブモバイルクライアント',
    zh: 'Ollama和LM Studio的原生移动客户端',
    es: 'Cliente móvil nativo para Ollama y LM Studio',
    pt: 'Cliente móvel nativo para Ollama e LM Studio',
    ar: 'عميل محمول أصلي لـOllama وLM Studio',
    ko: 'Ollama 및 LM Studio용 네이티브 모바일 클라이언트',
  },
  reviewSlug: 'chapper-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  lastVerifiedDate: null, // TODO: not derivable from source article
  // chapper.app lists 1.4.0 (no release date published); privacy policy and terms dated 2026-12-13.
  // Newest dated App Store release seen: 1.3.1, 2026-08-06. Read 2026-12-13.
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://prevolut.uk/products/chapper/privacy',
}
