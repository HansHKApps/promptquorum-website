// Local AI App Directory — Archon by coleam00 (layer: workflow engine for AI coding agents)
// Added 2026-12-25 (owner batch). No maker outreach, no founder badge, no hands-on testing.
// Read 2026-12-25: archon.diy (home, llms-full.txt), README, docs reference/security.md, release v0.20.2.
// archon.diy/privacy and /terms are 404, no impressum, so no HQ flag.
// Locality 'hybrid': Archon runs locally; Claude and Codex use cloud services; local models through the Pi provider.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'archon',
  name: 'Archon',
  categories: ['workflow-node-builders', 'multi-agent-orchestration'],
  interfaces: ['cli', 'web'],
  exposesApi: true, // REST API with OpenAPI spec (docs)
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'Ollama', 'LM Studio', 'llama.cpp', 'GitHub', 'Slack', 'Docker', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // software free; model and agent subscriptions are billed by their vendors
  hardware: null, // no RAM or VRAM requirement stated
  stars: 24207, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent', 'build'],
  url: 'archon.diy',
  storeLinks: {
    web: 'https://archon.diy',
    github: 'https://github.com/coleam00/Archon',
  },
  mcpSupport: true, // workflow nodes declare MCP servers (docs)
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'docs installation page: curl install script (macOS/Linux), install.ps1 (Windows), Homebrew; release v0.20.2 binaries for darwin, linux, windows; a coding agent is installed separately; checked 2026-12-25',
  tagline: {
    en: 'Free open-source engine that runs coding agents such as Claude Code, Codex and Pi through YAML workflows with approval steps',
    de: 'Kostenlose Open-Source-Engine, die Coding-Agenten wie Claude Code, Codex und Pi durch YAML-Workflows mit Freigaben führt',
    fr: 'Moteur open source gratuit qui fait suivre à Claude Code, Codex et Pi des workflows YAML avec étapes de validation',
    es: 'Motor gratuito de código abierto que guía a Claude Code, Codex y Pi por flujos YAML con pasos de aprobación',
    pt: 'Motor gratuito de código aberto que conduz Claude Code, Codex e Pi por fluxos YAML com etapas de aprovação',
    ja: 'Claude Code、Codex、Piなどを承認ステップ付きのYAMLワークフローで動かす無料のオープンソースエンジン',
    zh: '免费开源引擎，用带审批步骤的 YAML 工作流驱动 Claude Code、Codex、Pi 等编程代理',
    ar: 'محرك مجاني مفتوح المصدر يدير وكلاء برمجة مثل Claude Code وCodex وPi عبر مسارات YAML مع خطوات موافقة',
    ko: 'Claude Code, Codex, Pi 같은 코딩 에이전트를 승인 단계가 있는 YAML 워크플로로 실행하는 무료 오픈 소스 엔진',
  },
  reviewSlug: 'archon-review',
  // workflow-builders segment, verified against docs and README on 2026-12-25; no visual builder stated, so unset.
  compare: { localLlm: true, ollama: true, dockerDeploy: true, apiServer: true, mcp: true, webUi: true, cliTool: true, approvals: true },
  pqReview: {
    date: '2026-12-25',
    version: '0.20.2',
    versionSourceUrl: 'https://github.com/coleam00/Archon/releases/tag/v0.20.2',
  },
  verdict: 'Best for developers who want the same plan, build and review steps around a coding agent every time; limited by Claude running without permission prompts, worktrees that are not a sandbox and telemetry that is on by default.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // substantive commits on dev branch, read 2026-12-25 (latest release v0.20.2, 2026-12-19)
  lastUpstreamUpdateSource: 'https://github.com/coleam00/Archon/commits/dev',
}
