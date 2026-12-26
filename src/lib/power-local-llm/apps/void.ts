// Local AI App Directory — Void by Glass Devtools (layer: AI coding app for agent swarms)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against voideditor.com (pricing, privacy/terms updated 2026-12-19), github.com/voideditor/void (release v0.2.77
// of 2026-12-25, source: welcome/Welcome.tsx + main/account.ts = signed-out app shows sign-up; providers/local.ts = Ollama/LM Studio/vLLM).
// This is the rebuilt app; the VS Code-based editor is "legacy" (legacy.voideditor.com, voideditor/void-legacy) and is NOT this entry.
// No country stated in privacy or terms (PostHog's US location is the vendor's, not the maker's) -> no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'void',
  name: 'Void',
  categories: ['ai-code-editors', 'multi-agent-orchestration'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local runtimes supported; account, team sync and analytics use online services
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'OpenAI API', 'Claude Code', 'Codex', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // individual free; Team US$20 per seat per month, first seat free (voideditor.com/pricing)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 28676, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'voideditor.com',
  storeLinks: {
    web: 'https://voideditor.com',
    github: 'https://github.com/voideditor/void',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.2.77 assets: Void-arm64/x64/universal.dmg, Void-Setup.exe, Void-x86_64/arm64.AppImage, Void-amd64/arm64.deb; checked 2026-12-25 (not installed)',
  tagline: {
    en: 'Open-source desktop app for running teams of AI coding agents; asks for a Void account, can use Ollama or LM Studio',
    de: 'Quelloffene Desktop-App für Teams von KI-Coding-Agenten; verlangt ein Void-Konto, kann Ollama oder LM Studio nutzen',
    fr: 'Application de bureau open source pour des équipes d’agents de code ; demande un compte Void, compatible Ollama et LM Studio',
    ja: '複数のAIコーディングエージェントを動かすオープンソースのデスクトップアプリ。Voidアカウントが必要で、OllamaやLM Studioも利用可能',
    zh: '运行多个AI编程代理的开源桌面应用；需要Void账号，可使用Ollama或LM Studio',
    es: 'Aplicación de escritorio abierta para equipos de agentes de código; pide una cuenta Void y puede usar Ollama o LM Studio',
    pt: 'App de desktop aberto para equipes de agentes de código; exige conta Void e pode usar Ollama ou LM Studio',
    ar: 'تطبيق سطح مكتب مفتوح المصدر لفرق وكلاء البرمجة؛ يطلب حساب Void ويمكنه استخدام Ollama أو LM Studio',
    ko: 'AI 코딩 에이전트 팀을 운용하는 오픈 소스 데스크톱 앱. Void 계정이 필요하며 Ollama나 LM Studio를 쓸 수 있음',
  },
  reviewSlug: 'void-review',
  pqReview: { date: '2026-12-25', version: '0.2.77', versionSourceUrl: 'https://github.com/voideditor/void/releases/tag/v0.2.77' },
  // Comparison attributes from the source code and website on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true, desktopApp: true },
  verdict: 'Best for developers who want an open-source workspace for several coding agents and accept a Void account; limited by the sign-in requirement, desktop analytics on by default and team sharing defaults, and it is not the earlier VS Code-based Void editor.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // release v0.2.77, GitHub API, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/voideditor/void/releases/tag/v0.2.77',
}
