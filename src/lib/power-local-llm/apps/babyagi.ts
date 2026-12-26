// Local AI App Directory — BabyAGI (layer: tools)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'babyagi',
  name: 'BabyAGI',
  categories: ['autonomous-agents'],
  interfaces: ['library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'library',
  license: 'MIT', // per README; the main repo has no LICENSE file (read 2026-12-22)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per github.com/yoheinakajima/babyagi README: no RAM/GPU requirements stated — a Python script that calls an LLM API, hardware floor depends entirely on the backend the user configures; verified 2026-09-13
  stars: 22367,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['agent'],
  url: 'github.com/yoheinakajima/babyagi',
  tagline: {
    en: 'Lightweight autonomous agent',
    de: 'Schlanker autonomer Agent',
    fr: 'Agent autonome léger',
    ja: '軽量自律エージェント',
    zh: '轻量级自主智能体',
    es: 'Agente autónomo ligero',
    pt: 'Agente autônomo leve',
    ar: 'وكيل مستقل خفيف الوزن',
    ko: '경량 자율 에이전트',
  },
  compare: { codeExecution: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'babyagi-review-autonomous-agent', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-09-20', version: 'v0.1.0', versionSourceUrl: 'https://github.com/yoheinakajima/babyagi/releases/tag/v0.1.0' },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-01-31', // GitHub API (latest release or push, whichever is newer), re-read 2026-12-22 (pushed_at 2026-01-31 is docs-only; last code change 2024-10-11; no GitHub release)
  lastUpstreamUpdateSource: 'https://github.com/yoheinakajima/babyagi',
}
