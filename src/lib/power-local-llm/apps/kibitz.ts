// Local AI App Directory — Kibitz (layer: live commentary and prompt dispatch for Claude Code and Codex sessions)
// Added 2026-12-25 at the owner's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: kibitz.sh (+ privacy.html, terms.html; no country named), github.com/kibitzsh/kibitz (README, LICENSE = MIT,
// src/core providers/types, commits), VS Code Marketplace (0.0.9, 2026-03-01), npm and Homebrew tap (0.0.6). Not tested hands-on.
// Locality 'cloud': installs and runs on the user's machine, but commentary is written by Claude/Codex; no local-model option documented.
// Last upstream update: 2026-10-02 (commit 8414d9c2, Windows build fix) -> not stale on 2026-12-25; crosses the 3-month line early January 2027.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kibitz',
  name: 'Kibitz',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['plugin', 'cli'],
  locality: 'cloud', // commentary and dispatched prompts go through the user's Claude Code / Codex CLI
  platforms: ['mac', 'win', 'linux'], // Linux is "best effort" per the maker
  worksWith: ['Claude Code', 'Codex'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // the tool itself; a Claude or Codex plan is needed
  hardware: null,
  stars: 489,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'kibitz.sh',
  storeLinks: {
    web: 'https://kibitz.sh',
    github: 'https://github.com/kibitzsh/kibitz',
  },
  installEffort: 'one-command',
  installEvidence: 'kibitz.sh: VS Code Marketplace install, or one command (brew install kibitzsh/tap/kibitz, npm install -g @kibitzsh/kibitz); needs an authenticated claude or codex CLI; checked 2026-12-25',
  tagline: {
    en: 'Live commentary on your Claude Code and Codex sessions, with prompt dispatch from one box',
    de: 'Live-Kommentare zu Ihren Claude-Code- und Codex-Sitzungen, Prompts aus einem Eingabefeld senden',
    fr: 'Commentaire en direct de vos sessions Claude Code et Codex, avec envoi de prompts depuis un seul champ',
    ja: 'Claude CodeとCodexのセッションを実況し、1つの入力欄からプロンプトを送信',
    zh: '实时解说你的 Claude Code 与 Codex 会话，并从一个输入框发送提示词',
    es: 'Comentario en directo de tus sesiones de Claude Code y Codex, con envío de prompts desde una sola caja',
    pt: 'Comentários ao vivo sobre suas sessões do Claude Code e Codex, com envio de prompts de uma única caixa',
    ar: 'تعليق مباشر على جلسات Claude Code وCodex مع إرسال المطالبات من مربع واحد',
    ko: 'Claude Code와 Codex 세션을 실시간 해설하고 하나의 입력창에서 프롬프트 전송',
  },
  reviewSlug: 'kibitz-review',
  pqReview: { date: '2026-12-25', version: '0.0.9', versionSourceUrl: 'https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz' },
  compare: {
    localLlm: false, // no local-model option documented; commentary runs through Claude or Codex
    ollama: false,
    vscode: true,
    jetbrains: false, // only a VS Code extension and a CLI are published
    autocomplete: false, // monitors sessions; no inline completion
  },
  verdict: 'Best for developers who already pay for Claude Code or Codex and want one readable view of several sessions; the commentary calls count against that plan, and the published packages (March 2026) are older than the repository. PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-02', // latest substantive commit (build fix); published packages date from 2026-03-01
  lastUpstreamUpdateSource: 'https://github.com/kibitzsh/kibitz',
}
