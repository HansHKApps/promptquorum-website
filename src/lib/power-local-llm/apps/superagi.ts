// Local AI App Directory — SuperAGI (layer: agent)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'superagi',
  name: 'SuperAGI',
  categories: ['agent-frameworks'],
  interfaces: ['web', 'library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web'],
  worksWith: null,
  engine: 'library',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per github.com/TransformerOptimus/SuperAGI README, checked 2026-09-13 — no hardware/system-requirements section; depends entirely on the LLM backend the user configures, no fixed floor of its own
  stars: 17766,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'github.com/TransformerOptimus/SuperAGI',
  tagline: {
    en: 'Open-source autonomous agent framework with tool integration',
    de: 'Open-Source-Framework für autonome Agenten mit Tool-Integration',
    fr: 'Framework open source pour agents autonomes avec intégration d\'outils',
    ja: 'ツール連携を備えたオープンソースの自律エージェントフレームワーク',
    zh: '开源自主智能体框架,支持工具集成',
    es: 'Framework de código abierto para agentes autónomos con integración de herramientas',
    pt: 'Framework de código aberto para agentes autônomos com integração de ferramentas',
    ar: 'إطار عمل مفتوح المصدر للوكلاء المستقلين مع دعم دمج الأدوات',
    ko: '도구 통합을 지원하는 오픈소스 자율 에이전트 프레임워크',
  },
  reviewSlug: 'superagi-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  compare: { localLlm: true, multiAgent: true, memory: true, toolCalling: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2025-01-22', // GitHub API (latest release or push, whichever is newer), read 2026-10-16
  lastUpstreamUpdateSource: 'https://github.com/TransformerOptimus/SuperAGI',
}
