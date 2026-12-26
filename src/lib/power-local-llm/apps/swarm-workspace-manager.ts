// Local AI App Directory — Splay, formerly Swarm (layer: Linux workspace manager running coding-agent CLIs in parallel git worktrees; ships no model)
// Added 2026-12-25 at the owner's request under the requested slug (the project renamed itself; README, CHANGELOG 0.2.0 and the maker's blog prove it is the same project).
// No maker outreach; no founder badge. Not tested hands-on.
// Facts verified 2026-12-25 against: splay.sh, splay.sh/install.sh, github.com/splay-sh/splay (README, MANUAL, CHANGELOG, LICENSE, source archive of v0.2.0,
// forges/github.rs, issues), penberg.org/blog/swarm.html. No privacy policy or imprint (splay.sh/privacy etc. are 404) -> no HQ flag.
// Engine/locality follow the Orca and Emdash precedent: no model, no local-inference mode documented.
// Last upstream update: 2026-11-13 (commit on main); release v0.2.0 on 2026-10-12 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'swarm-workspace-manager',
  name: 'Splay',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['desktop', 'cli'],
  locality: 'cloud', // runs no model; sessions run on your machine and each agent CLI uses its own provider
  platforms: ['linux'], // x86-64 releases only, glibc 2.39+, GTK 4
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Gemini CLI', 'Aider', 'GitHub'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null, // no model runs through Splay itself
  stars: 115,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'splay.sh',
  storeLinks: {
    web: 'https://splay.sh',
    github: 'https://github.com/splay-sh/splay',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README and splay.sh: `curl -fsSL https://splay.sh/install.sh | sh` downloads the release tarball, verifies its SHA-256 and installs splay and splayctl into ~/.local/bin; GTK 4 must already be present; checked 2026-12-25',
  tagline: {
    en: 'Free Linux app (formerly Swarm) that runs coding agents side by side, each in its own git worktree with persistent terminals',
    de: 'Kostenlose Linux-App (früher Swarm), die Coding-Agenten nebeneinander ausführt, jeden in eigenem Git-Worktree mit dauerhaften Terminals',
    fr: "Application Linux gratuite (ex-Swarm) qui exécute des agents de code en parallèle, chacun dans son git worktree avec des terminaux persistants",
    ja: '旧称Swarmの無料Linuxアプリ。複数のコーディングエージェントを個別のgit worktreeと常駐ターミナルで並行実行',
    zh: '免费的 Linux 应用（原名 Swarm），让多个编程智能体在各自的 git worktree 和持久终端中并行运行',
    es: 'App gratuita para Linux (antes Swarm) que ejecuta agentes de programación en paralelo, cada uno en su git worktree con terminales persistentes',
    pt: 'App gratuito para Linux (antes Swarm) que executa agentes de programação em paralelo, cada um em seu git worktree com terminais persistentes',
    ar: 'تطبيق Linux مجاني (Swarm سابقًا) يشغّل وكلاء البرمجة بالتوازي، لكل منهم git worktree خاص وطرفيات دائمة',
    ko: '무료 Linux 앱(구 Swarm). 코딩 에이전트를 각자의 git worktree와 유지되는 터미널에서 병렬 실행',
  },
  reviewSlug: 'swarm-workspace-manager-review',
  pqReview: { date: '2026-12-25', version: '0.2.0', versionSourceUrl: 'https://github.com/splay-sh/splay/releases/tag/v0.2.0' },
  compare: { agentMode: true, desktopApp: true, cliTool: true, worktrees: true },
  verdict: 'Best for Linux developers who already use terminal coding agents and want one place for worktrees and sessions; check that the features you want are in the release, because the website shows sandboxing that 0.2.0 does not contain. PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-13', // latest commit on main; release v0.2.0 on 2026-10-12
  lastUpstreamUpdateSource: 'https://github.com/splay-sh/splay',
}
