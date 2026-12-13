// Local AI App Directory — Ekorbia (layer: desktop)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ekorbia',
  name: 'Ekorbia',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac'], // Apple Silicon only since v0.8.0 (README, CHANGELOG)
  worksWith: ['Ollama', 'OpenAI API'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // ekorbia.com states no minimum spec; its own embeddings (nomic-embed-text) run CPU-only, but chat depends entirely on the connected Ollama/OpenAI backend, checked 2026-09-13; built-in engine needs Apple Silicon (8 GB+ for small models)
  stars: 2,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['chat'],
  url: 'ekorbia.com',
  tagline: {
    en: 'Free local AI app for Apple Silicon Macs with a built-in engine',
    de: 'Kostenlose App für lokale KI auf Macs mit Apple Silicon, eigene Engine',
    fr: 'App d’IA locale gratuite pour Mac Apple Silicon, moteur intégré',
    ja: 'Apple Silicon Mac向けの無料ローカルAIアプリ、エンジン内蔵',
    zh: '适用于 Apple Silicon Mac 的免费本地 AI 应用，内置引擎',
    es: 'App gratuita de IA local para Mac con Apple Silicon y motor propio',
    pt: 'App gratuito de IA local para Mac com Apple Silicon e mecanismo próprio',
    ar: 'تطبيق مجاني للذكاء الاصطناعي المحلي لأجهزة Mac بمعالج Apple Silicon بمحرك مدمج',
    ko: 'Apple Silicon Mac용 무료 로컬 AI 앱, 엔진 내장',
  },
  reviewSlug: 'ekorbia-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-12-13; a missing key = not stated there, never false.
  compare: { builtInEngine: true, ollama: true, customEndpoint: true, fileChat: true, voice: true },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2026-12-05', // GitHub release v0.9.0 and last push, read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/ekorbia/ekorbia-desktop/releases',
}
