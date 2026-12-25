// Local AI App Directory — memU by NevaMind-AI (layer: agent memory)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against memu.pro, NevaMind-AI/memU (README, docs/site configuration + getting-started, events.py, config template),
// memu.so/privacy (NEVAMIND AI PTE. LTD., effective 2026-09-20) and PyPI memu-cli.
// No hqCountry: memu.so/privacy names a Singapore company, memu.pro/privacy-policy (2025) names MemU Technologies, Inc. operating from the US -> conflicting.
// Last upstream update: substantive commit 2026-12-21 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'memu',
  name: 'memU',
  categories: ['agent-memory', 'sdks-libraries'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid', // local SQLite/Postgres mode or MemU Cloud (recommended first in the getting-started guide)
  platforms: ['mac', 'win', 'linux'], // README support matrix
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'OpenClaw', 'Hermes Agent', 'Ollama'],
  engine: 'external', // embeddings come from a service you configure or from MemU Cloud
  license: 'Apache-2.0',
  price: 'free', // README: Cloud free and unlimited; code Apache-2.0
  hardware: null,
  stars: 14689, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'memu.pro',
  storeLinks: {
    web: 'https://memu.pro',
    github: 'https://github.com/NevaMind-AI/memU',
  },
  installEffort: 'one-command',
  installEvidence: 'getting-started guide: uv tool install memu-cli (then the host install command); GitHub release assets are a wheel and sdist only; checked 2026-12-25',
  pqReview: { date: '2026-12-25', version: '0.10.0', versionSourceUrl: 'https://pypi.org/project/memu-cli/' },
  // Comparison attributes: README + configuration reference, 2026-12-25; a missing key = not stated, never false.
  compare: { memory: true, ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/NevaMind-AI/memU/commits/main',
  tagline: {
    en: "Apache-2.0 memory layer that shares Markdown memory across coding agents, stored locally or in MemU Cloud",
    de: "Speicherschicht unter Apache 2.0, die Coding-Agenten ein gemeinsames Markdown-Gedächtnis gibt, lokal oder in der MemU Cloud",
    es: "Capa de memoria Apache 2.0 que comparte memoria en Markdown entre agentes de código, en local o en MemU Cloud",
    fr: "Couche de mémoire Apache 2.0 qui partage une mémoire Markdown entre agents de code, en local ou dans MemU Cloud",
    ja: "コーディングエージェント間でMarkdownの記憶を共有するApache 2.0のメモリ層。ローカルかMemU Cloudに保存",
    pt: "Camada de memória Apache 2.0 que compartilha memória em Markdown entre agentes de código, local ou no MemU Cloud",
    ar: "طبقة ذاكرة برخصة Apache 2.0 تتشارك ذاكرة Markdown بين وكلاء البرمجة، محلياً أو في MemU Cloud",
    zh: "在编程代理之间共享 Markdown 记忆的 Apache 2.0 记忆层，可存本地或 MemU Cloud",
    ko: "코딩 에이전트가 Markdown 메모리를 공유하는 Apache 2.0 메모리 계층, 로컬 또는 MemU Cloud에 저장",
  },
  reviewSlug: 'memu-review',
  verdict: "Best for developers who want several coding agents to share readable memory; use local mode with local embeddings for confidential work and switch off telemetry if you do not want usage events sent.",
}
