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
    en: 'AI-first code editor, now Grok Build (cloud models)',
    de: 'KI-first Code-Editor, jetzt Grok Build (Cloud-Modelle)',
    fr: 'Éditeur de code centré IA, devenu Grok Build (modèles cloud)',
    ja: 'AIファーストのコードエディター（現Grok Build、クラウドモデル）',
    zh: 'AI 优先代码编辑器,现为 Grok Build(云端模型)',
    es: 'Editor de código centrado en IA, ahora Grok Build (modelos en la nube)',
    pt: 'Editor de código focado em IA, agora Grok Build (modelos na nuvem)',
    ar: 'محرر كود يركز على الذكاء الاصطناعي، أصبح Grok Build (نماذج سحابية)',
    ko: 'AI 중심 코드 편집기, 현 Grok Build(클라우드 모델)',
  },
  reviewSlug: 'cursor-local-mode-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { mcp: true, agentMode: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-07', // official changelog (cursor.com/changelog, entry "Multiplayer Agents Everywhere you Work"), read 2026-12-15
  lastUpstreamUpdateSource: 'https://cursor.com/changelog',
}
