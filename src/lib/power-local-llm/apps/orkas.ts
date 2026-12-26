// Local AI App Directory — Orkas (layer: desktop multi-agent workspace)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Facts read 2026-12-25: GitHub README + releases (app 3.5.1, tag v2026.12.25), orkas.ai /security/ /pricing/, privacy (updated 2026-10-13), terms.
// HQ: terms section 18 names PRC law and the courts at the registered address of the operating entity in mainland China.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'orkas',
  name: 'Orkas',
  categories: ['multi-agent-orchestration', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // files local by default; built-in Orkas model and managed features are cloud; local endpoints supported
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'Claude Code', 'Codex', 'OpenCode'],
  engine: 'external', // calls a cloud model or a local endpoint
  license: 'MIT',
  price: 'freemium', // Free; Lite $5.99, Pro $16.99, Max $29.99 per month (orkas.ai/pricing/, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 5461, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'docs'],
  url: 'orkas.ai',
  storeLinks: {
    web: 'https://orkas.ai',
    github: 'https://github.com/Orkas-AI/Orkas',
  },
  installEffort: 'installer',
  installEvidence: 'Release v2026.12.25 assets Orkas-3.5.1-arm64.dmg, Orkas-3.5.1.dmg, Orkas.Setup.3.5.1.exe (GitHub releases, 2026-12-25); Linux runs from source per README',
  installOn: ['mac', 'win'],
  hqCountry: 'CN',
  hqCountrySource: 'https://orkas.ai/views/legal/terms.html',
  tagline: {
    en: 'Open-source desktop app where one agent plans your goal and a team of agents works on it; the installer asks you to sign in',
    de: 'Open-Source-Desktop-App, in der ein Agent plant und ein Agententeam arbeitet; der Installer verlangt eine Anmeldung',
    fr: 'Application de bureau open source où un agent planifie et une équipe d’agents exécute ; l’installeur demande un compte',
    ja: '1つのエージェントが計画し、チームが実行するオープンソースのデスクトップアプリ。配布版はサインインが必要',
    zh: '一个代理做计划、代理团队执行的开源桌面应用；安装版需要登录',
    es: 'App de escritorio de código abierto donde un agente planifica y un equipo ejecuta; el instalador pide iniciar sesión',
    pt: 'App de desktop de código aberto em que um agente planeja e uma equipe executa; o instalador pede login',
    ar: 'تطبيق سطح مكتب مفتوح المصدر يخطط فيه وكيل وينفّذ فريق من الوكلاء؛ نسخة التثبيت تطلب تسجيل الدخول',
    ko: '한 에이전트가 계획하고 에이전트 팀이 수행하는 오픈소스 데스크톱 앱. 설치판은 로그인 필요',
  },
  reviewSlug: 'orkas-review',
  pqReview: { version: '3.5.1', date: '2026-12-25', versionSourceUrl: 'https://github.com/Orkas-AI/Orkas/releases' },
  // Comparison attributes from the README (local endpoints incl. Ollama; file changes and command execution; per-agent memory), 2026-12-25.
  compare: { localLlm: true, ollama: true, codeExecution: true, memory: true, desktopApp: true },
  verdict: 'Best for people who want several agents, including coding agents they already use, organized around projects; the installer needs a sign-in, so account-free local use means running from source.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Orkas-AI/Orkas/releases',
}
