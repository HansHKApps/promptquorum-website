// Local AI App Directory — Claude Command Center (layer: local dashboard for coding agents)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against ccc.amirfish.ai and github.com/amirfish1/ccc (FSL-1.1-MIT LICENSE, README, SECURITY.md, releases).
// Last upstream update: 2026-12-30 (release v7.12.0, GitHub API read 2027-01-01) -> NOT stale.
// HQ: no privacy policy (ccc.amirfish.ai/privacy 404), no impressum, no location on the GitHub profile -> no flag (not clear).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'claude-command-center',
  name: 'Claude Command Center',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // dashboard runs on the machine; the agents it drives mostly call cloud models
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Gemini CLI', 'Aider'],
  engine: 'external',
  license: 'FSL-1.1-MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 242,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'ccc.amirfish.ai',
  storeLinks: {
    web: 'https://ccc.amirfish.ai',
    github: 'https://github.com/amirfish1/ccc',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'ccc.amirfish.ai "Download for macOS" ccc-v7.12.0.dmg attached to release v7.12.0 (signed and notarized per install docs); Linux and Windows use a script or git clone; checked 2027-01-01 (not downloaded)',
  tagline: {
    en: 'Source-available local dashboard that lists and steers Claude Code, Codex and other coding agent sessions; its docs say there is no login, so it has broad access to your machine',
    de: 'Lokales Dashboard mit einsehbarem Quellcode, das Sitzungen von Claude Code, Codex und anderen Coding-Agenten steuert; laut Dokumentation ohne Anmeldung, mit weitreichendem Zugriff',
    fr: 'Tableau de bord local à code consultable pour piloter Claude Code, Codex et d’autres agents ; sans connexion selon sa documentation, avec un large accès à la machine',
    ja: 'Claude CodeやCodexなどのセッションをまとめて操作するソース公開のローカル管理画面。資料ではログインなし、PCへの権限が広い',
    zh: '源码可见的本地控制台，统一管理 Claude Code、Codex 等编程代理会话；文档称无登录验证，对电脑访问权限很大',
    es: 'Panel local de código visible para dirigir Claude Code, Codex y otros agentes; según su documentación sin inicio de sesión y con amplio acceso al equipo',
    pt: 'Painel local de código disponível para conduzir Claude Code, Codex e outros agentes; segundo a documentação sem login e com amplo acesso à máquina',
    ar: 'لوحة محلية شيفرتها متاحة لإدارة جلسات Claude Code وCodex ووكلاء آخرين؛ دون تسجيل دخول وفق توثيقه وبصلاحيات واسعة على الجهاز',
    ko: 'Claude Code, Codex 등 코딩 에이전트 세션을 모아 조작하는 소스 공개형 로컬 대시보드. 문서상 로그인이 없고 컴퓨터 접근 범위가 넓음',
  },
  reviewSlug: 'claude-command-center-review',
  pqReview: { date: '2026-12-25', version: '7.10.0', versionSourceUrl: 'https://github.com/amirfish1/ccc/releases/tag/v7.10.0' },
  // coding-assistants segment: only agentMode is set (it spawns and steers coding agents); local-model use is qualified and left out.
  compare: { agentMode: true, desktopApp: true, webUi: true, cliTool: true },
  verdict: 'Best for a developer who runs several coding agents on a personal machine and reads the security policy first; its security policy says there is no login and headless Claude runs skip permission prompts.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/amirfish1/ccc/releases/tag/v7.12.0',
}
