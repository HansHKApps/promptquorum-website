// Local AI App Directory — TabPilot (layer: browser-control extension + local daemon + CLI for coding agents; no built-in model).
// Added 2026-12-23 after the maker (Nikhil Jadhav, Buildverse) emailed Hans and asked for a listing. The owner asked for "at least hybrid" and approved the add.
// Not hands-on tested by PromptQuorum. No founder-review badge (first badge needs the maker's explicit approval of the finished text).
// Sources read 2026-12-23: buildverse.fun/tabpilot (+ /tabpilot.md, /about, /privacy, /terms), github.com/jnikhil652/tabpilot (README, SECURITY.md,
// docs/phases/phase-6-trust.md, GitHub API, Releases v0.9.0).
// Notes:
// - License: MIT (GitHub API spdx + README). Free; no account, no API keys, no telemetry (README, SECURITY.md).
// - engine = 'external': TabPilot has no model of its own; the model is whichever coding agent the user runs (Claude Code, Codex, Cursor, OpenCode,
//   Antigravity, Gemini CLI, Windsurf, Cline, Aider or any shell script that can run a command).
// - locality = hybrid: the extension, daemon, audit log and approvals stay on the computer (Unix socket 0600, no TCP/HTTP listener, no cloud relay);
//   page content goes to whichever agent/model the user connects, which is a cloud model for Claude Code, Codex, Cursor or Gemini CLI and can be a local model
//   for an agent configured that way (the README names no local-model setup, so that path is not documented by the maker).
// - Install effort: terminal-setup. brew install jnikhil652/tap/tabpilot (or a standalone binary), then unzip the extension from Releases, turn on Developer mode,
//   Load unpacked, copy the extension id, run `tabpilot install --extension-id <id>`. Not on the Chrome Web Store (README, 2026-12-23). That is several steps with
//   Developer mode, so it is not one-command. Windows: release ships tabpilot-windows-x64.exe, but README says Windows native messaging is not set up automatically yet.
// - HQ flag: IN. buildverse.fun footer on every page: Majestic Rhythm County, Handewadi Road, Hadapsar, Pune, Maharashtra 411028, India; /privacy: "We are based in
//   Pune, Maharashtra, India"; /terms: governed by the laws of India, courts in Pune. Source: the privacy page (read together with terms, about and footer).
// - Version: pqReview.version 0.9.0 (GitHub release v0.9.0 published 2026-12-19; package.json 0.9.0). The maker's website still shows 0.8.3 on 2026-12-23.
// - Compare (autonomous-agents segment): webBrowsing true (core purpose). localLlm / ollama / memory / codeExecution / sandbox not stated -> unset
//   (the extension itself runs no model; eval_js runs script in the page, not a sandbox).
// - Stars: 0 (GitHub API 2026-12-23; repository created 2026-12-07).
// Last upstream update: 2026-12-22 (GitHub pushed_at 2026-12-22T09:39Z; latest release v0.9.0 on 2026-12-19) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tabpilot',
  name: 'TabPilot',
  categories: ['computer-browser-agents', 'mcp-servers-skills'],
  interfaces: ['plugin', 'cli'],
  locality: 'hybrid', // extension, daemon, approvals and audit log stay on your computer; page content goes to the coding agent and model you connect (cloud for most listed agents, local only if your agent is set up that way)
  platforms: ['mac', 'linux', 'win'], // Chromium browsers; Homebrew on macOS and Linux, standalone binaries for all three; Windows native messaging is not set up automatically yet (README)
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Antigravity', 'Gemini CLI', 'Chrome', 'Brave', 'Edge', 'Arc'],
  engine: 'external', // no model, no API keys: the coding agent you already use does the thinking
  license: 'MIT',
  price: 'free', // free, MIT, no account (README, website)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirement stated; any model runs inside the agent you connect
  stars: 0, // github.com/jnikhil652/tabpilot, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent'],
  url: 'buildverse.fun/tabpilot',
  storeLinks: {
    github: 'https://github.com/jnikhil652/tabpilot',
    web: 'https://buildverse.fun/tabpilot',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'On 2026-12-23 the README quickstart and buildverse.fun/tabpilot list three steps: brew install jnikhil652/tap/tabpilot (or a standalone binary from Releases), unzip tabpilot-extension-0.9.0.zip and load it unpacked with Developer mode on at chrome://extensions, then run tabpilot install --extension-id <id> and tabpilot doctor. No Chrome Web Store listing was linked. GitHub Releases v0.9.0 assets: tabpilot-darwin-arm64, tabpilot-darwin-x64, tabpilot-linux-arm64, tabpilot-linux-x64, tabpilot-windows-x64.exe, tabpilot-extension-0.9.0.zip, SHA256SUMS. README: Windows native messaging is not set up automatically yet.',
  hqCountry: 'IN',
  hqCountrySource: 'https://buildverse.fun/privacy', // "We are based in Pune, Maharashtra, India"; footer address Hadapsar, Pune 411028; /terms: laws of India, courts in Pune
  tagline: {
    en: 'Free open-source Chrome extension and CLI that lets the coding agent you already use (Claude Code, Codex, Cursor, OpenCode and others) control your signed-in Chrome through a local connection with no open network port; per-site approvals and a local audit log.',
    de: 'Kostenlose, quelloffene Chrome-Erweiterung mit CLI, mit der der Coding-Agent, den Sie bereits nutzen (Claude Code, Codex, Cursor, OpenCode u. a.), Ihr angemeldetes Chrome über eine lokale Verbindung ohne offenen Netzwerkport steuert; Freigaben pro Website und ein lokales Prüfprotokoll.',
    fr: 'Extension Chrome gratuite et open source avec CLI, qui permet à l’agent de code que vous utilisez déjà (Claude Code, Codex, Cursor, OpenCode et d’autres) de piloter votre Chrome connecté via une connexion locale sans port réseau ouvert ; autorisations par site et journal d’audit local.',
    ja: '普段お使いのコーディングエージェント（Claude Code、Codex、Cursor、OpenCodeなど）が、ネットワークポートを開かないローカル接続で、ログイン済みのChromeを操作できるようにする無料のオープンソースChrome拡張機能とCLI。サイト単位の承認とローカルの監査ログを備えています。',
    zh: '免费开源的 Chrome 扩展和命令行工具，让你已在使用的编程智能体（Claude Code、Codex、Cursor、OpenCode 等）通过不开放网络端口的本地连接控制已登录的 Chrome；按网站授权，并有本地审计日志。',
    es: 'Extensión de Chrome gratuita y de código abierto con CLI que permite que el agente de programación que ya usas (Claude Code, Codex, Cursor, OpenCode y otros) controle tu Chrome con la sesión iniciada mediante una conexión local sin puerto de red abierto; aprobaciones por sitio y un registro de auditoría local.',
    pt: 'Extensão gratuita e de código aberto para o Chrome, com CLI, que permite ao agente de programação que você já usa (Claude Code, Codex, Cursor, OpenCode e outros) controlar o seu Chrome com a sessão iniciada por uma conexão local sem porta de rede aberta; aprovações por site e um registro de auditoria local.',
    ar: 'إضافة Chrome مجانية ومفتوحة المصدر مع واجهة سطر أوامر، تتيح لوكيل البرمجة الذي تستخدمه بالفعل (Claude Code وCodex وCursor وOpenCode وغيرها) التحكم في متصفح Chrome الذي سجّلت الدخول إليه عبر اتصال محلي دون منفذ شبكة مفتوح؛ مع موافقات لكل موقع وسجل تدقيق محلي.',
    ko: '이미 쓰고 있는 코딩 에이전트(Claude Code, Codex, Cursor, OpenCode 등)가 열린 네트워크 포트 없이 로컬 연결로 로그인된 Chrome을 제어하게 해 주는 무료 오픈소스 Chrome 확장 프로그램과 CLI로, 사이트별 승인과 로컬 감사 로그를 제공합니다.',
  },
  compare: { webBrowsing: true, cliTool: true }, // verified against the README and buildverse.fun/tabpilot on 2026-12-23; missing key = not stated, never false
  reviewSlug: 'tabpilot-review',
  pqReview: {
    date: '2026-12-23',
    version: '0.9.0',
    versionSourceUrl: 'https://github.com/jnikhil652/tabpilot/releases/tag/v0.9.0',
  },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-22', // GitHub pushed_at 2026-12-22T09:39Z (API, 2026-12-23); latest release v0.9.0 published 2026-12-19
  lastUpstreamUpdateSource: 'https://github.com/jnikhil652/tabpilot (last push 2026-12-22; latest release v0.9.0 on 2026-12-19)',
}
