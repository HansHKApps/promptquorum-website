// Local AI App Directory — LobeHub, formerly LobeChat (layer: webui). Slug kept as 'lobechat' so existing links keep working.
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lobechat',
  name: 'LobeHub',
  categories: ['general-chat-clients'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'web'], // lobehub.com/docs/usage/getting-started/get-lobehub lists web, macOS, Windows, Linux, iOS and Android (read 2026-12-22)
  worksWith: ['Ollama'], // Ollama provider documented in docs/usage/providers/ollama.mdx (checked 2026-10-24); LM Studio not re-verified
  engine: 'external',
  license: 'LobeHub Community License (Apache 2.0-based)', // verified 2026-10-31 against github.com/lobehub/lobehub LICENSE (Apache-2.0-based, extra commercial/derivative conditions); was 'MIT'
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // LobeHub is an agent workspace (desktop app / cloud / self-hosted server) that calls external model providers or a local Ollama; no minimum RAM figure is published in the README (checked 2026-10-24)
  stars: 86832, // GitHub API 2026-12-22 (repo lobehub/lobehub)
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['chat'],
  url: 'lobehub.com',
  tagline: {
    en: 'Open-source agent workspace with desktop apps and self-hosting',
    de: 'Open-Source-Agenten-Workspace mit Desktop-Apps und Self-Hosting',
    fr: 'Espace d\'agents open source avec applications de bureau et auto-hébergement',
    ja: 'デスクトップアプリとセルフホストに対応したオープンソースのエージェント基盤',
    zh: '支持桌面应用和自托管的开源智能体工作区',
    es: 'Espacio de agentes de código abierto con apps de escritorio y autoalojamiento',
    pt: 'Espaço de agentes de código aberto com apps de desktop e hospedagem própria',
    ar: 'مساحة عمل مفتوحة المصدر للوكلاء مع تطبيقات سطح المكتب والاستضافة الذاتية',
    ko: '데스크톱 앱과 셀프 호스팅을 지원하는 오픈 소스 에이전트 워크스페이스',
  },

  storeLinks: {
    web: 'https://lobehub.com',
    github: 'https://github.com/lobehub/lobehub',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'GitHub Releases v2.3.9 (2026-12-10) ships LobeHub-2.3.9-arm64.dmg, -x64.dmg, -setup.exe, .AppImage, .deb, .rpm and .snap; self-hosting (setup script + docker compose) is the multi-step path — GitHub API checked 2026-12-11',
  reviewSlug: 'lobechat-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { dockerDeploy: true, mcp: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-22', // GitHub API (latest release v2.3.11 on 2026-12-20 or push, whichever is newer), read 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/lobehub/lobehub',
  pqReview: { date: '2026-12-22', version: '2.3.11', versionSourceUrl: 'https://github.com/lobehub/lobehub/releases/tag/v2.3.11' },
}
