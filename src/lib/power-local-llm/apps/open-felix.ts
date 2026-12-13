// Local AI App Directory — Open Felix (layer: desktop)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'open-felix',
  name: 'Open Felix',
  categories: ['autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: null,
  engine: 'both',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // per openfelix.com: "Runs local on Apple Silicon" using Qwen 3.5 via MLX for on-device inference (escalating to cloud models for complex tasks); the GitHub README lists about 1-6 GB for the local Qwen 3.5 models, no system minimum, but local mode requires Apple Silicon's GPU via MLX, not a CPU-only path — verified 2026-09-13
  stars: null,
  // Latest commit and only GitHub release (v0.1.0) in fspecii/openfelix, checked 2026-12-13.
  lastUpstreamUpdate: '2026-03-06',
  lastUpstreamUpdateSource: 'https://github.com/fspecii/openfelix/releases/tag/v0.1.0',
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['agent'],
  url: 'openfelix.com',
  tagline: {
    en: 'macOS agent, local on Apple Silicon or escalates to cloud',
    de: 'macOS-Agent, lokal auf Apple Silicon oder Cloud-Eskalation',
    fr: 'Agent macOS, local sur Apple Silicon ou bascule vers le cloud',
    ja: 'macOSエージェント、Apple Siliconでローカル実行またはクラウドへエスカレーション',
    zh: 'macOS 智能体，在 Apple Silicon 本地运行或切换至云端',
    es: 'Agente para macOS, local en Apple Silicon o escala a la nube',
    pt: 'Agente para macOS, local em Apple Silicon ou nuvem',
    ar: 'وكيل لـmacOS، محلي على Apple Silicon أو ينتقل إلى السحابة',
    ko: 'macOS 에이전트, Apple Silicon에서 로컬 실행 또는 클라우드로 전환',
  },
  reviewSlug: 'open-felix-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true, codeExecution: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
}
