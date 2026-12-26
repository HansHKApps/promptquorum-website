// Local AI App Directory — Wenlan
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge. Not tested hands-on.
// Facts read 2026-12-25 from wenlan.app (home, /about, /download, /docs/data-and-privacy; robots.txt allows), the wenlan-app/wenlan README, docs/PRIVACY.md, docs/setup-and-data.md, docs/steep.md, docs/code-signing.md and the releases API.
// Latest release v0.24.3 published 2026-12-25 -> not stale. License: Apache-2.0 (runtime, CLI, MCP, plugins) and AGPL-3.0-only (desktop app).
// HQ: no address or country in a privacy page, so no flag. No compare block: agent-memory has no compare segment.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'wenlan',
  name: 'Wenlan',
  categories: ['agent-memory'],
  interfaces: ['desktop', 'cli', 'plugin'],
  mcpSupport: true,
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Gemini CLI', 'Ollama', 'LM Studio'],
  engine: 'both',
  license: 'Apache-2.0 / AGPL-3.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
  },
  stars: 469,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'wenlan.app',
  storeLinks: {
    web: 'https://wenlan.app/',
    github: 'https://github.com/wenlan-app/wenlan',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'v0.24.3 release assets seen 2026-12-25 via GitHub API: Wenlan_0.24.3_aarch64.dmg, x64-setup.exe, amd64.AppImage and .deb; README also gives npx -y wenlan setup; Windows installer unsigned per docs',
  tagline: {
    en: 'Shared memory and Markdown knowledge base for you and your coding agents, with cited pages kept on your computer',
    de: 'Gemeinsames Gedächtnis und Markdown-Wissensbasis für Sie und Ihre Coding-Agenten, mit belegten Seiten auf Ihrem Rechner',
    fr: 'Mémoire partagée et base de connaissances Markdown pour vous et vos agents de code, avec des pages sourcées sur votre ordinateur',
    es: 'Memoria compartida y base de conocimiento en Markdown para ti y tus agentes de código, con páginas citadas en tu equipo',
    pt: 'Memória compartilhada e base de conhecimento em Markdown para você e seus agentes de código, com páginas com fontes no seu computador',
    ja: '自分とコーディングエージェントで共有するメモリとMarkdownの知識ベース。出典付きのページは自分のPCに保存',
    zh: '供你和编程智能体共享的记忆与 Markdown 知识库，带引用的页面保存在本机',
    ar: 'ذاكرة مشتركة وقاعدة معرفة Markdown لك ولوكلاء البرمجة، بصفحات موثّقة المصادر على جهازك',
    ko: '사용자와 코딩 에이전트가 함께 쓰는 메모리 및 Markdown 지식 베이스. 출처가 달린 페이지를 내 컴퓨터에 보관',
  },
  reviewSlug: 'wenlan-review',
  pqReview: {
    date: '2026-12-25',
    version: 'v0.24.3',
    versionSourceUrl: 'https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3',
  },
  verdict: 'Best for people who switch between several coding agents and want one cited memory kept locally; young and fast-moving, the Windows installer is unsigned, and turning on automatic Steep widens what the app reads and where text can go.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, vectorSearch: true, teamSharing: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/wenlan-app/wenlan/releases/tag/v0.24.3',
}
