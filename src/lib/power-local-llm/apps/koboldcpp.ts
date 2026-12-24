// Local AI App Directory — KoboldCpp (layer: runtime)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'koboldcpp',
  name: 'KoboldCpp',
  categories: ['inference-engines', 'general-chat-clients'],
  interfaces: ['cli', 'web'],
  exposesApi: true, // OpenAI-/Ollama-compatible API server documented — checked 2026-11-01: https://github.com/LostRuins/koboldcpp
  locality: 'local',
  platforms: ['win', 'linux', 'mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'AGPL 3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // per github.com/LostRuins/koboldcpp README: "Runs on CPU or GPU, supports full or partial offloading" — no fixed RAM/VRAM minimum stated, floor depends entirely on the GGUF model and context size loaded, verified 2026-09-13
  stars: 12133,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['serve'],
  url: 'koboldcpp.net', // official site = the repo's GitHub homepage field (checked 2026-11-02); its downloads point to GitHub Releases
  storeLinks: { github: 'https://github.com/LostRuins/koboldcpp' },
  installEffort: 'installer', // see InstallEffortKey in ./types.ts
  installOn: ['win'],
  installEvidence: 'README: "One executable file, no installation required"; on Windows download koboldcpp.exe and double-click it. Linux/macOS binaries need chmod +x and a terminal, so the tier is scoped to Windows. checked 2026-10-09',
  tagline: {
    en: 'Lightweight llama.cpp wrapper with built-in UI',
    de: 'Schlanker llama.cpp-Wrapper mit integrierter Benutzeroberfläche',
    fr: 'Wrapper llama.cpp léger avec interface intégrée',
    ja: 'UI内蔵の軽量llama.cppラッパー',
    zh: '内置UI的轻量级llama.cpp封装',
    es: 'Wrapper ligero de llama.cpp con interfaz integrada',
    pt: 'Wrapper leve de llama.cpp com interface integrada',
    ar: 'غلاف خفيف لـllama.cpp مع واجهة مدمجة',
    ko: '내장 인터페이스가 포함된 llama.cpp 경량 래퍼',
  },
  reviewSlug: 'koboldcpp-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-12-15', version: 'v1.126.2', versionSourceUrl: 'https://github.com/LostRuins/koboldcpp/releases/tag/v1.126.2' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-11-02 (README re-read for v1.126.2 on 2026-12-15; unchanged); a missing key = not stated there, never false.
  compare: { dockerDeploy: true, mcp: true, fileChat: true, openaiApi: true, nvidiaGpu: true, appleSilicon: true, amdGpu: true, cpuInference: true },
  lastVerifiedDate: '2026-12-15',
  lastUpstreamUpdate: '2026-12-23', // GitHub API: latest release v1.127.1 on 2026-12-21; repository pushed 2026-12-23, read 2026-12-24n 2026-12-04; last commit on default branch concedo 2026-12-06 (bc74893e), read 2026-12-15
  lastUpstreamUpdateSource: 'https://github.com/LostRuins/koboldcpp',
}
