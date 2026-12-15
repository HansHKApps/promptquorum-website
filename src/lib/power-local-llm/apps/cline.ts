// Local AI App Directory — Cline (layer: ide)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cline',
  name: 'Cline',
  categories: ['code-assistants-ide-plugins', 'agent-frameworks'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // github.com/cline/cline states no standalone hardware requirements beyond running VS Code itself; floor depends on the model backend configured, verified 2026-09-13
  stars: 67463,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'cline.bot',
  tagline: {
    en: 'Autonomous coding agent for VS Code with file editing',
    de: 'Autonomer Coding-Agent für VS Code mit Dateibearbeitung',
    fr: 'Agent de codage autonome pour VS Code avec édition de fichiers',
    ja: 'VS Code向け自律コーディングエージェント、ファイル編集対応',
    zh: 'VS Code自主编程智能体，可自动编辑文件',
    es: 'Agente de código autónomo para VS Code con edición de archivos',
    pt: 'Agente de código autônomo para VS Code com edição de arquivos',
    ar: 'عميل ترميز مستقل لـVS Code مع تعديل الملفات',
    ko: 'VS Code용 파일 편집 기능을 갖춘 자율 코딩 에이전트',
  },
  reviewSlug: 'cline-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, mcp: true, vscode: true, jetbrains: true, agentMode: true, multiAgent: true, toolCalling: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-13', // GitHub main commit 2026-12-13 (latest release v4.1.28 on 2026-11-26), read 2026-12-15
  lastUpstreamUpdateSource: 'https://github.com/cline/cline',
}
