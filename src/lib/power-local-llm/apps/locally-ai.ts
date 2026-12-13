// Local AI App Directory — Locally AI (layer: mobile)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'locally-ai',
  name: 'Locally AI',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['ios', 'mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'free', // App Store listing: Free, no in-app purchases listed (read 2026-10-23)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // per www.locallyai.app: "Available for recent iPhone, iPad, and Mac models," "optimized specifically for Apple Silicon chips" — no numeric RAM figure or explicit GPU requirement published; Apple Silicon devices have no discrete VRAM, so cpuOnly is genuinely unclear from the source, checked 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'www.locallyai.app',
  tagline: {
    en: 'Runs open models on-device on iPhone/iPad/Mac via MLX',
    de: 'Führt offene Modelle On-Device aus, iPhone/iPad/Mac via MLX',
    fr: 'Modèles ouverts en local sur iPhone/iPad/Mac via MLX',
    ja: 'iPhone/iPad/MacでMLX経由でオープンモデルをオンデバイス実行',
    zh: '在 iPhone/iPad/Mac 上通过 MLX 本地运行开源模型',
    es: 'Modelos abiertos en el dispositivo, iPhone/iPad/Mac vía MLX',
    pt: 'Modelos abertos no dispositivo, iPhone/iPad/Mac via MLX',
    ar: 'يشغّل نماذج مفتوحة على الجهاز على iPhone/iPad/Mac عبر MLX',
    ko: 'iPhone/iPad/Mac에서 MLX로 오픈 모델을 온디바이스 실행',
  },
  reviewSlug: 'locally-ai-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { voice: true, offline: true, modelDownloads: true, visionInput: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-11-04', // App Store (iTunes lookup) v1.67.0, read 2026-12-13
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/locally-ai/id6741426692',
}
