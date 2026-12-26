// Local AI App Directory — OpenHands (layer: ide)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openhands',
  name: 'OpenHands',
  categories: ['code-assistants-ide-plugins', 'agent-frameworks'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['LM Studio', 'Ollama', 'vLLM', 'SGLang'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // per github.com/All-Hands-AI/OpenHands docs/SELF_HOSTING.md: "2 vCPU / 4 GB RAM is plenty for a single user" self-hosting the Agent Canvas control plane on a VM; the host itself needs no GPU since agents call a configured LLM (local or cloud) rather than running one in-process — verified 2026-09-13
  stars: 86000,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'openhands.dev',
  storeLinks: {
    web: 'https://openhands.dev',
    github: 'https://github.com/All-Hands-AI/OpenHands',
  },
  installEffort: 'one-command', // see InstallEffortKey in ./types.ts
  installEvidence: 'README: npm install -g @openhands/agent-canvas (needs Node 24+, uv; runs without a sandbox by default, Docker sandbox optional). Releases ship Agent Canvas .dmg/.exe/.AppImage/.deb, but docs.openhands.dev labels the desktop app a "preview build", so it is not counted. checked 2026-10-09',
  tagline: {
    en: 'AI software engineer agent (formerly OpenDevin)',
    de: 'KI-Software-Entwickler-Agent (ehemals OpenDevin)',
    fr: 'Agent développeur logiciel IA (anciennement OpenDevin)',
    ja: 'AIソフトウェアエンジニアエージェント（旧OpenDevin）',
    zh: 'AI软件工程智能体（原OpenDevin）',
    es: 'Agente desarrollador de software IA (antes OpenDevin)',
    pt: 'Agente desenvolvedor de software IA (anteriormente OpenDevin)',
    ar: 'عميل مطور برمجيات ذكاء اصطناعي (OpenDevin سابقاً)',
    ko: 'AI 소프트웨어 개발 에이전트 (이전 이름: OpenDevin)',
  },
  reviewSlug: 'openhands-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-12-12', version: 'v1.54.0', versionSourceUrl: 'https://github.com/OpenHands/OpenHands/releases/tag/v1.54.0' },
  compare: { agentMode: true, vscode: false, jetbrains: false, multiAgent: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-12', // GitHub release v1.54.0, read 2026-12-12
  lastUpstreamUpdateSource: 'https://github.com/OpenHands/OpenHands',
}
