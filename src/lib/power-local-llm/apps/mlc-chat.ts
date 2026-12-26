// Local AI App Directory — MLC Chat (layer: mobile)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mlc-chat',
  name: 'MLC Chat',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['ios', 'android'],
  worksWith: null,
  engine: 'builtin',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: 6, vramGb: null, cpuOnly: false }, // per MLC's own official announcement (blog.mlc.ai/2023/05/22/bringing-open-large-language-models-to-consumer-devices, corroborated by Tom's Hardware and Digit.in coverage of the same post): MLC Chat's iOS build needs roughly 6GB of device RAM to run Vicuna-7B (4GB for the smaller RedPajama-3B), tested on iPhone 12 Pro/14 Pro/14 Pro Max; the app uses GPU-accelerated inference (Metal on iOS, Vulkan/OpenCL on Android) rather than CPU-only, verified 2026-09-13
  stars: 23436,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'mlc.ai/mlc-llm',
  tagline: {
    en: 'Cross-platform mobile LLM runtime',
    de: 'Plattformübergreifende Mobile-LLM-Laufzeitumgebung',
    fr: 'Runtime LLM mobile multiplateforme',
    ja: 'クロスプラットフォームモバイルLLMランタイム',
    zh: '跨平台移动端LLM运行时',
    es: 'Runtime LLM móvil multiplataforma',
    pt: 'Runtime LLM móvel multiplataforma',
    ar: 'runtime نماذج لغوية محمولة متعدد المنصات',
    ko: '크로스플랫폼 모바일 LLM 런타임',
  },
  compare: { offline: true, visionInput: false }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; false only where the sources say so; missing key = not stated
  reviewSlug: 'mlc-chat-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  lastVerifiedDate: '2026-12-11', // App Store listing (v1.6, 2024-09-27), APK link and llm.mlc.ai Android docs re-checked
  // The APP (not the engine) was last built Sept 2024: iOS v1.6 on 2024-09-27 (App Store version history), Android demo APK tagged Android-09262024. The mlc-ai/mlc-llm engine repo is still active (pushes into 2026-10, see the mlc-llm tile). Read 2026-10-23.
  lastUpstreamUpdate: '2024-09-27',
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/mlc-chat/id6448482937',
}
