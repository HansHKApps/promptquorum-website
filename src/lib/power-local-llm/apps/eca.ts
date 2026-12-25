// Local AI App Directory — ECA, Editor Code Assistant. Added 2026-12-25 (batch intake). Independent entry, no maker outreach, not tested.
// Sources: eca.dev (install, models, features), GitHub editor-code-assistant/eca and eca-desktop, read 2026-12-25. Community project, no company or country stated -> no flag.
// autocomplete not set in compare: inline completion is labeled alpha.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'eca',
  name: 'ECA',
  categories: ['code-assistants-ide-plugins', 'terminal-coding-agents'],
  interfaces: ['plugin', 'desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'Emacs', 'VS Code', 'Neovim', 'IntelliJ'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 1086,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'eca.dev',
  storeLinks: {
    web: 'https://eca.dev',
    github: 'https://github.com/editor-code-assistant/eca',
  },
  installEffort: 'installer',
  installEvidence: 'ECA Desktop v0.21.1 (2026-12-21) ships macOS DMG, Windows portable EXE, Linux AppImage/DEB/flatpak (macOS not notarized, Windows unsigned per its README); editor plugins download the server automatically; server release 0.184.2; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free editor-agnostic AI coding server for Emacs, VS Code, Neovim and IntelliJ with Ollama, LM Studio and llama.cpp support',
    de: 'Kostenloser editorunabhängiger KI-Coding-Server für Emacs, VS Code, Neovim und IntelliJ mit Ollama, LM Studio und llama.cpp',
    fr: 'Serveur de code IA gratuit, indépendant de l’éditeur, pour Emacs, VS Code, Neovim et IntelliJ avec Ollama, LM Studio et llama.cpp',
    ja: 'Emacs、VS Code、Neovim、IntelliJ向けの無料でエディタ非依存のAIコーディングサーバー。Ollama、LM Studio、llama.cppに対応',
    zh: '免费且不限编辑器的 AI 编程服务器，支持 Emacs、VS Code、Neovim、IntelliJ 以及 Ollama、LM Studio、llama.cpp',
    es: 'Servidor de código con IA gratuito e independiente del editor para Emacs, VS Code, Neovim e IntelliJ, con Ollama, LM Studio y llama.cpp',
    pt: 'Servidor de código com IA gratuito e independente de editor para Emacs, VS Code, Neovim e IntelliJ, com Ollama, LM Studio e llama.cpp',
    ar: 'خادم برمجة مجاني بالذكاء الاصطناعي لا يرتبط بمحرّر، لـ Emacs وVS Code وNeovim وIntelliJ مع دعم Ollama وLM Studio وllama.cpp',
    ko: 'Emacs, VS Code, Neovim, IntelliJ에서 쓰는 무료 편집기 독립형 AI 코딩 서버. Ollama, LM Studio, llama.cpp 지원',
  },
  mcpSupport: true,
  reviewSlug: 'eca-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.184.2',
    versionSourceUrl: 'https://github.com/editor-code-assistant/eca/releases/tag/0.184.2',
  },
  compare: {
    localLlm: true,
    ollama: true,
    vscode: true,
    jetbrains: true,
    agentMode: true,
    mcp: true,
  },
  verdict: 'Best for developers who switch editors and want one local or cloud model setup; plan a models.dev mirror for offline use and keep approval prompts on.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/editor-code-assistant/eca/commits/master',
}
