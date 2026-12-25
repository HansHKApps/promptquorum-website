// Local AI App Directory — PMetal (layer: fine-tuning, inference and serving toolkit for Apple Silicon, Rust)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against pmetal.io, github.com/Epistates/pmetal (README, docs/installation.md, release v0.9.1 of 2026-12-25),
// epistates.com/privacy ("Epistates, Inc., a Delaware corporation"; pmetal.io lists Epistates as publisher) -> HQ US.
// Compare block follows the inference-engines segment keys only (openaiApi, appleSilicon, distributed).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pmetal',
  name: 'PMetal',
  categories: ['inference-engines', 'fine-tuning-lora'],
  interfaces: ['cli', 'desktop', 'library'],
  exposesApi: true, // OpenAI, Anthropic and Ollama-style server with /admin — README
  locality: 'local',
  platforms: ['mac'], // Apple Silicon, macOS 14+ (README hardware support)
  worksWith: ['MLX', 'Hugging Face', 'OpenAI API', 'Ollama API', 'Claude Code', 'Claude Desktop'],
  engine: 'builtin',
  license: 'MIT / Apache-2.0', // README: licensed under either, at your option
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 350, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'chat', 'audio'],
  url: 'pmetal.io',
  storeLinks: {
    github: 'https://github.com/Epistates/pmetal',
    web: 'https://pmetal.io',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: release v0.9.1 carries a DMG desktop app, a code-signed command-line tar.gz and Python wheels; README also gives brew install epistates/tap/pmetal (builds from source) and cargo install; Apple Silicon and macOS 14+ only',
  tagline: {
    en: 'Rust toolkit for fine-tuning and serving models on Apple Silicon, with CLI, desktop app, OpenAI-style server and MCP server; pre-1.0',
    de: 'Rust-Werkzeugkasten zum Feinabstimmen und Bereitstellen von Modellen auf Apple Silicon, mit CLI, Desktop-App, OpenAI-Server und MCP-Server; vor 1.0',
    fr: 'Boîte à outils Rust pour affiner et servir des modèles sur Apple Silicon, avec CLI, application de bureau, serveur OpenAI et serveur MCP ; avant la 1.0',
    ja: 'Apple Silicon上でモデルのファインチューニングと提供を行うRustツールキット。CLI、デスクトップアプリ、OpenAI形式サーバー、MCPサーバーを備え、1.0前',
    zh: '在 Apple Silicon 上微调和提供模型的 Rust 工具包，带命令行、桌面应用、OpenAI 风格服务器和 MCP 服务器；1.0 之前',
    es: 'Herramientas en Rust para ajustar y servir modelos en Apple Silicon, con CLI, app de escritorio, servidor tipo OpenAI y servidor MCP; anterior a la 1.0',
    pt: 'Ferramentas em Rust para ajustar e servir modelos em Apple Silicon, com CLI, app de desktop, servidor estilo OpenAI e servidor MCP; pré-1.0',
    ar: 'مجموعة أدوات بلغة Rust لضبط النماذج وتقديمها على Apple Silicon، مع سطر أوامر وتطبيق سطح مكتب وخادم بنمط OpenAI وخادم MCP؛ قبل 1.0',
    ko: 'Apple Silicon에서 모델을 파인튜닝하고 서비스하는 Rust 툴킷. CLI, 데스크톱 앱, OpenAI 스타일 서버, MCP 서버 제공, 1.0 이전',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://epistates.com/privacy/', // privacy policy: "Epistates, Inc., a Delaware corporation"; pmetal.io lists Epistates as publisher
  mcpSupport: true, // README: pmetal mcp, 62 tools over stdio
  reviewSlug: 'pmetal-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.9.1',
    versionSourceUrl: 'https://github.com/Epistates/pmetal/releases/tag/v0.9.1',
  },
  compare: { openaiApi: true, appleSilicon: true, distributed: true },
  verdict: 'Best for Mac owners comfortable with a terminal who want fine-tuning, a local OpenAI-style server and an MCP server in one Rust toolkit; limited by Apple Silicon only, core tests on two Mac configurations, experimental Neural Engine training and a version below 1.0.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // GitHub release v0.9.1, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/Epistates/pmetal/releases/tag/v0.9.1',
}
