// Local AI App Directory — LLM Farm (layer: mobile)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llm-farm',
  name: 'LLM Farm',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['ios', 'mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // per github.com/guinmoon/LLMFarm README: requires macOS 13+ or iOS 16+ and uses Metal acceleration via llama.cpp/GGML — README states it does "dont work on intel Mac", implying Apple Silicon GPU (Metal) is required; no numeric RAM figure published, verified 2026-09-13
  stars: 2086,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'github.com/guinmoon/LLMFarm',
  installEffort: 'terminal-setup', // see InstallEffortKey in ./types.ts
  installEvidence: 'README: "The app is temporarily unavailable in TestFlight and Appstore"; 1.x releases ship no binaries (only old 0.x releases have app files); llmfarm.space was unreachable, so the repo is the only route (build from source). checked 2026-10-09; re-checked 2026-12-13: TestFlight invite takes no new testers, Apple lookup returns no listing, developer cited developer-account problems (GitHub issue #132, 2025-11-19)',
  tagline: {
    en: 'iOS and macOS local LLM with model browser',
    de: 'iOS- und macOS-Client für lokale LLMs mit Modell-Browser',
    fr: 'Client iOS et macOS pour LLM locaux avec navigateur de modèles',
    ja: 'モデルブラウザ付きiOS・macOSローカルLLM',
    zh: '带模型浏览器的iOS和macOS本地LLM',
    es: 'LLM local para iOS y macOS con explorador de modelos',
    pt: 'LLM local para iOS e macOS com explorador de modelos',
    ar: 'نماذج لغوية محلية لـiOS وmacOS مع مستعرض نماذج',
    ko: '모델 탐색기가 있는 iOS 및 macOS용 로컬 LLM',
  },
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'llm-farm-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-12-13', version: '1.4.3', versionSourceUrl: 'https://github.com/guinmoon/LLMFarm/releases/tag/1.4.3' },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-01-30', // GitHub API (latest release or push, whichever is newer), re-read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/guinmoon/LLMFarm',
}
