// Local AI App Directory — opcode (layer: open-source Tauri desktop GUI for the Claude Code CLI: sessions, custom agents, usage dashboard, MCP management; AI angle = no model of its own, it launches the Claude Code binary which calls Anthropic's cloud models)
// Added 2026-12-23 from the owner's request (wave 5, devtools group of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: opcode-review.
// Facts read 2026-12-23 from the GitHub README, the GitHub API (winfunc/opcode, formerly getAsterisk/opcode), release v0.2.0 (2025-08-31, notes + assets), the source
// (src/lib/analytics, src-tauri/src/claude_binary.rs, commands/claude.rs, commands/proxy.rs) and opcode.sh (single-page site).
// Inclusion note: borderline for a local-AI directory (local app, cloud AI via Claude Code, no local model documented); listed with locality 'cloud' and candid review text, same logic as Orca.
// Honest AI angle: launches the Claude Code binary and passes it only an allowlist of environment variables (PATH, HOME, USER, SHELL, LANG, NODE_PATH, NVM_*, HOMEBREW_*, proxy vars); no local model or custom endpoint documented.
// Telemetry: README Security section says no telemetry; v0.2.0 release notes say "Added anonymized analytics tracking"; source has a PostHog analytics module with a consent dialog whose defaults are enabled.
//   The review states both, attributed to the README / release notes / source, and says PromptQuorum did not test what a release build sends.
// HQ: NO flag. README credits Asterisk; opcode.sh is a single-page app whose /privacy, /terms and /about return the same shell, so no policy, imprint or address was found.
// Last upstream update: 2026-11-06 (last commit on main; latest release v0.2.0 on 2025-08-31) -> not stale on 2026-12-23 (about 47 days); the 90-day line is crossed after about 2027-02-04.
// compare (coding-assistants segment): agentMode (custom agents run as background processes), mcp (MCP server management). Other attributes not stated, left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opcode',
  name: 'opcode',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['desktop'],
  locality: 'cloud', // runs no model; the Claude Code binary it launches calls Anthropic's cloud models — no local-model path documented
  platforms: ['mac', 'linux'], // v0.2.0 release assets: macOS universal DMG, Linux AppImage + DEB; Windows only from source per README
  worksWith: ['Claude Code', 'Claude Desktop', 'MCP', 'PostHog'],
  engine: 'external',
  license: 'AGPL-3.0', // GitHub LICENSE + README, checked 2026-12-23
  price: 'free', // open source; Claude Code access is separate; checked 2026-12-23
  hardware: null, // no model runs through opcode itself
  stars: 22501, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'opcode.sh',
  storeLinks: { web: 'https://opcode.sh', github: 'https://github.com/winfunc/opcode' },
  installEffort: 'installer',
  installEvidence: 'github.com/winfunc/opcode/releases/tag/v0.2.0, checked 2026-12-23: assets include opcode_v0.2.0_macos_universal.dmg (macOS) and a Linux AppImage plus .deb; the README still says "Release Executables Will Be Published Soon" and describes building from source for Windows. The Claude Code CLI is installed separately.',
  installOn: ['mac', 'linux'],
  lastUpstreamUpdate: '2026-11-06',
  lastUpstreamUpdateSource: 'https://github.com/winfunc/opcode',
  mcpSupport: true, // README: MCP server management; not tested
  pqReview: { date: '2026-12-23', version: '0.2.0', versionSourceUrl: 'https://github.com/winfunc/opcode/releases/tag/v0.2.0' },
  compare: { agentMode: true, mcp: true, desktopApp: true },
  tagline: {
    en: 'Free, open-source (AGPL-3.0) desktop GUI for the Claude Code CLI on macOS and Linux with session browsing, custom agents, usage tracking and MCP management; no model of its own, Claude Code calls Anthropic\'s cloud',
    de: 'Kostenlose Open-Source-Desktop-GUI (AGPL-3.0) für die Claude-Code-CLI unter macOS und Linux mit Sitzungsübersicht, eigenen Agenten, Nutzungsverfolgung und MCP-Verwaltung; kein eigenes Modell, Claude Code ruft die Cloud von Anthropic auf',
    fr: 'GUI de bureau gratuite et open source (AGPL-3.0) pour la CLI Claude Code sous macOS et Linux, avec navigation des sessions, agents personnalisés, suivi d’usage et gestion MCP ; aucun modèle propre, Claude Code appelle le cloud d’Anthropic',
    ja: 'macOSとLinux向けの無料・オープンソース（AGPL-3.0）のClaude Code CLI用デスクトップGUI。セッション閲覧、カスタムエージェント、使用量追跡、MCP管理を備える。独自モデルは持たず、Claude CodeがAnthropicのクラウドを呼び出す',
    zh: '免费开源（AGPL-3.0）的 Claude Code CLI 桌面图形界面，支持 macOS 和 Linux，提供会话浏览、自定义智能体、用量跟踪和 MCP 管理；自身不带模型，由 Claude Code 调用 Anthropic 云端',
    es: 'GUI de escritorio gratuita y de código abierto (AGPL-3.0) para la CLI de Claude Code en macOS y Linux, con exploración de sesiones, agentes personalizados, seguimiento de uso y gestión de MCP; sin modelo propio, Claude Code llama a la nube de Anthropic',
    pt: 'GUI de desktop gratuita e de código aberto (AGPL-3.0) para a CLI do Claude Code em macOS e Linux, com navegação de sessões, agentes personalizados, acompanhamento de uso e gerenciamento de MCP; sem modelo próprio, o Claude Code chama a nuvem da Anthropic',
    ar: 'واجهة سطح مكتب رسومية مجانية ومفتوحة المصدر (AGPL-3.0) لأداة Claude Code CLI على macOS وLinux، تتيح تصفح الجلسات والوكلاء المخصصين وتتبع الاستخدام وإدارة MCP؛ دون نموذج خاص بها، إذ يستدعي Claude Code سحابة Anthropic',
    ko: 'macOS와 Linux용 무료 오픈소스(AGPL-3.0) Claude Code CLI 데스크톱 GUI. 세션 탐색, 사용자 정의 에이전트, 사용량 추적, MCP 관리를 제공함. 자체 모델은 없으며 Claude Code가 Anthropic 클라우드를 호출함',
  },
  reviewSlug: 'opcode-review',
  lastVerifiedDate: '2026-12-23',
}
