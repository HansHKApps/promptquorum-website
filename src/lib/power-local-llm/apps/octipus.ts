// Local AI App Directory — Octipus (layer: self-hosted AI agent workspace)
// Added 2026-12-25 (batch intake). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/PatriceA/octipus (README, docs/INSTALLATION.md, docs/SMALL-MODELS.md,
// docs/OLLAMA.md, docs/DOCKER.md, docs/DESKTOP.md, SECURITY.md, releases, commits) and octipus.cc (home + install guide).
// Latest release v0.8.0 (2026-12-02, final Node.js backend); newest substantive commit on main 2026-12-25. Alpha.
// The website install guide still describes the Node.js installer; the repository describes the Rust backend.
// HQ: no privacy policy or impressum exists; only the maintainer's GitHub profile names a location, so no flag is set.
// No compare segment exists for this category.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'octipus',
  name: 'Octipus',
  categories: ['multi-agent-orchestration', 'personal-assistants', 'autonomous-agents'],
  interfaces: ['web', 'desktop', 'cli'],
  locality: 'hybrid', // runs on the user's machine; models come from Ollama or from hosted providers / CLI agents the user connects
  platforms: ['linux', 'mac', 'win', 'selfhosted'], // Windows only through WSL2 or Docker (docs/INSTALLATION.md)
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // MIT; hosted model providers bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 0,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs', 'code'],
  url: 'octipus.cc',
  storeLinks: {
    web: 'https://octipus.cc',
    github: 'https://github.com/PatriceA/octipus',
  },
  mcpSupport: true,
  installEffort: 'terminal-setup',
  installEvidence: 'docs/INSTALLATION.md: the script clones main and compiles with cargo (Rust 1.96) or runs Docker Compose; macOS and ARM Linux also need an external PostgreSQL with pgvector; release v0.8.0 assets are an MCP server package and a Windows sandbox helper, no app installer; checked 2026-12-25',
  tagline: {
    en: 'Self-hosted AI agent workspace for projects, documents and tools, with a local Ollama route (alpha)',
    de: 'Selbst gehosteter KI-Agenten-Arbeitsplatz für Projekte, Dokumente und Werkzeuge, lokal mit Ollama nutzbar (Alpha)',
    fr: 'Espace de travail auto-hébergé pour agents d’IA : projets, documents et outils, avec une voie locale via Ollama (alpha)',
    ja: 'プロジェクト・文書・ツールを扱うセルフホスト型AIエージェント環境。OllamaでローカルAIも利用可能（アルファ版）',
    zh: '自托管的 AI 智能体工作区，管理项目、文档和工具，可通过 Ollama 使用本地模型（alpha 阶段）',
    es: 'Espacio autoalojado para agentes de IA con proyectos, documentos y herramientas, con vía local mediante Ollama (alfa)',
    pt: 'Espaço auto-hospedado para agentes de IA com projetos, documentos e ferramentas, com opção local via Ollama (alfa)',
    ar: 'مساحة عمل ذاتية الاستضافة لوكلاء الذكاء الاصطناعي للمشاريع والمستندات والأدوات، مع مسار محلي عبر Ollama (alpha)',
    ko: '프로젝트·문서·도구를 다루는 셀프 호스팅 AI 에이전트 작업 공간, Ollama로 로컬 AI 사용 가능(알파)',
  },
  compare: { localLlm: true, voice: true, memory: true, toolUse: true, ollama: true, mcp: true, desktopApp: true, webUi: true, cliTool: true },
  reviewSlug: 'octipus-review',
  pqReview: { date: '2026-12-25', version: '0.8.0', versionSourceUrl: 'https://github.com/PatriceA/octipus/releases/tag/v0.8.0' },
  verdict: 'Best for people comfortable with servers who want a self-hosted, MIT-licensed agent workspace that can run on Ollama; limited by alpha status, installation from the moving main branch, no native Windows backend and a website install guide that lags behind the repository. PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest commit on main; latest release v0.8.0 is 2026-12-02
  lastUpstreamUpdateSource: 'https://github.com/PatriceA/octipus/commits/main',
}
