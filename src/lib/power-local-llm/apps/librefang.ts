// Local AI App Directory — LibreFang (layer: open-source agent operating system, Rust)
// Added 2026-12-25 (owner batch b20). No maker outreach; no founder badge.
// Facts read 2026-12-25: GitHub README + SECURITY.md + registry fixtures (providers/ollama.toml) + web/public/privacy/index.html in the repo,
// GitHub Releases v2026.12.18 (published 2026-12-24; assets: .dmg, .exe, .msi, .AppImage, .deb, .rpm, CLI archives) and the GitHub API.
// librefang.ai itself was NOT fetched: its robots.txt disallows ClaudeBot / anthropic-ai / Claude-Web (read 2026-12-25).
// No HQ flag: the repo privacy page names no company address or country; no impressum/terms page readable.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'librefang',
  name: 'LibreFang',
  categories: ['autonomous-agents', 'multi-agent-orchestration'],
  interfaces: ['cli', 'desktop', 'web'],
  locality: 'hybrid', // runs on your own machine or server; models come from 28 listed providers, Ollama being the local one
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'Gemini', 'Groq', 'DeepSeek', 'OpenRouter', 'MCP'],
  engine: 'external', // README lists provider drivers (incl. Ollama); no inference engine among the 24 crates it names
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 402,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'librefang.ai',
  storeLinks: {
    web: 'https://librefang.ai',
    github: 'https://github.com/librefang/librefang',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v2026.12.18 lists LibreFang_26.12.32189_aarch64.dmg and _x64.dmg (macOS), _x64-setup.exe and _x64_en-US.msi (Windows), _amd64.AppImage and .deb (Linux); the README also documents curl install script, Homebrew, Cargo, Docker and Nix',
  tagline: {
    en: 'Open-source Rust agent operating system that runs scheduled agents from a dashboard, CLI or desktop app and talks to local models through Ollama or to 27 other providers',
    de: 'Quelloffenes Agenten-Betriebssystem in Rust, das geplante Agenten über Dashboard, CLI oder Desktop-App ausführt und lokale Modelle über Ollama oder 27 weitere Anbieter anbindet',
    fr: 'Système d’exploitation d’agents open source en Rust qui exécute des agents planifiés depuis un tableau de bord, la CLI ou l’app de bureau, avec des modèles locaux via Ollama ou 27 autres fournisseurs',
    ja: 'Rust製のオープンソース・エージェントOS。ダッシュボード、CLI、デスクトップアプリからスケジュール実行のエージェントを動かし、Ollama経由のローカルモデルやほか27のプロバイダーに接続',
    zh: '用 Rust 编写的开源智能体操作系统，可通过仪表盘、命令行或桌面应用运行定时智能体，经 Ollama 连接本地模型，也支持另外 27 家模型提供商',
    es: 'Sistema operativo de agentes de código abierto en Rust que ejecuta agentes programados desde un panel, la CLI o la app de escritorio, con modelos locales vía Ollama o 27 proveedores más',
    pt: 'Sistema operacional de agentes de código aberto em Rust que executa agentes agendados por painel, CLI ou app de desktop, com modelos locais via Ollama ou outros 27 provedores',
    ar: 'نظام تشغيل وكلاء مفتوح المصدر مكتوب بلغة Rust يشغّل وكلاء مجدولين من لوحة تحكم أو سطر أوامر أو تطبيق مكتبي، ويربط النماذج المحلية عبر Ollama أو 27 مزوّدًا آخر',
    ko: '대시보드, CLI, 데스크톱 앱에서 예약 에이전트를 실행하고 Ollama를 통한 로컬 모델이나 27개 다른 제공업체와 연결하는 Rust 기반 오픈소스 에이전트 운영체제',
  },
  reviewSlug: 'librefang-review',
  exposesApi: true,
  mcpSupport: true,
  pqReview: {
    date: '2026-12-25',
    version: '2026.12.18',
    versionSourceUrl: 'https://github.com/librefang/librefang/releases/tag/v2026.12.18',
  },
  verdict: 'Best for people who want to run scheduled agents on their own machine and connect them to a local Ollama server; limited by a young project (repository created 2026-03-12), a plaintext peer-to-peer wire protocol and maker claims about security layers that PromptQuorum did not test.',
  compare: { localLlm: true, ollama: true, mcp: true, desktopApp: true, webUi: true, cliTool: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/librefang/librefang/releases/tag/v2026.12.18',
}
