// Local AI App Directory — Claude DevTools (layer: local log viewer / debugger for Claude Code sessions)
// Added 2026-12-25 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: claude-dev.tools (home, docs, changelog), github.com/matt1398/claude-devtools
// (README, LICENSE, SECURITY.md, docker-compose.yml, standalone.ts, ConfigManager.ts at tag v0.6.0, release v0.6.0 assets, open issues)
// and the Homebrew cask (0.6.0). Nothing installed or run. It is a viewer: it runs no model; no local-model support is documented.
// HQ: individual GitHub account, no privacy policy or imprint found -> no flag.
// Last upstream update: 2026-12-19 (release v0.6.0, latest push the same day) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'claude-devtools',
  name: 'Claude DevTools',
  categories: ['observability', 'dev-tools-testing-docs'],
  interfaces: ['desktop', 'web'],
  locality: 'local', // reads ~/.claude/ on the machine (or over SSH); SECURITY.md: no third-party calls apart from the GitHub update check
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: null,
  engine: 'external', // runs no model; it reads the logs Claude Code writes
  license: 'MIT',
  price: 'free',
  hardware: null, // no requirement published
  stars: 4102, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  url: 'claude-dev.tools',
  storeLinks: {
    web: 'https://claude-dev.tools',
    github: 'https://github.com/matt1398/claude-devtools',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Release v0.6.0 assets: arm64 and x64 .dmg, x64 Setup .exe, .AppImage/.deb/.rpm/.pacman; README also lists brew install --cask claude-devtools; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free, MIT-licensed viewer for Claude Code session logs: tool calls, token use per turn and subagent trees, read from your own machine',
    de: 'Kostenloser Viewer (MIT) für Sitzungsprotokolle von Claude Code: Tool-Aufrufe, Token pro Schritt und Subagent-Bäume, gelesen vom eigenen Rechner',
    fr: 'Visionneuse gratuite (MIT) des journaux de session Claude Code : appels d’outils, jetons par tour et arbres de sous-agents, lus sur votre machine',
    ja: 'Claude Codeのセッションログを自分のマシンから読むMITライセンスの無料ビューア。ツール呼び出し、ターンごとのトークン、サブエージェントの木を表示',
    zh: '免费的 MIT 许可 Claude Code 会话日志查看器：从本机读取工具调用、每轮 token 用量和子代理树',
    es: 'Visor gratuito (MIT) de los registros de sesión de Claude Code: llamadas a herramientas, tokens por turno y árboles de subagentes, leídos en tu equipo',
    pt: 'Visualizador gratuito (MIT) dos registros de sessão do Claude Code: chamadas de ferramentas, tokens por turno e árvores de subagentes, lidos no seu computador',
    ar: 'عارض مجاني برخصة MIT لسجلات جلسات Claude Code: استدعاءات الأدوات والرموز لكل دور وأشجار الوكلاء الفرعيين، تُقرأ من جهازك',
    ko: 'Claude Code 세션 로그를 내 컴퓨터에서 읽는 MIT 라이선스 무료 뷰어: 도구 호출, 턴별 토큰, 서브에이전트 트리 표시',
  },
  reviewSlug: 'claude-devtools-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.6.0',
    versionSourceUrl: 'https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0',
  },
  // Observability segment. tracing: tool-call and subagent execution traces (README); dockerDeploy: Dockerfile + docker-compose.yml.
  // Evaluations, prompt management, OpenTelemetry and local-LLM support are not stated, so they are left unset.
  compare: { tracing: true, dockerDeploy: true, desktopApp: true, webUi: true },
  verdict: 'Best for Claude Code users who want to read, search and debug their own session logs in a desktop app; limited by being a log viewer that runs no model, and by a Docker setup whose server we found no login for, so bind it to 127.0.0.1.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/matt1398/claude-devtools/releases/tag/v0.6.0',
}
