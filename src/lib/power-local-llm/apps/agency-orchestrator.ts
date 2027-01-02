// Local AI App Directory — Agency Orchestrator (jnMetaCode). Added 2027-01-02. No maker outreach; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, docs/PRIVACY.md, docs/CODE_SIGNING_POLICY.md, releases, npm, ao.aiolaola.com.
// HQ: no country stated on the pages read -> no flag.
// Last upstream update: 2026-12-30 (commit) -> not stale on 2027-01-02.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agency-orchestrator',
  name: 'Agency Orchestrator',
  categories: ['multi-agent-orchestration', 'workflow-node-builders'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'Claude Code', 'Codex CLI'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2610,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['agent'],
  url: 'ao.aiolaola.com',
  storeLinks: { web: 'https://ao.aiolaola.com', github: 'https://github.com/jnMetaCode/agency-orchestrator' },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Release desktop-v0.4.16 has DMG (arm64, x64), Setup EXE and AppImage; also npm and Docker (README); Windows build unsigned per docs/CODE_SIGNING_POLICY.md; checked 2027-01-02 (not run)',
  tagline: {
    en: 'Free open-source orchestrator that chains ready-made AI roles into workflows, with a web studio, desktop app and CLI',
    de: 'Kostenloser Open-Source-Orchestrator, der fertige KI-Rollen zu Abläufen verkettet: Web-Studio, Desktop-App und CLI',
    fr: 'Orchestrateur open source gratuit qui enchaîne des rôles IA prêts à l’emploi : studio web, application et CLI',
    es: 'Orquestador gratuito de código abierto que encadena roles de IA listos en flujos: estudio web, app y CLI',
    pt: 'Orquestrador gratuito de código aberto que encadeia papéis de IA prontos em fluxos: estúdio web, app e CLI',
    ja: '用意されたAIの役割をつないでワークフローにする無料のオープンソースツール。Web版、デスクトップ版、CLI',
    zh: '免费开源编排工具，把现成的 AI 角色串成工作流，提供网页版、桌面版和命令行',
    ar: 'منسّق مجاني مفتوح المصدر يربط أدوار ذكاء اصطناعي جاهزة في مسارات عمل: واجهة ويب وتطبيق وسطر أوامر',
    ko: '준비된 AI 역할을 워크플로로 연결하는 무료 오픈소스 도구: 웹, 데스크톱, CLI',
  },
  reviewSlug: 'agency-orchestrator-review',
  pqReview: { date: '2027-01-02', version: '0.4.16', versionSourceUrl: 'https://github.com/jnMetaCode/agency-orchestrator/releases/tag/desktop-v0.4.16' },
  compare: { ollama: true, mcp: true, desktopApp: true, webUi: true, cliTool: true, approvals: true, visualBuilder: true, localLlm: true, dockerDeploy: true },
  verdict: 'Best for people who want ready-made roles chained into workflows; the maker says small local models can do worse than a single call, and PromptQuorum has not tested it.',
  menuLanguages: { codes: ['zh', 'en'], sourceUrl: 'https://github.com/jnMetaCode/agency-orchestrator', readDate: '2027-01-02' },
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama'], sourceUrl: 'https://github.com/jnMetaCode/agency-orchestrator', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/jnMetaCode/agency-orchestrator/commits/main',
}
