// Local AI App Directory: Dodaios (formerly Personal Jarvis; layer: desktop, agentic workspace that briefs and runs coding agents)
// Added 2026-12-25. Facts read 2026-12-25 from dodaios.ai (home, architecture, FAQ, compare, code signing, macOS first launch, privacy policy updated 2026-12-06,
// imprint updated 2026-10-02), the raw README of github.com/Dodaios/Dodaios (Apache-2.0) and GitHub Releases (v7.3.1 published 2026-12-21; commits to 2026-12-25).
// Runs no model itself: each coding agent is started through its own official CLI (user signs in), the assistant uses a provider key/plan or local Ollama / OpenAI-compatible server.
// Re-read 2027-01-01: v7.4.1 (2026-12-29) makes new chats and coding threads start in safe approval modes (README, safety-and-approvals doc). Voice, scheduled work,
// missions and chats from 7.4.0 or earlier can still run in Bypass. The architecture page still described the older default. Windows installer unsigned, macOS images not notarized.
// HQ: Germany. Imprint and privacy policy name a private operator at a German address. Free, no prices. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dodaios',
  name: 'Dodaios',
  categories: ['code-assistants-ide-plugins', 'multi-agent-orchestration'],
  interfaces: ['desktop', 'cli', 'web'],
  locality: 'hybrid', // local desktop app and headless server; chats and memory stay local, assistant can use local Ollama, but coding agents and most providers are cloud
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Ollama', 'Claude Code', 'Codex', 'OpenCode', 'Cursor CLI', 'GitHub', 'MCP'],
  engine: 'external', // runs no model; providers, plans, agent CLIs or local Ollama
  license: 'Apache-2.0', // releases up to 1.6.0 and 5.7.0 remain MIT (site footer)
  price: 'free', // no Dodaios account, no paid tier (README, site)
  hardware: null, // sources state no minimum for Dodaios itself
  stars: 532, // GitHub API read 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'dodaios.ai',
  storeLinks: {
    github: 'https://github.com/Dodaios/Dodaios',
    web: 'https://dodaios.ai',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: GitHub Releases v7.4.1 (2026-12-29) carries Dodaios-Setup-x64.exe, Dodaios-macOS-arm64.dmg, Dodaios-macOS-x64.dmg, Dodaios-Linux-x86_64.AppImage and dodaios_7.4.1_amd64.deb; the site also offers a one-line install script; the code signing policy says the Windows installer is unsigned and the macOS images are not notarized',
  tagline: {
    en: 'Free open-source desktop app that turns a rough request into briefs for coding agents such as Claude Code and Codex, runs them from one chat and supports local Ollama; since 7.4.1 new chats ask before acting',
    de: 'Kostenlose, quelloffene Desktop-App, die aus einer groben Anfrage Aufträge für Coding-Agenten wie Claude Code und Codex macht, sie aus einem Chat startet und lokales Ollama unterstützt; seit 7.4.1 fragen neue Chats vor dem Handeln nach',
    fr: "Application de bureau gratuite et open source qui transforme une demande approximative en consignes pour des agents de code comme Claude Code et Codex, les lance depuis un chat et prend en charge Ollama en local ; depuis la 7.4.1, les nouveaux chats demandent avant d’agir",
    ja: 'ざっくりした依頼をClaude CodeやCodexなどのコーディングエージェント向けの指示書に変え、1つのチャットから動かす無料のオープンソースのデスクトップアプリ。ローカルのOllamaに対応し、7.4.1から新しいチャットは実行前に確認します',
    zh: '免费开源的桌面应用，把含糊的需求写成给 Claude Code、Codex 等编程智能体的任务说明，并在一个对话中运行，支持本地 Ollama；7.4.1 版起新对话在操作前先询问',
    es: 'App de escritorio gratuita y de código abierto que convierte una petición vaga en encargos para agentes como Claude Code y Codex, los ejecuta desde un chat y admite Ollama en local; desde la 7.4.1 los chats nuevos preguntan antes de actuar',
    pt: 'App de desktop gratuito e de código aberto que transforma um pedido vago em tarefas para agentes como Claude Code e Codex, roda-os a partir de um chat e aceita Ollama local; desde a 7.4.1 chats novos perguntam antes de agir',
    ar: 'تطبيق مكتبي مجاني ومفتوح المصدر يحوّل طلبًا عامًا إلى مهام لوكلاء برمجة مثل Claude Code وCodex ويشغّلهم من محادثة واحدة ويدعم Ollama محليًا؛ ومنذ 7.4.1 تسأل المحادثات الجديدة قبل التنفيذ',
    ko: '막연한 요청을 Claude Code, Codex 같은 코딩 에이전트용 지시서로 바꾸고 한 채팅에서 실행하는 무료 오픈소스 데스크톱 앱으로 로컬 Ollama를 지원하며, 7.4.1부터 새 채팅은 실행 전에 묻습니다',
  },
  hqCountry: 'DE',
  hqCountrySource: 'https://dodaios.ai/imprint/',
  reviewSlug: 'dodaios-review',
  pqReview: {
    date: '2027-01-01',
    version: '7.4.1',
    versionSourceUrl: 'https://github.com/Dodaios/Dodaios/releases/tag/v7.4.1',
  },
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true, desktopApp: true, webUi: true, cliTool: true, worktrees: true }, // site/README: Ollama and local OpenAI-compatible servers, agent runs, MCP servers, read 2026-12-25
  verdict: 'Best for developers who already use coding agents such as Claude Code or Codex and want briefs, worktrees and checked results in one free open-source app, with local Ollama for the assistant; check the permission mode for voice and scheduled work (Bypass by default for app actions); the Windows installer is unsigned, the Mac images are not notarized and cloud coding agents send context to their providers.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01', // last commit to main 2027-01-01; latest release v7.4.1 published 2026-12-29
  lastUpstreamUpdateSource: 'https://github.com/Dodaios/Dodaios/commits/main',
}
