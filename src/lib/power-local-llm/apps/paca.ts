// Local AI App Directory — Paca (community project): self-hosted, open-source project board where AI agents work as team members.
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: paca-ai.org, github.com/Paca-AI/paca (README, getting-started, deploy README, ACP bridge README, provider.go at v0.24.0, advisories, releases).
// HQ: unset — no privacy policy or impressum found.
// Last upstream update: 2026-12-25 (commits on master; latest release v0.24.0 of 2026-12-23) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'paca',
  name: 'Paca',
  categories: ['multi-agent-orchestration', 'autonomous-agents'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Docker', 'Kubernetes', 'MCP', 'Goose', 'OpenCode', 'Claude Code', 'Codex', 'Gemini CLI'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // project states no paid tiers (README, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2231, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'paca-ai.org',
  storeLinks: {
    web: 'https://paca-ai.org',
    github: 'https://github.com/Paca-AI/paca',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'docs/guides/getting-started.md (read 2026-12-25): one install script on any Linux server with Docker',
  tagline: {
    en: 'Self-hosted, open-source Scrum board where AI agents take tasks next to people, with MCP and a custom model endpoint; update to v0.24.0 for security fixes',
    de: 'Selbst gehostetes Open-Source-Scrum-Board, auf dem KI-Agenten neben Menschen Aufgaben übernehmen, mit MCP und eigenem Modell-Endpunkt; ab v0.24.0 nutzen',
    fr: 'Tableau Scrum open source auto-hébergé où des agents d’IA prennent des tâches avec les humains, avec MCP et point d’accès modèle ; utilisez la v0.24.0',
    es: 'Tablero Scrum de código abierto y autoalojado donde agentes de IA asumen tareas junto a personas, con MCP y endpoint propio de modelo; usa la v0.24.0',
    pt: 'Quadro Scrum de código aberto e auto-hospedado em que agentes de IA assumem tarefas com pessoas, com MCP e endpoint próprio de modelo; use a v0.24.0',
    ja: 'AIエージェントが人と並んでタスクを担当する、セルフホスト型オープンソースのスクラムボード。MCPと独自モデル接続に対応。v0.24.0以降を推奨',
    zh: '自托管开源 Scrum 看板，AI 智能体与成员一起认领任务，支持 MCP 和自定义模型端点；请使用 v0.24.0 或更高版本',
    ar: 'لوحة سكرم مفتوحة المصدر ومستضافة ذاتيًا يتولى فيها وكلاء الذكاء الاصطناعي المهام مع البشر، مع MCP ونقطة نموذج مخصصة؛ استخدم v0.24.0',
    ko: 'AI 에이전트가 사람과 함께 작업을 맡는 자체 호스팅 오픈소스 스크럼 보드. MCP와 사용자 지정 모델 주소 지원, v0.24.0 이상 권장',
  },
  compare: { localLlm: true, codeExecution: true, mcp: true, webUi: true }, // custom base URL (docs name a local LLM); agents run in containers; missing key = not stated
  mcpSupport: true,
  reviewSlug: 'paca-review',
  pqReview: { date: '2026-12-25', version: '0.24.0', versionSourceUrl: 'https://github.com/Paca-AI/paca/releases/tag/v0.24.0' },
  verdict: 'Best for teams that want a self-hosted board with agents as members; run v0.24.0 or later for the security fixes, and expect little local-model guidance.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Paca-AI/paca/commits/master',
}
