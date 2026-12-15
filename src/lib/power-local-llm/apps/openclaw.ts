// Local AI App Directory — OpenClaw (layer: agent)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openclaw',
  name: 'OpenClaw',
  categories: ['agent-frameworks', 'sdks-libraries'],
  interfaces: ['library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama'],
  engine: 'library',
  license: 'MIT', // corrected 2026-09-05: GitHub API reports license.spdx_id NOASSERTION, but the repo's actual LICENSE file is MIT (OpenClaw Foundation, 2026)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per github.com/openclaw/openclaw README and docs.openclaw.ai/install: only Node.js (24.16+/26.1+) and OS support are documented; "models and agent harnesses (Claude, Codex, local models) are plugins," so hardware floor depends entirely on the chosen backend — verified 2026-09-13
  stars: 396234, // GitHub API read 2026-12-15
  installEffort: 'installer', // GitHub Releases v2026.12.12 assets: OpenClaw-2026.12.12.dmg / -arm64.dmg / -x86_64.dmg (macOS), -amd64.AppImage and -amd64.deb (Linux); Windows via install.ps1 script only (no .exe asset seen); read 2026-12-15
  installOn: ['mac', 'linux'],
  installEvidence: 'GitHub Releases v2026.12.12 (2026-12-15) assets: OpenClaw-2026.12.12.dmg, -arm64.dmg, -x86_64.dmg, -amd64.AppImage, -amd64.deb; README also documents install.sh / install.ps1 one-liners; read 2026-12-15',
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'openclaw.ai', // official website (GitHub homepage field + README link), checked 2026-12-15; repo moved to storeLinks.github. History: github.com/OpenClaw-AILabs/OpenClaw 404s, wrong org (corrected 2026-09-04)
  storeLinks: {
    github: 'https://github.com/openclaw/openclaw',
    web: 'https://openclaw.ai',
  },
  tagline: {
    en: 'Orchestration framework for agent workflows',
    de: 'Orchestrierungs-Framework für Agenten-Workflows',
    fr: 'Framework d\'orchestration pour les workflows d\'agents',
    ja: 'エージェントワークフローのためのオーケストレーションフレームワーク',
    zh: '面向智能体工作流的编排框架',
    es: 'Framework de orquestación para flujos de trabajo de agentes',
    pt: 'Framework de orquestração para fluxos de trabalho de agentes',
    ar: 'إطار عمل لتنسيق سير عمل الوكلاء',
    ko: '에이전트 워크플로를 위한 오케스트레이션 프레임워크',
  },
  reviewSlug: 'openclaw-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-12-15', version: 'v2026.12.12', versionSourceUrl: 'https://github.com/openclaw/openclaw/releases/tag/v2026.12.12' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true },
  lastVerifiedDate: '2026-12-15',
  lastUpstreamUpdate: '2026-12-15', // GitHub API: stable release v2026.12.12 published and repo pushed 2026-12-15, read 2026-12-15
  lastUpstreamUpdateSource: 'https://github.com/openclaw/openclaw',
}
