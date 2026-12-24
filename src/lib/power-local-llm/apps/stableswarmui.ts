// Local AI App Directory — StableSwarmUI (layer: image)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'stableswarmui',
  name: 'StableSwarmUI',
  categories: ['image-generation'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT', // github.com/mcmonkeyprojects/SwarmUI (the project moved from Stability-AI/StableSwarmUI) is MIT; matches the review — verified 2026-09-20
  price: 'free',
  hardware: { ramGb: 8, vramGb: 8, cpuOnly: false }, // github.com/Stability-AI/StableSwarmUI itself is archived (no release since 2024) and its README has no explicit hardware section; figures are from the actively-maintained fork of the same codebase, mcmonkeyprojects/SwarmUI docs: 8GB+ RAM (16GB recommended), NVIDIA GPU with 8GB+ VRAM (12GB+ recommended) for reasonable ComfyUI-backend performance. Treat as an approximation, not a citation of this exact repo's own docs. Verified 2026-09-13
  stars: 4900,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['image'],
  url: 'github.com/Stability-AI/StableSwarmUI',
  tagline: {
    en: 'Official Stability AI UI with multi-model support — no release since 2024 (2+ yrs)',
    de: 'Offizielles Stability-AI-UI mit Multi-Modell-Unterstützung — kein Release seit 2024 (2+ Jahren)',
    fr: 'Interface officielle Stability AI avec support multi-modèles',
    ja: 'マルチモデル対応の公式Stability AI UI — 2024年以降リリースなし（2年以上）',
    zh: 'Stability AI官方UI，支持多模型——自2024年起无新版本发布（2年以上）',
    es: 'Interfaz oficial de Stability AI con soporte multimodelo — sin lanzamientos desde 2024 (2+ años)',
    pt: 'Interface oficial da Stability AI com suporte a múltiplos modelos — sem lançamento desde 2024 (2+ anos)',
    ar: 'واجهة Stability AI الرسمية بدعم نماذج متعددة — لا إصدار منذ 2024 (عامان+)',
    ko: '멀티 모델을 지원하는 공식 Stability AI UI — 2024년 이후 릴리스 없음(2년 이상)',
  },
  reviewSlug: 'stableswarmui-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { videoGeneration: true, nodeWorkflow: true, extensions: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-24', // last commit on the maintained mcmonkeyprojects/SwarmUI repo, read 2026-12-24; old Stability-AI repo: migration notice 2024-06-21, not archived
  lastUpstreamUpdateSource: 'https://github.com/mcmonkeyprojects/SwarmUI/commits/master',
}
