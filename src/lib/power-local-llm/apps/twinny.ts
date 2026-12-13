// Local AI App Directory — Twinny (layer: ide)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'twinny',
  name: 'Twinny',
  categories: ['code-assistants-ide-plugins'],
  interfaces: ['plugin'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'text-generation-webui'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // extension free (MIT); paid gateway licences, twinny.dev 2026-12-13
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per github.com/twinnydotdev/twinny README, checked 2026-09-13 — no hardware/system-requirements section; it's a thin VS Code extension, depends entirely on the LLM backend the user configures, no fixed floor of its own
  stars: 3724,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['code'],
  url: 'github.com/twinnydotdev/twinny',
  tagline: {
    en: 'Free Copilot alternative for VS Code',
    de: 'Kostenlose Copilot-Alternative für VS Code',
    fr: 'Alternative Copilot gratuite pour VS Code',
    ja: 'VS Code向け無料Copilot代替',
    zh: 'VS Code的免费Copilot替代插件',
    es: 'Alternativa gratuita a Copilot para VS Code',
    pt: 'Alternativa gratuita ao Copilot para VS Code',
    ar: 'بديل Copilot مجاني لـVS Code',
    ko: 'VS Code용 무료 Copilot 대안',
  },
  reviewSlug: 'twinny-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, vscode: true, autocomplete: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-02', // GitHub push + Marketplace/Open VSX 4.3.28, read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/twinnydotdev/twinny',
}
