// Local AI App Directory — AMD GAIA (layer: agent)
// Added from apps-to-add.md Section A (approved 2026-09-05).
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.
//
// Was Windows-only at launch; v0.14 (2025-12-11) added native Linux and macOS support —
// verified before setting `platforms` below.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'amd-gaia',
  name: 'AMD GAIA',
  categories: ['agent-frameworks'],
  interfaces: ['cli', 'desktop'],
  locality: 'local',
  platforms: ['win', 'linux', 'mac'],
  worksWith: ['Lemonade', 'Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 16, vramGb: null, cpuOnly: false }, // per github.com/amd/gaia README: minimum AMD Ryzen AI 300-series NPU (recommended Ryzen AI Max+ 395), 16GB RAM minimum / 64GB recommended, Windows 11 or Linux — requires AMD's NPU+iGPU, not a discrete-GPU VRAM figure; verified 2026-09-13
  stars: 1682, // github.com/amd/gaia, verified via GitHub API 2026-12-13
  addedDate: '2026-09-05',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'amd-gaia.ai',
  reviewSlug: 'amd-gaia-review', // dedicated PromptQuorum review
  tagline: {
    en: 'Local AI agents for AMD Ryzen AI PCs, running on the GPU or NPU',
    de: 'Lokale KI-Agenten für AMD-Ryzen-AI-PCs, auf GPU oder NPU',
    fr: 'Agents IA locaux pour PC AMD Ryzen AI, sur GPU ou NPU',
    ja: 'AMD Ryzen AI PC向けローカルAIエージェント(GPUまたはNPUで動作)',
    zh: '面向AMD Ryzen AI电脑的本地AI代理,运行于GPU或NPU',
    es: 'Agentes de IA locales para PC AMD Ryzen AI, en GPU o NPU',
    pt: 'Agentes de IA locais para PCs AMD Ryzen AI, na GPU ou NPU',
    ar: 'وكلاء ذكاء اصطناعي محليون لأجهزة AMD Ryzen AI على GPU أو NPU',
    ko: 'AMD Ryzen AI PC용 로컬 AI 에이전트(GPU 또는 NPU 실행)',
  },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true, mcp: true, memory: true, toolCalling: true },
  lastVerifiedDate: null, // TODO: not yet founder-verified
  lastUpstreamUpdate: '2026-12-13', // GitHub API (latest release or push, whichever is newer), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/amd/gaia',
}
