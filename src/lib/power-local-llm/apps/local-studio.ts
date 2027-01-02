// Local AI App Directory — Local Studio (sybil-solutions/local-studio), coding agents on your own model servers.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, release v3.0.3 assets, LICENSE, docs/user/telemetry.md, docs/local-studio/controller.md,
// apps/server/src/telemetry/AnalyticsService.ts at v3.0.3 (PostHog on by default), localstudio.ai and /privacy, sybilsolutions.ai/about.
// - A fork of T3 Code (MIT). Phones connect through the T3 Code apps / a browser; they are not listed as platforms here.
// - Local Studio 2.x was a controller dashboard; 3.x is the rebuild described here.
// Last upstream update: 2026-10-26 (merge into the dev branch; latest release v3.0.3 2026-10-05) -> NOT stale on 2027-01-02.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'local-studio',
  name: 'Local Studio',
  categories: ['code-assistants-ide-plugins', 'multi-agent-orchestration'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // local model servers via the bundled gateway; cloud agents signed in to their own accounts send data out
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['vLLM', 'SGLang', 'llama.cpp', 'LM Studio', 'Pi', 'Codex CLI', 'Claude Code', 'OpenCode'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1881,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'localstudio.ai',
  storeLinks: {
    web: 'https://localstudio.ai',
    github: 'https://github.com/sybil-solutions/local-studio',
  },
  installEffort: 'installer',
  installEvidence: 'Release v3.0.3 has DMG (arm64, x64), EXE (x64), AppImage and .deb (x64, arm64); at least one agent CLI must be installed and signed in (README); checked 2027-01-02 (not run)',
  tagline: {
    en: 'Free desktop app that runs coding agents on your own model servers, across your own machines; built on T3 Code',
    de: 'Kostenlose Desktop-App für Coding-Agenten auf eigenen Modellservern und Rechnern; basiert auf T3 Code',
    fr: 'Application de bureau gratuite pour des agents de code sur vos serveurs de modèles et vos machines ; base T3 Code',
    es: 'App de escritorio gratuita para agentes de código con tus servidores de modelos y equipos; basada en T3 Code',
    pt: 'App de desktop gratuito para agentes de código nos seus servidores de modelos e máquinas; baseado no T3 Code',
    ja: '自前のモデルサーバーと端末でコーディングエージェントを動かす無料アプリ。T3 Codeが土台',
    zh: '免费桌面应用，在自有模型服务器和多台电脑上运行编程代理，基于 T3 Code',
    ar: 'تطبيق مجاني يشغّل وكلاء البرمجة على خوادم نماذجك وأجهزتك، مبني على T3 Code',
    ko: '내 모델 서버와 컴퓨터에서 코딩 에이전트를 실행하는 무료 데스크톱 앱, T3 Code 기반',
  },
  reviewSlug: 'local-studio-review',
  pqReview: {
    date: '2027-01-02',
    version: '3.0.3',
    versionSourceUrl: 'https://github.com/sybil-solutions/local-studio/releases/tag/v3.0.3',
  },
  compare: { localLlm: true, agentMode: true, desktopApp: true },
  verdict: 'Best for developers whose own machines serve models and who want coding agents to use them; product usage events are sent by default (can be switched off), and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'not-stated', externalServers: ['vLLM', 'SGLang', 'llama.cpp', 'LM Studio'], sourceUrl: 'https://github.com/sybil-solutions/local-studio', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-10-26',
  lastUpstreamUpdateSource: 'https://github.com/sybil-solutions/local-studio/commits/dev',
  hqCountry: 'US',
  hqCountrySource: 'https://www.sybilsolutions.ai/about', // "US-based"; GitHub organisation location: United States of America
}
