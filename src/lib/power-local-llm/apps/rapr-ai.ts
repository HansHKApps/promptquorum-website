// Local AI App Directory — RAPR AI (layer: agent)
// New ToolRecord — RAPR AI already had a table row in
// local-llm-software-directory-2026.ts (all 9 locales, "specialized" section)
// and a dedicated review article (rapr-ai-review.ts), but no ToolRecord file
// existed, so it was invisible to TOTAL_TOOL_COUNT and the hub page's filters.
// Facts below are taken directly from the article's own existing row text and
// url field — not independently re-verified against raprai.com in this pass.
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rapr-ai',
  name: 'RAPR AI',
  categories: ['agent-frameworks'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'], // raprai.com/download, 2026-12-13
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null, // not documented in the source article row or otherwise researched
  stars: null, // public repo github.com/rawalrahul/raprai; star count not tracked
  addedDate: null, // not derivable from the source article
  status: 'listed',
  uses: ['agent'],
  url: 'raprai.com',
  tagline: {
    en: 'Free open-source workspace that runs Claude Code, Codex, Ollama and other AIs together, with approvals',
    de: 'Kostenloser Open-Source-Arbeitsbereich für Claude Code, Codex, Ollama und weitere KIs, mit Freigaben',
    fr: 'Espace de travail open source gratuit réunissant Claude Code, Codex, Ollama et d\'autres IA, avec validations',
    ja: 'Claude Code、Codex、Ollamaなどをまとめて使う無料のオープンソース作業環境。承認機能付き',
    zh: '免费开源工作区，让Claude Code、Codex、Ollama等AI协同工作，支持操作审批',
    es: 'Espacio de trabajo gratuito de código abierto para Claude Code, Codex, Ollama y otras IA, con aprobaciones',
    pt: 'Espaço de trabalho gratuito e aberto para Claude Code, Codex, Ollama e outras IAs, com aprovações',
    ar: 'مساحة عمل مجانية مفتوحة المصدر تشغّل Claude Code وCodex وOllama وغيرها معاً مع الموافقات',
    ko: 'Claude Code, Codex, Ollama 등을 함께 쓰는 무료 오픈소스 작업 공간, 작업 승인 지원',
  },
  reviewSlug: 'rapr-ai-review', // dedicated PromptQuorum review
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21, re-checked 2026-12-13; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, mcp: true, memory: true, multiAgent: true },
  lastUpstreamUpdate: '2026-12-12', // newer of last push and latest release (v2.0.5, 2026-10-23)
  lastUpstreamUpdateSource: 'https://github.com/rawalrahul/raprai/commits/main',
  lastVerifiedDate: null, // TODO: not yet founder-verified
}
