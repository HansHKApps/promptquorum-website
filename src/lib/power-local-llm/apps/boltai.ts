// Local AI App Directory — BoltAI (layer: desktop)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'boltai',
  name: 'BoltAI',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'both',
  license: 'Closed source',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // official site (boltai.com) states only macOS 13+ / Intel & Apple Silicon support, no minimum RAM; hardware floor depends on the local or cloud backend the user configures, verified 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['chat'],
  url: 'boltai.com',
  tagline: {
    en: 'Native macOS desktop AI client with Ollama support',
    de: 'Nativer macOS-Desktop-KI-Client mit Ollama-Unterstützung',
    fr: 'Client IA de bureau natif pour macOS avec prise en charge d\'Ollama',
    ja: 'Ollama対応のネイティブmacOSデスクトップAIクライアント',
    zh: '原生macOS桌面AI客户端,支持Ollama',
    es: 'Cliente de IA de escritorio nativo para macOS con soporte para Ollama',
    pt: 'Cliente de IA de desktop nativo para macOS com suporte a Ollama',
    ar: 'عميل ذكاء اصطناعي مكتبي أصلي لنظام macOS مع دعم Ollama',
    ko: 'Ollama를 지원하는 네이티브 macOS 데스크톱 AI 클라이언트',
  },
  reviewSlug: 'boltai-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { ollama: true, mcp: true, fileChat: true, voice: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-01', // official changelog, BoltAI 3.1.2 (build 306) dated 2026-12-01, read 2026-12-26
  lastUpstreamUpdateSource: 'https://boltai.com/changelog',
}
