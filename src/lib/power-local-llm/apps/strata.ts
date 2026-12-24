// Local AI App Directory — Strata (layer: run-serve — inference engine + desktop app for one large MoE model)
// Added 2026-10-23 on the owner's request. All facts below read from github.com/Niko1221/Strata (README, docs/SAFETY.md,
// docs/HOW_IT_WORKS.md, the v0.2.2 release and its asset list) on 2026-10-23 — no hands-on testing.
// The repository has no separate product website (homepage field empty), so `url` is the repo and the installers live on its Releases page.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'strata',
  name: 'Strata',
  categories: ['inference-engines'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true, // OpenAI-/Ollama-compatible API server documented — checked 2026-11-01: https://github.com/Niko1221/Strata
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex CLI', 'OpenCode', 'OpenClaw', 'Hermes Agent', 'OpenAI', 'Anthropic'],
  engine: 'builtin',
  license: 'MIT', // README + GitHub API license field (spdx MIT), read 2026-10-23; model files carry their own licences
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs/INSTALL.md: memory and disk depend on the model; a supported GPU or Apple Silicon Mac is listed — read 2026-12-24
  stars: 30740, // github.com/Niko1221/Strata via GitHub API, read 2026-10-23
  addedDate: '2026-10-23',
  status: 'listed',
  uses: ['chat', 'serve'],
  url: 'github.com/Niko1221/Strata',
  storeLinks: {
    github: 'https://github.com/Niko1221/Strata',
    web: 'https://github.com/Niko1221/Strata/releases/latest',
  },
  installEffort: 'installer', // see InstallEffortKey in ./types.ts
  installEvidence: 'GitHub Releases v0.2.42 ships one app installer per system (Strata-0.2.42-windows-x64-setup.exe, -linux-x86_64.AppImage, -macos-arm64.dmg) plus install.sh / install.ps1 for the Terminal; the Windows installer is not code-signed; the Mac build needs Apple Silicon and macOS 15+. checked 2026-12-24',
  tagline: {
    en: 'Runs large open models on your own computer, with OpenAI- and Anthropic-compatible local APIs',
    de: 'Führt große offene Modelle auf dem eigenen Rechner aus, mit lokalen OpenAI- und Anthropic-kompatiblen APIs',
    fr: 'Fait tourner de grands modèles ouverts sur votre ordinateur, avec des API locales compatibles OpenAI et Anthropic',
    ja: '大規模なオープンモデルを自分のコンピュータで動かす、OpenAI・Anthropic互換のローカルAPI付きアプリ',
    zh: '在自己的电脑上运行大型开源模型，并提供兼容OpenAI与Anthropic的本地API',
    es: 'Ejecuta grandes modelos abiertos en tu ordenador, con API locales compatibles con OpenAI y Anthropic',
    pt: 'Executa grandes modelos abertos no seu computador, com APIs locais compatíveis com OpenAI e Anthropic',
    ar: 'يشغّل نماذج مفتوحة كبيرة على حاسوبك، مع واجهات API محلية متوافقة مع OpenAI وAnthropic',
    ko: '대형 오픈 모델을 내 컴퓨터에서 실행하며 OpenAI·Anthropic 호환 로컬 API를 제공합니다',
  },
  mcpSupport: true, // README: "AI tools can also install, start and stop Strata through its MCP server" (docs/MCP_SERVER.md)
  reviewSlug: 'strata-review',
  // Comparison attributes (inference-engines segment), each verified against the README on 2026-10-23;
  // cpuInference is not stated as a supported mode (a graphics card is required except on the Mac), so it stays unset (not stated, never false).
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: true, amdGpu: true, distributed: true },
  pqReview: {
    date: '2026-12-24',
    version: '0.2.42',
    versionSourceUrl: 'https://github.com/Niko1221/Strata/releases/tag/v0.2.42',
  },
  verdict: 'Best for people who want large open models on their own PC or Mac behind local OpenAI- and Anthropic-compatible APIs; limited by an unsigned Windows installer, support that differs by graphics card, a project that is three months old and unverified privacy and speed claims.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-24', // v0.2.42 release, read 2026-12-24
  lastUpstreamUpdateSource: 'https://github.com/Niko1221/Strata/releases',
}
