// Local AI App Directory — PearAI (layer: ide)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pearai',
  name: 'PearAI',
  categories: ['ai-code-editors', 'code-assistants-ide-plugins'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'LocalAI'],
  engine: 'external',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per github.com/trypear/pearai-app README: a VSCode/Continue-based AI code editor (TypeScript/Electron) supporting both local and cloud models via its pearai-submodule; no hardware minimum is published for the editor itself — verified 2026-09-13
  stars: 706,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['code'],
  url: 'github.com/trypear/pearai-app',
  tagline: {
    en: 'Open-source AI code editor with local model support',
    de: 'Open-Source-KI-Code-Editor mit Unterstützung lokaler Modelle',
    fr: 'Éditeur de code IA open source avec support de modèles locaux',
    ja: 'ローカルモデル対応のオープンソースAIコードエディター',
    zh: '支持本地模型的开源AI代码编辑器',
    es: 'Editor de código IA open-source con soporte para modelos locales',
    pt: 'Editor de código IA open-source com suporte a modelos locais',
    ar: 'محرر كود ذكاء اصطناعي مفتوح المصدر مع دعم النماذج المحلية',
    ko: '로컬 모델을 지원하는 오픈소스 AI 코드 편집기',
  },
  compare: { vscode: false, jetbrains: false, agentMode: true, autocomplete: true, },
  reviewSlug: 'pearai-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2025-05-20', // GitHub newest activity (release v1.8.9-Linux 2025-05-02), read 2026-12-12
  lastUpstreamUpdateSource: 'https://github.com/trypear/pearai-app',
}
