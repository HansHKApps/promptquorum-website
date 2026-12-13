// Local AI App Directory — RikkaHub (layer: mobile)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rikkahub',
  name: 'RikkaHub',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['android'],
  worksWith: null,
  engine: 'builtin',
  license: 'AGPL-3.0', // rikkahub/rikkahub LICENSE, read 2026-12-13
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // per github.com/rikkahub/rikkahub README: confirmed as a native Android LLM chat client that switches between providers; no RAM, Android-version, or GPU minimum is documented in the README. Verified 2026-09-13
  stars: 7400,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'rikka-ai.com',
  storeLinks: {
    googlePlay: 'https://play.google.com/store/apps/details?id=me.rerere.rikkahub',
    web: 'https://rikka-ai.com',
    github: 'https://github.com/rikkahub/rikkahub',
  },
  installEffort: 'installer', // see InstallEffortKey in ./types.ts
  installEvidence: 'README Download section: website (rikka-ai.com/download) and Google Play; Releases 2.5.6 ships rikkahub-2.5.6-arm64-v8a.apk. checked 2026-10-09',
  tagline: {
    en: 'Open-source Android local AI',
    de: 'Open-Source Android-App für lokale KI',
    fr: 'IA locale Android open source',
    ja: 'オープンソースAndroidローカルAI',
    zh: '开源Android本地AI',
    es: 'IA local Android de código abierto',
    pt: 'IA local Android de código aberto',
    ar: 'ذكاء اصطناعي محلي Android مفتوح المصدر',
    ko: '오픈소스 Android 로컬 AI',
  },
  reviewSlug: 'rikkahub-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { visionInput: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-10-16', // GitHub API (latest release or push, whichever is newer), read 2026-10-16
  lastUpstreamUpdateSource: 'https://github.com/rikkahub/rikkahub',
}
