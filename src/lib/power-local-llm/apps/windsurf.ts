// Local AI App Directory — Windsurf (layer: ide)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'windsurf',
  name: 'Windsurf',
  categories: ['ai-code-editors', 'code-assistants-ide-plugins'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'external',
  license: 'Closed source',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per docs.windsurf.com system-requirements pages, checked 2026-09-13 — only OS/glibc/IDE-version minimums documented (e.g. glibc >= 2.28 on Linux), no RAM/VRAM figures; depends entirely on the LLM backend the user configures, no fixed floor of its own
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['code'],
  url: 'devin.ai/desktop',
  tagline: {
    en: 'Devin Desktop (formerly Windsurf): AI code editor with agents',
    de: 'Devin Desktop (früher Windsurf): KI-Code-Editor mit Agenten',
    fr: 'Devin Desktop (ex-Windsurf) : éditeur de code IA avec agents',
    ja: 'Devin Desktop（旧Windsurf）：エージェント搭載のAIコードエディタ',
    zh: 'Devin Desktop（原 Windsurf）：带智能体的 AI 代码编辑器',
    es: 'Devin Desktop (antes Windsurf): editor de código IA con agentes',
    pt: 'Devin Desktop (antigo Windsurf): editor de código IA com agentes',
    ar: 'Devin Desktop (سابقاً Windsurf): محرر أكواد بوكلاء ذكاء اصطناعي',
    ko: 'Devin Desktop(구 Windsurf): 에이전트 기반 AI 코드 에디터',
  },
  reviewSlug: 'windsurf-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { mcp: true, jetbrains: true, agentMode: true, autocomplete: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-09', // official changelog (3.17.16), read 2026-12-12
  lastUpstreamUpdateSource: 'https://docs.devin.ai/desktop/changelog',
}
