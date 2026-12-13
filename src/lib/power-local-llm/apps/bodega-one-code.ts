// Local AI App Directory — Bodega One Code (layer: ide)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bodega-one-code',
  name: 'Bodega One Code',
  categories: ['ai-code-editors', 'code-assistants-ide-plugins'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'LocalAI', 'KoboldCpp'],
  engine: 'external',
  license: 'Closed source',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // official site (bodegaone.ai) states no minimum RAM/hardware; a bring-your-own-LLM client (Ollama/LM Studio/llama.cpp or cloud API keys) with no fixed floor of its own, verified 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['code'],
  url: 'www.bodegaone.ai',
  tagline: {
    en: 'Local-first AI coding IDE, BYOLLM via Ollama/LM Studio',
    de: 'Lokale KI-Coding-IDE, BYOLLM via Ollama/LM Studio',
    fr: 'IDE de code IA local-first, BYOLLM via Ollama/LM Studio',
    ja: 'ローカルファーストのAIコーディングIDE、Ollama/LM Studio対応BYOLLM',
    zh: '本地优先的AI编程IDE，通过Ollama/LM Studio自带模型',
    es: 'IDE de código con IA local-first, BYOLLM vía Ollama/LM Studio',
    pt: 'IDE de código com IA local-first, BYOLLM via Ollama/LM Studio',
    ar: 'بيئة تطوير محلية بالذكاء الاصطناعي، BYOLLM عبر Ollama/LM Studio',
    ko: '로컬 우선 AI 코딩 IDE, Ollama/LM Studio 지원 BYOLLM',
  },
  reviewSlug: 'bodega-one-code-review-2026', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, agentMode: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-11', // v1.0.0-beta.55, GitHub releases
  lastUpstreamUpdateSource: 'https://github.com/BodegaoneAI/bodegaone-releases/releases',
}
