// Local AI App Directory — Ralph TUI by subsy (layer: terminal loop orchestrator for coding agents; MIT).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on testing.
// Facts read 2026-12-25 from ralph-tui.com (+ docs), github.com/subsy/ralph-tui (README, LICENSE, v0.12.1 source, issues), npm ralph-tui.
// The site's canonical tag names ralph-tui.dev, which did not resolve in the curl check; ralph-tui.com serves it, so it is used.
// Last upstream update: 2026-12-25 (npm 0.12.1, tag v0.12.1) -> NOT stale.
// HQ unset: no privacy policy, impressum or company page names a country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ralph-tui',
  name: 'Ralph TUI',
  categories: ['multi-agent-orchestration'],
  interfaces: ['cli'],
  locality: 'hybrid', // runs locally; the connected agent may use a cloud model or a local Ollama model (OpenCode plugin)
  platforms: ['mac', 'linux', 'win'],
  worksWith: ['Claude Code', 'OpenCode', 'Codex', 'Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 2482, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'ralph-tui.com',
  storeLinks: { web: 'https://ralph-tui.com', github: 'https://github.com/subsy/ralph-tui' },
  installEffort: 'one-command',
  installEvidence: 'ralph-tui.com: "bun install -g ralph-tui" (Bun required; package.json engines bun >=1.3.6); npm 0.12.1; checked 2026-12-25',
  tagline: {
    en: 'Open-source terminal loop that feeds a task list to Claude Code, OpenCode and other coding agents',
    de: 'Quelloffene Terminal-Schleife, die eine Aufgabenliste an Claude Code, OpenCode und andere Coding-Agenten übergibt',
    fr: 'Boucle en terminal open source qui confie une liste de tâches à Claude Code, OpenCode et d’autres agents de code',
    ja: 'タスク一覧をClaude CodeやOpenCodeなどのコーディングエージェントに順に渡すオープンソースのターミナルツール',
    zh: '把任务清单逐项交给 Claude Code、OpenCode 等编程智能体的开源终端循环工具',
    es: 'Bucle de terminal de código abierto que entrega una lista de tareas a Claude Code, OpenCode y otros agentes',
    pt: 'Loop de terminal de código aberto que entrega uma lista de tarefas ao Claude Code, OpenCode e outros agentes',
    ar: 'حلقة طرفية مفتوحة المصدر تسلّم قائمة المهام إلى Claude Code وOpenCode ووكلاء برمجة آخرين',
    ko: '작업 목록을 Claude Code, OpenCode 등 코딩 에이전트에 차례로 넘기는 오픈소스 터미널 도구',
  },
  reviewSlug: 'ralph-tui-review',
  pqReview: { date: '2026-12-25', version: '0.12.1', versionSourceUrl: 'https://www.npmjs.com/package/ralph-tui' },
  verdict: 'Best for developers who want an unattended task loop around a coding agent they already use; limited by permission prompts being skipped by default, an opt-in sandbox and no built-in model.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, cliTool: true, approvals: false, worktrees: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://www.npmjs.com/package/ralph-tui',
}
