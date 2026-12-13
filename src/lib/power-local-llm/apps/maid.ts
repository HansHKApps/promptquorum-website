// Local AI App Directory — Maid (layer: mobile)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'maid',
  name: 'Maid',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['android'], // repo README: available for Android, read 2026-12-13
  worksWith: ['Ollama', 'OpenAI API'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 6, vramGb: null, cpuOnly: true }, // per Mobile Artificial Intelligence's own llama.cpp guide (mobile-artificial-intelligence.com/maid/guides/llama-cpp): Q4_K_M-quantized 1-3B GGUF models "load comfortably on devices with 6 GB of RAM" via llama.cpp on-device inference — no GPU required; this figure is for the recommended starting model tier, not an absolute floor for every model Maid can load, verified 2026-09-13
  stars: 2700,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'github.com/Mobile-Artificial-Intelligence/maid',
  installEffort: 'installer', // see InstallEffortKey in ./types.ts
  installOn: ['android'],
  installEvidence: 'GitHub Releases v3.0.0 ships maid-android-*.apk and .aab (sideload); v3.0.0 is Android-only (the older v2.0.7 had desktop and .ipa builds). checked 2026-10-09',
  tagline: {
    en: 'Open-source React Native mobile LLM app',
    de: 'Open-Source-React Native-App für mobile LLMs',
    fr: 'Application React Native mobile open source pour LLM',
    ja: 'オープンソースReact NativeモバイルLLMアプリ',
    zh: '开源React Native移动端LLM应用',
    es: 'App React Native móvil open-source para LLM',
    pt: 'App React Native móvel open-source para LLM',
    ar: 'تطبيق React Native محمول مفتوح المصدر للنماذج اللغوية',
    ko: 'LLM용 오픈소스 React Native 모바일 앱',
  },
  reviewSlug: 'maid-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-09-20', version: 'v3.0.0', versionSourceUrl: 'https://github.com/Mobile-Artificial-Intelligence/maid/releases/tag/v3.0.0' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { offline: true, importModels: true, modelDownloads: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-10-29', // GitHub newest activity (release v3.0.0 2026-03-10), read 2026-12-12
  lastUpstreamUpdateSource: 'https://github.com/Mobile-Artificial-Intelligence/maid',
}
