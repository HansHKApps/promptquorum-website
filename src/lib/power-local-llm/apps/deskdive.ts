// Local AI App Directory — DeskDive (layer: desktop-control agent tool / MCP server)
// Added 2026-12-25 (intake round 23). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25 against: deskdive.dev (home, /local-first/, /what-leaves-your-computer/), the lymvista/DeskDive GitHub README,
// LICENSE-MIT and LICENSE-APACHE, GOVERNANCE.md, SECURITY.md (signing and audit status), docs/macos.md and release v0.5.1 (published 2026-12-25, assets and SHA256SUMS).
// HQ: the site has no about or privacy page (both return 404); the operator is a GitHub account -> no flag.
// Last upstream update: v0.5.1 release 2026-12-25 -> NOT stale (3-month rule).
// compare: left out on purpose; the code-development comparison guide does not name DeskDive.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'deskdive',
  name: 'DeskDive',
  categories: ['computer-browser-agents', 'mcp-servers-skills'],
  interfaces: ['cli'],
  locality: 'hybrid', // daemon, capture and input run locally; the model can be Ollama on loopback or a cloud provider you configure
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'Claude Code', 'Codex', 'OpenCode', 'Cursor'], // README: local Ollama routing and `deskdive connect` presets
  engine: 'external', // no own inference engine; models come from Ollama or cloud providers
  license: 'MIT OR Apache-2.0', // LICENSE-MIT and LICENSE-APACHE in the repository, README badge
  price: 'free', // no paid plan listed on the site or README, read 2026-12-25
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6350, // GitHub API 2026-12-25 (tile only; never typed into the article)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'audio'],
  mcpSupport: true, // README: `deskdive connect` exposes 6 stdio MCP tools to coding agents
  url: 'deskdive.dev',
  storeLinks: {
    web: 'https://deskdive.dev/',
    github: 'https://github.com/lymvista/DeskDive',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README and deskdive.dev give `curl -fsSL https://deskdive.dev/install.sh | sh` (Linux, macOS) and `irm https://deskdive.dev/install.ps1 | iex` (Windows); GitHub Releases v0.5.1 ships tar.gz/zip archives and SHA256SUMS, no installer package',
  tagline: {
    en: 'Rust tool that lets models and coding agents see the screen and use mouse and keyboard, with local Ollama support; macOS and Windows builds are unsigned',
    de: 'Rust-Werkzeug, mit dem Modelle und Coding-Agenten den Bildschirm sehen und Maus und Tastatur bedienen, mit lokaler Ollama-Unterstützung; macOS- und Windows-Builds sind unsigniert',
    fr: 'Outil en Rust qui permet à des modèles et à des agents de programmation de voir l\'écran et d\'utiliser la souris et le clavier, avec Ollama en local ; les versions macOS et Windows ne sont pas signées',
    ja: 'モデルやコーディングエージェントが画面を見てマウスとキーボードを操作できるRust製ツール。ローカルのOllamaに対応し、macOS版とWindows版は未署名',
    zh: '让模型和编程智能体查看屏幕并操作鼠标键盘的 Rust 工具，支持本地 Ollama；macOS 与 Windows 版本未签名',
    es: 'Herramienta en Rust que permite a modelos y agentes de programación ver la pantalla y usar el ratón y el teclado, con soporte de Ollama local; las compilaciones de macOS y Windows no están firmadas',
    pt: 'Ferramenta em Rust que permite a modelos e agentes de programação ver a tela e usar mouse e teclado, com suporte ao Ollama local; os builds de macOS e Windows não são assinados',
    ar: 'أداة Rust تتيح للنماذج ووكلاء البرمجة رؤية الشاشة واستخدام الفأرة ولوحة المفاتيح مع دعم Ollama محليًا؛ إصدارات macOS وWindows غير موقّعة',
    ko: '모델과 코딩 에이전트가 화면을 보고 마우스와 키보드를 조작하게 하는 Rust 도구로, 로컬 Ollama를 지원하며 macOS와 Windows 빌드는 서명이 없음',
  },
  compare: { localLlm: true, ollama: true, memory: true, cliTool: true },
  reviewSlug: 'deskdive-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.5.2',
    versionSourceUrl: 'https://github.com/lymvista/DeskDive/releases/tag/v0.5.2',
  },
  verdict: 'Best for developers who already use a coding agent or Ollama and want it to operate a desktop and who accept unsigned macOS and Windows builds; limited by no paid independent audit, capture-only Wayland, a repository created in December 2026 and safety, privacy and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-29', // last push 2026-12-29 (GitHub API); latest release v0.5.2 published 2026-12-26; read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/lymvista/DeskDive/commits/main',
}
