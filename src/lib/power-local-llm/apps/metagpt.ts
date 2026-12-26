// Local AI App Directory — MetaGPT (layer: tools)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'metagpt',
  name: 'MetaGPT',
  categories: ['agent-frameworks', 'multi-agent-orchestration', 'autonomous-agents'],
  interfaces: ['library', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama'],
  engine: 'library',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // per PromptQuorum's own metagpt-review.ts research (against github.com/FoundationAgents/MetaGPT README): MetaGPT is a pip-installed Python multi-agent framework (Python 3.9-3.11, plus Node.js/pnpm) that drives whichever LLM API provider you configure — it has no local inference engine of its own, so no GPU/VRAM requirement is published, verified 2026-09-13
  stars: 70200,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['agent', 'code', 'build'],
  url: 'github.com/geekan/MetaGPT',
  tagline: {
    en: 'Multi-agent software company simulation',
    de: 'Multi-Agenten-Simulation eines Software-Unternehmens',
    fr: 'Simulation multi-agents d\'une entreprise logicielle',
    ja: 'マルチエージェントのソフトウェア会社シミュレーション',
    zh: '多智能体软件公司模拟框架',
    es: 'Simulación de empresa de software con múltiples agentes',
    pt: 'Simulação de empresa de software com múltiplos agentes',
    ar: 'محاكاة شركة برمجيات مع عملاء متعددين',
    ko: '여러 에이전트를 사용한 소프트웨어 회사 시뮬레이션',
  },
  reviewSlug: 'metagpt-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-09-20', version: 'v0.8.1', versionSourceUrl: 'https://github.com/FoundationAgents/MetaGPT/releases/tag/v0.8.1' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { multiAgent: true, ollama: true, cliTool: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-01-21', // GitHub newest activity (release v0.8.1 2024-04-22), read 2026-12-12
  lastUpstreamUpdateSource: 'https://github.com/FoundationAgents/MetaGPT',
}
