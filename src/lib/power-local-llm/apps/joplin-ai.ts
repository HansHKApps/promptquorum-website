// Local AI App Directory — Joplin AI (layer: tools)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'joplin-ai',
  name: 'Joplin AI',
  categories: ['notes-integrations'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per github.com/HugoValim/joplin-ai-plugin README: a thin Joplin plugin that streams OpenAI-compatible /chat/completions requests to a user-configured endpoint (Ollama, etc.) — no local inference and no fixed hardware floor of its own, verified 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['docs'],
  url: 'github.com/HugoValim/joplin-ai-plugin',
  tagline: {
    en: 'Joplin AI Agent: review-gated AI chat for Joplin notes via Ollama',
    de: 'Joplin AI Agent: review-pflichtiger KI-Chat für Joplin-Notizen über Ollama',
    fr: 'Joplin AI Agent : chat IA soumis à relecture pour Joplin via Ollama',
    ja: 'Joplin AI Agent：Ollama経由のレビュー必須AIチャットをJoplinノートに追加',
    zh: 'Joplin AI Agent：通过Ollama为Joplin笔记提供需审核的AI聊天',
    es: 'Joplin AI Agent: chat con IA sujeto a revisión para notas de Joplin vía Ollama',
    pt: 'Joplin AI Agent: chat com IA sujeito a revisão para notas do Joplin via Ollama',
    ar: 'Joplin AI Agent: محادثة ذكاء اصطناعي خاضعة للمراجعة لملاحظات Joplin عبر Ollama',
    ko: 'Joplin AI Agent: Ollama를 통한 검토 기반 Joplin 노트 AI 채팅',
  },
  reviewSlug: 'joplin-ai-agent-review',
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { localLlm: true, noteApp: 'Joplin', chatNotes: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-08-13', // GitHub API (latest release or push, whichever is newer), re-read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/HugoValim/joplin-ai-plugin',
}
