// Local AI App Directory — Emdash (Emdash Classic; layer: open-source desktop app that runs coding-agent CLIs in parallel git worktrees; AI angle = it ships no model, each agent CLI uses its own provider)
// Added 2026-12-23 from the owner's request (wave 5, devtools group of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: emdash-review.
// Facts read 2026-12-23 from emdash.com/classic, emdash.com/docs/providers (35 agent CLIs), emdash.com/docs/telemetry, emdash.com/privacy, the README and the GitHub API
// (generalaction/emdash: Apache-2.0; release v1.2.22 published 2026-12-21; last commit 2026-12-23).
// Name/site check: generalaction/emdash is "Emdash Classic"; the maker says new development moved to Emdash 2.0 (cloud, early access). Unrelated to the Emdash CMS.
// Honest AI angle: no model, no local-inference mode documented -> locality 'cloud' (Orca precedent), engine 'external'. README: local-first, SQLite, nothing sent to Emdash servers;
//   telemetry (PostHog) on by default in production builds, opt-out (attributed to the telemetry doc in the review).
// HQ: US. Privacy policy (https://emdash.com/privacy) names General Action, Inc., 156 2nd Street, Suite 310, San Francisco, CA 94105.
// Last upstream update: 2026-12-23 (last commit; release v1.2.22 on 2026-12-21) -> NOT stale (3-month rule).
// compare (coding-assistants segment): agentMode (core purpose), mcp (README lists MCP). Other attributes not stated, left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'emdash',
  name: 'Emdash',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['desktop'],
  locality: 'cloud', // runs no model; every launched coding agent CLI calls its own provider — no local-inference mode documented
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Qwen Code', 'Goose', 'Cline', 'Continue', 'Cursor', 'GitHub', 'Linear', 'Jira', 'GitLab'],
  engine: 'external',
  license: 'Apache-2.0', // GitHub LICENSE + README, checked 2026-12-23
  price: 'free', // open source; no paid tier found for the Classic desktop app; checked 2026-12-23
  hardware: null, // no model runs through Emdash itself
  stars: 6398, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'emdash.com',
  storeLinks: { web: 'https://emdash.com/classic', github: 'https://github.com/generalaction/emdash' },
  installEffort: 'installer',
  installEvidence: 'github.com/generalaction/emdash/releases/tag/v1.2.22, checked 2026-12-23: assets include emdash-arm64.dmg and emdash-x64.dmg (macOS), emdash-x64.exe (Windows) and emdash-x86_64.AppImage plus .deb/.rpm (Linux); the README also lists "brew install --cask emdash". The coding-agent CLIs you want to run are installed separately.',
  hqCountry: 'US',
  hqCountrySource: 'https://emdash.com/privacy',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/generalaction/emdash',
  mcpSupport: true, // README feature list names MCP; not tested
  pqReview: { date: '2026-12-23', version: '1.2.22', versionSourceUrl: 'https://github.com/generalaction/emdash/releases/tag/v1.2.22' },
  compare: { agentMode: true, mcp: true, desktopApp: true, worktrees: true },
  tagline: {
    en: 'Free, open-source (Apache-2.0) desktop app for macOS, Windows and Linux that runs coding agent CLIs such as Claude Code, Codex and OpenCode in parallel git worktrees, locally or over SSH; no model of its own',
    de: 'Kostenlose Open-Source-Desktop-App (Apache-2.0) für macOS, Windows und Linux, die Coding-Agent-CLIs wie Claude Code, Codex und OpenCode parallel in Git-Worktrees ausführt, lokal oder per SSH; ein eigenes Modell gehört nicht dazu',
    fr: 'Application de bureau gratuite et open source (Apache-2.0) pour macOS, Windows et Linux qui exécute des CLI d’agents de code comme Claude Code, Codex et OpenCode en parallèle dans des git worktrees, en local ou en SSH ; aucun modèle propre',
    ja: '無料・オープンソース（Apache-2.0）のデスクトップアプリ（macOS・Windows・Linux対応）。Claude Code、Codex、OpenCodeなどのコーディングエージェントCLIをgit worktreeで並列実行し、ローカルでもSSH経由でも使える。独自モデルは持たない',
    zh: '免费开源（Apache-2.0）的桌面应用，支持 macOS、Windows 和 Linux，可在 git worktree 中并行运行 Claude Code、Codex、OpenCode 等编程智能体 CLI，支持本地或 SSH；自身不带模型',
    es: 'App de escritorio gratuita y de código abierto (Apache-2.0) para macOS, Windows y Linux que ejecuta CLIs de agentes de programación como Claude Code, Codex y OpenCode en git worktrees paralelos, en local o por SSH; sin modelo propio',
    pt: 'App de desktop gratuito e de código aberto (Apache-2.0) para macOS, Windows e Linux que executa CLIs de agentes de programação como Claude Code, Codex e OpenCode em git worktrees paralelos, local ou por SSH; sem modelo próprio',
    ar: 'تطبيق سطح مكتب مجاني ومفتوح المصدر (Apache-2.0) لأنظمة macOS وWindows وLinux يشغّل واجهات وكلاء البرمجة مثل Claude Code وCodex وOpenCode بالتوازي في git worktrees، محليًا أو عبر SSH؛ دون نموذج خاص به',
    ko: '무료 오픈소스(Apache-2.0) 데스크톱 앱(macOS, Windows, Linux). Claude Code, Codex, OpenCode 같은 코딩 에이전트 CLI를 git worktree에서 병렬로 실행하며 로컬 또는 SSH로 사용 가능. 자체 모델은 없음',
  },
  reviewSlug: 'emdash-review',
  lastVerifiedDate: '2026-12-23',
}
