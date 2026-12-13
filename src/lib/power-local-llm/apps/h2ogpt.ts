// Local AI App Directory — h2oGPT (layer: desktop)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'h2ogpt',
  name: 'h2oGPT',
  categories: ['document-pdf-chat'],
  interfaces: ['desktop', 'web'],
  exposesApi: true, // seeded 2026-11-01 from the former `api-servers` category (taxonomy v2: API serving is a facet, not a category)
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web'],
  worksWith: ['Ollama', 'llama.cpp', 'GPT4All', 'OpenAI API'],
  engine: 'both',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // per github.com/h2oai/h2ogpt docs/README_CPU.md + docs/README_GPU.md: dedicated CPU-only mode (via llama.cpp/GPT4All) is officially documented alongside GPU mode; neither doc states a fixed minimum RAM/VRAM figure, it scales with the model loaded, verified 2026-09-13
  stars: 11913,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['serve'],
  url: 'github.com/h2oai/h2ogpt',
  installEffort: 'terminal-setup', // see InstallEffortKey in ./types.ts
  installEvidence: 'README: Docker recommended, plus Linux script and Windows/macOS install scripts with fewer features; repository archived upstream. checked 2026-10-09',
  tagline: {
    en: 'Enterprise-feature-heavy desktop and server',
    de: 'Funktionsreiche Enterprise-Desktop- und Serveranwendung',
    fr: 'Application bureau et serveur riche en fonctionnalités enterprise',
    ja: 'エンタープライズ機能が充実したデスクトップ・サーバーアプリ',
    zh: '企业功能丰富的桌面与服务器方案',
    es: 'Escritorio y servidor con muchas funciones enterprise',
    pt: 'Desktop e servidor com muitos recursos enterprise',
    ar: 'سطح مكتب وخادم مع ميزات مؤسسية كثيرة',
    ko: '많은 엔터프라이즈 기능을 갖춘 데스크톱 및 서버',
  },
  reviewSlug: 'h2ogpt-review-2026', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-12-13', version: '0.2.1', versionSourceUrl: 'https://github.com/h2oai/h2ogpt/releases/tag/0.2.1' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { localLlm: true, dockerDeploy: true, apiServer: true, multiFormat: true },
  // GitHub repo archived 2026-02-26 (per its review; GitHub API archived=true, checked 2026-09-21)
  upstreamStatus: { state: 'archived', since: '2026-02-26' },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2025-10-09', // GitHub API (latest release or push, whichever is newer), re-checked 2026-12-13 (last push 2025-10-09, newer than release 0.2.1)
  lastUpstreamUpdateSource: 'https://github.com/h2oai/h2ogpt',
}
