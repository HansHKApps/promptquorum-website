// Local AI App Directory — Uteke (offline long-term memory for AI agents; optional hosted Uteke Cloud)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: uteke-review.
// Facts read 2026-12-25 from github.com/codecoradev/uteke and uteke.app (legal/privacy 2026-11-05, legal/terms 2026-12-11, security, pricing).
// Locality 'hybrid': self-hosted engine embeds locally; Uteke Cloud stores data in Singapore and uses Modal Labs for embeddings.
// HQ: no flag (privacy policy and terms name CodeCora Dev without a country; no impressum). Server region is not an HQ.
// Last upstream update: 2026-12-23 (commits on develop; latest release v0.24.2 of 2026-11-27) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'uteke',
  name: 'Uteke',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'library', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Claude Desktop', 'Codex', 'Cursor', 'Hermes'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // self-host free; Uteke Cloud free, $5 and $12 per month
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 347, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent', 'docs', 'serve'],
  url: 'uteke.app',
  storeLinks: { web: 'https://uteke.app', github: 'https://github.com/codecoradev/uteke' },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Checked 2026-12-25: README "Quick start": curl install script (macOS Apple Silicon, Linux), Homebrew, PowerShell script for Windows; release binaries.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, captureHooks: true, vectorSearch: true, managedCloud: true, webUi: true, cliTool: true, dockerDeploy: true, mcpServer: true },
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/codecoradev/uteke/commits/develop',
  pqReview: { date: '2026-12-25', version: '0.24.2', versionSourceUrl: 'https://github.com/codecoradev/uteke/releases/tag/v0.24.2' },
  mcpSupport: true,
  verdict: 'Best for developers who want a compact memory engine on their own machine; limited by a hosted option that sends text to an embedding provider and by 0.x maturity.',
  tagline: {
    en: 'Offline memory for AI agents in one Rust program, with an optional hosted cloud',
    de: 'Offline-Gedächtnis für KI-Agenten als ein Rust-Programm, optional mit gehosteter Cloud',
    fr: 'Mémoire hors ligne pour agents IA en un seul programme Rust, avec un cloud hébergé facultatif',
    es: 'Memoria sin conexión para agentes de IA en un solo programa Rust, con nube alojada opcional',
    pt: 'Memória offline para agentes de IA em um único programa Rust, com nuvem hospedada opcional',
    ja: 'Rust製の単体プログラムで動くAIエージェント向けオフライン記憶。ホスト型クラウドも選択可',
    zh: '单个 Rust 程序实现的 AI 智能体离线记忆，另有可选托管云服务',
    ar: 'ذاكرة دون اتصال لوكلاء الذكاء الاصطناعي في برنامج Rust واحد، مع سحابة مستضافة اختيارية',
    ko: 'Rust 단일 프로그램으로 동작하는 AI 에이전트용 오프라인 메모리, 선택형 호스팅 클라우드 제공',
  },
  reviewSlug: 'uteke-review',
  lastVerifiedDate: '2026-12-25',
}
