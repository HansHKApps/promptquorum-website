// Local AI App Directory — LocalAI (layer: runtime)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'localai',
  name: 'LocalAI',
  categories: ['inference-engines'],
  interfaces: ['cli'],
  exposesApi: true, // seeded 2026-11-01 from the former `api-servers` category (taxonomy v2: API serving is a facet, not a category)
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // per github.com/mudler/LocalAI README: "Run any model - LLMs, vision, voice, image, video - on any hardware. No GPU required." GPU acceleration (NVIDIA/AMD/Intel/Apple Silicon/Vulkan/Jetson) is offered as an optional enhancement, not a requirement; no fixed minimum RAM published, verified 2026-09-13
  stars: 48855,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['serve'],
  url: 'localai.io',
  tagline: {
    en: 'Drop-in OpenAI API replacement supporting multiple backends',
    de: 'Drop-in-Ersatz für die OpenAI API, unterstützt mehrere Backends',
    fr: 'Remplacement drop-in de l\'API OpenAI, compatible avec plusieurs backends',
    ja: 'OpenAI APIのドロップイン代替。複数のバックエンドに対応',
    zh: '支持多后端的OpenAI API直接替代方案',
    es: 'Reemplazo drop-in de la API de OpenAI que soporta múltiples backends',
    pt: 'Substituto drop-in da API OpenAI que suporta múltiplos backends',
    ar: 'بديل مباشر لـAPI OpenAI يدعم backends متعددة',
    ko: '여러 백엔드를 지원하는 OpenAI API 드롭인 대체',
  },
  reviewSlug: 'localai-explained', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: true, amdGpu: true, cpuInference: true, distributed: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-13', // GitHub API (latest release v5.2.0 on 2026-12-05; last push 2026-12-13), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/mudler/LocalAI',
}
