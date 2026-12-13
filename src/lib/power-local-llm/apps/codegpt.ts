// Local AI App Directory — CodeGPT (layer: ide)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'codegpt',
  name: 'CodeGPT',
  categories: ['code-assistants-ide-plugins'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Proprietary', // VS Code package manifest + license file declare "Proprietary", checked 2026-12-13
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // official site (codegpt.co) states no minimum RAM/hardware for its VS Code/JetBrains/Visual Studio plugins; floor depends on the model backend configured, verified 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['code'],
  url: 'codegpt.co',
  tagline: {
    en: 'IDE integrations across multiple editors',
    de: 'IDE-Integrationen für mehrere Editoren',
    fr: 'Intégrations IDE pour plusieurs éditeurs',
    ja: '複数エディター向けIDE統合',
    zh: '支持多编辑器的IDE集成工具',
    es: 'Integraciones IDE para múltiples editores',
    pt: 'Integrações IDE para múltiplos editores',
    ar: 'تكاملات IDE لمحررات متعددة',
    ko: '여러 편집기를 위한 IDE 연동',
  },
  reviewSlug: 'codegpt-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, mcp: true, vscode: true, jetbrains: true, agentMode: true },
  lastUpstreamUpdate: '2026-12-12', // VS Code Marketplace release 3.24.91, read 2026-12-13
  lastUpstreamUpdateSource: 'https://marketplace.visualstudio.com/items?itemName=DanielSanMedium.dscodegpt',
  lastVerifiedDate: null, // TODO: not derivable from source article
}
