// Local AI App Directory — Lithe (layer: native IDE with agent tool window)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from: lithe.top, github.com/1lck/Lithe-IDEA (README, LICENSE Apache-2.0, release desktop-v0.8.39 notes and assets),
// Lithe-IDEA/Lithe-store (plugin list) and Lithe-IDEA/lithe-ai-plugins (Codex and Pi plugin READMEs: Ollama / LM Studio built-in Codex providers,
// custom Pi providers). Privacy policy and imprint: none found (lithe.top/privacy, /terms, /imprint 404) -> no HQ flag. No hands-on testing.
// Last upstream update: 2026-12-25 (commit on main); latest release desktop-v0.8.39 on 2026-12-23 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lithe',
  name: 'Lithe',
  categories: ['ai-code-editors', 'code-assistants-ide-plugins'],
  interfaces: ['desktop'],
  locality: 'hybrid', // IDE runs on the machine; AI goes wherever the user-installed CLI is configured to send it
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Pi', 'Antigravity', 'Ollama', 'LM Studio'], // Ollama / LM Studio via the Codex CLI providers
  engine: 'external',
  license: 'Apache-2.0', // repository LICENSE
  price: 'free', // lithe.top: free; model costs are with the provider
  hardware: null, // no RAM/GPU requirement published
  stars: 3008, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'lithe.top',
  storeLinks: {
    web: 'https://lithe.top',
    github: 'https://github.com/1lck/Lithe-IDEA',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Release desktop-v0.8.39 assets (read 2026-12-25): lithe-0.8.39-darwin-arm64.dmg and -amd64.dmg, lithe-0.8.39-windows-amd64-setup.exe; Linux is a curl install script or a .tar.gz with install.sh. Release notes: macOS ad hoc signed, Windows installer without publisher signature (files not downloaded)',
  tagline: {
    en: 'Free Apache-2.0 native IDE that runs Claude Code, Codex and Pi in a tool window; local models go through those CLIs',
    de: 'Kostenlose native IDE (Apache-2.0), die Claude Code, Codex und Pi in einem Werkzeugfenster ausführt; lokale Modelle laufen über diese CLIs',
    fr: 'IDE natif gratuit (Apache-2.0) qui exécute Claude Code, Codex et Pi dans une fenêtre d’outils ; les modèles locaux passent par ces CLI',
    es: 'IDE nativo gratuito (Apache-2.0) que ejecuta Claude Code, Codex y Pi en una ventana de herramientas; los modelos locales van a través de esas CLI',
    pt: 'IDE nativo gratuito (Apache-2.0) que executa Claude Code, Codex e Pi em uma janela de ferramentas; modelos locais passam por essas CLIs',
    ja: 'Claude Code、Codex、PiをツールウィンドウでつかえるApache-2.0の無料ネイティブIDE。ローカルモデルはこれらのCLI経由',
    zh: '免费的 Apache-2.0 原生 IDE，在工具窗口中运行 Claude Code、Codex 和 Pi；本地模型通过这些 CLI 接入',
    ar: 'بيئة تطوير أصلية مجانية برخصة Apache-2.0 تشغّل Claude Code وCodex وPi في نافذة أدوات، وتمر النماذج المحلية عبر هذه الأدوات',
    ko: 'Claude Code, Codex, Pi를 도구 창에서 실행하는 무료 Apache-2.0 네이티브 IDE. 로컬 모델은 해당 CLI를 거칩니다',
  },
  reviewSlug: 'lithe-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.8.39',
    versionSourceUrl: 'https://github.com/1lck/Lithe-IDEA/releases/tag/desktop-v0.8.39',
  },
  // Comparison attributes read 2026-12-25; a missing key = not stated, never false. localLlm / ollama are not set:
  // local models work only through the separately installed Codex or Pi CLI (qualified claim, covered in the review).
  compare: { mcp: true, agentMode: true },
  verdict: 'Best for developers who want a light native IDE to review the work of a coding CLI they already use; limited by installers without a publisher signature, local models that depend on the Codex or Pi CLI, no privacy page and a project created in August 2026.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // latest commit on main, GitHub API
  lastUpstreamUpdateSource: 'https://github.com/1lck/Lithe-IDEA/commits/main',
}
