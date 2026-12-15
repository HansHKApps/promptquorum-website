// Local AI App Directory — Cursor (local mode) (layer: ide)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cursor',
  name: 'Cursor (local mode)',
  categories: ['ai-code-editors', 'code-assistants-ide-plugins'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'external',
  license: 'Closed source',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no official Cursor system-requirements page found on cursor.com/docs; it's a cloud-API-first editor, floor depends on which model/backend is selected, verified 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['code'],
  url: 'cursor.com',
  tagline: {
    en: 'AI-first code editor with local model support',
    de: 'KI-first Code-Editor mit Unterstützung lokaler Modelle',
    fr: 'Éditeur de code centré IA avec support de modèles locaux',
    ja: 'ローカルモデル対応のAIファーストコードエディター',
    zh: '支持本地模型的AI优先代码编辑器',
    es: 'Editor de código centrado en IA con soporte para modelos locales',
    pt: 'Editor de código focado em IA com suporte para modelos locais',
    ar: 'محرر كود يركز على الذكاء الاصطناعي مع دعم النماذج المحلية',
    ko: '로컬 모델 지원을 갖춘 AI 중심 코드 편집기',
  },
  reviewSlug: 'cursor-local-mode-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { mcp: true, agentMode: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-07', // official changelog latest entry, read 2026-12-15
  lastUpstreamUpdateSource: 'https://cursor.com/changelog',
}
