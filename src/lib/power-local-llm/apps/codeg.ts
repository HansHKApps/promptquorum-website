// Local AI App Directory — Codeg (layer: open-source multi-agent coding workspace; runs vendor agent CLIs, ships no model)
// Added 2026-12-25 from the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge; not hands-on tested. Review: codeg-review.
// Facts read 2026-12-25 from the GitHub README, API, release v0.60.0, LICENSE, docs/CLIENT-PRIVACY.md and source (spacering-net/codeg; the former
// xintaofei/codeg URL redirects to it), docs.codeg.app (installation, privacy, authentication, computer use, voice input, deployment),
// spacering.net privacy + terms, issue #1070 and the Apple lookup API for "Codeg Client" (id6785199071, 2.1.1, free).
// locality 'hybrid': app, sessions and data stay on the user's computer or server; agents call the model provider the user configures. The source
// 0.61.0 release notes (read 2027-01-01) list Ollama and LM Studio on your own computer as selectable providers (not tested).
// HQ: unset. No imprint or company address found; spacering.net privacy/terms name no country of the operator (the privacy policy only says data is
// stored outside mainland China, which is not an HQ statement).
// Last upstream update: 2027-01-01 (release v0.62.1 and commits, read 2027-01-01) -> NOT stale (3-month rule).
// compare (coding-assistants segment): agentMode (core purpose), mcp (README lists MCP). Other attributes not stated on README/docs, left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'codeg',
  name: 'Codeg',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['desktop', 'web', 'mobile', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'ipados', 'android', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Gemini CLI', 'Cline', 'Cursor', 'MCP', 'Docker', 'Telegram'],
  engine: 'external',
  license: 'Apache-2.0', // GitHub LICENSE + README, checked 2026-12-25
  price: 'free', // open source; no paid tier found for Codeg; agent/model access is separate; checked 2026-12-25
  hardware: null, // no model of its own; no RAM requirement stated
  stars: 5121, // GitHub API stargazers_count, read 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'docs.codeg.app',
  storeLinks: {
    web: 'https://docs.codeg.app',
    github: 'https://github.com/spacering-net/codeg',
    appStore: 'https://apps.apple.com/app/codeg-client/id6785199071',
  },
  installEffort: 'installer',
  installEvidence: 'github.com/spacering-net/codeg/releases and docs.codeg.app/getting-started/installation, checked 2027-01-01: release v0.62.1; .dmg for Apple Silicon and Intel (macOS), x64 and Arm64 setup .exe (Windows), AppImage (x64), .deb and .rpm (Linux). iOS: "Codeg Client" on the App Store; Android: APK from the mobile releases. Server: install script or Docker. Agent CLIs are needed in addition.',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/spacering-net/codeg/releases/tag/v0.62.1',
  mcpSupport: true, // README "Skills & MCP"; not tested
  pqReview: { date: '2027-01-01', version: '0.62.1', versionSourceUrl: 'https://github.com/spacering-net/codeg/releases/tag/v0.62.1' },
  compare: { agentMode: true, mcp: true, desktopApp: true, webUi: true, cliTool: true, worktrees: true },
  tagline: {
    en: 'Free, open-source (Apache-2.0) workspace that runs coding agents such as Claude Code, Codex and OpenCode together on desktop, your own server or Docker; no model of its own',
    de: 'Kostenloser Open-Source-Arbeitsbereich (Apache-2.0), der Coding-Agenten wie Claude Code, Codex und OpenCode gemeinsam auf dem Desktop, eigenem Server oder per Docker ausführt; ohne eigenes Modell',
    fr: 'Espace de travail gratuit et open source (Apache-2.0) qui réunit des agents de code comme Claude Code, Codex et OpenCode sur ordinateur, serveur personnel ou Docker ; aucun modèle propre',
    ja: 'Claude Code、Codex、OpenCodeなどのコーディングエージェントを、デスクトップ・自前サーバー・Dockerでまとめて使える無料のオープンソース（Apache-2.0）ワークスペース。独自モデルはなし',
    zh: '免费开源（Apache-2.0）的工作台，在桌面、自有服务器或 Docker 上同时运行 Claude Code、Codex、OpenCode 等编程智能体；自身不带模型',
    es: 'Espacio de trabajo gratuito y de código abierto (Apache-2.0) que reúne agentes de programación como Claude Code, Codex y OpenCode en el escritorio, tu servidor o Docker; sin modelo propio',
    pt: 'Espaço de trabalho gratuito e de código aberto (Apache-2.0) que reúne agentes de programação como Claude Code, Codex e OpenCode no desktop, no seu servidor ou em Docker; sem modelo próprio',
    ar: 'مساحة عمل مجانية ومفتوحة المصدر (Apache-2.0) تشغّل وكلاء برمجة مثل Claude Code وCodex وOpenCode معًا على الحاسوب أو خادمك الخاص أو Docker؛ دون نموذج خاص بها',
    ko: 'Claude Code, Codex, OpenCode 같은 코딩 에이전트를 데스크톱, 자체 서버, Docker에서 함께 실행하는 무료 오픈소스(Apache-2.0) 작업 공간. 자체 모델은 없음',
  },
  reviewSlug: 'codeg-review',
  verdict: 'Best for developers who already use one or more coding-agent CLIs and want them in one free workspace with server and phone access; not a way to get a model, and the Windows installer is unsigned.',
  lastVerifiedDate: '2027-01-01',
}
