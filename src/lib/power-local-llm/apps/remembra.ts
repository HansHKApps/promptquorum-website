// Local AI App Directory — Remembra (Remembra Relay) by DolphyTech (layer: memory and session handoff for coding agents)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/remembra-ai/remembra (README, LICENSE, CHANGELOG, compose files, docs),
// pypi.org/project/remembra and remembra.dev (home, pricing, privacy, terms).
// HQ: privacy policy and terms give DolphyTech, Middletown CT, USA (Connecticut law) -> US.
// Vendor prices are billed in USD only (remembra.dev/pricing). Last upstream update: merges 2026-12-25 -> NOT stale.
// No comparison segment exists for the agent-memory / MCP sub-categories, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'remembra',
  name: 'Remembra Relay',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin', 'web', 'library'],
  locality: 'hybrid', // hosted cloud by default; self-hosted server with Ollama embeddings documented
  platforms: ['mac', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'Gemini CLI', 'Qwen Code', 'Kimi Code', 'Cursor', 'Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // Free $0; Solo $12/month, Pro $29/month, Team $15/seat/month; self-hosting free
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 17,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'remembra.dev',
  storeLinks: {
    web: 'https://remembra.dev',
    github: 'https://github.com/remembra-ai/remembra',
  },
  installEffort: 'one-command',
  installEvidence: 'README: self-host `curl -sSL .../quickstart.sh | bash` (Docker), or client `pipx install remembra[mcp]` plus `remembra-install`; no desktop installer; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Session handoffs and memory for coding agents; hosted by default, self-hostable with Ollama embeddings',
    de: 'Sitzungsübergaben und Gedächtnis für Coding-Agenten; standardmäßig gehostet, mit Ollama selbst betreibbar',
    fr: 'Passations de sessions et mémoire pour agents de code ; hébergé par défaut, auto-hébergeable avec Ollama',
    es: 'Relevos de sesión y memoria para agentes de programación; alojado por defecto, autoalojable con Ollama',
    pt: 'Passagem de sessão e memória para agentes de código; hospedado por padrão, auto-hospedável com Ollama',
    ja: 'コーディングエージェント向けの引き継ぎと記憶。初期設定はクラウド、Ollamaで自前運用も可能',
    zh: '面向编码代理的会话交接与记忆；默认使用云端，可用 Ollama 自行部署',
    ar: 'تسليم الجلسات والذاكرة لوكلاء البرمجة؛ مستضاف افتراضيًا ويمكن استضافته ذاتيًا مع Ollama',
    ko: '코딩 에이전트의 세션 인계와 메모리. 기본은 클라우드, Ollama로 자체 호스팅 가능',
  },
  reviewSlug: 'remembra-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.17.8',
    versionSourceUrl: 'https://pypi.org/project/remembra/',
  },
  verdict: 'Best for developers who switch between coding agents and will self-host or accept a US cloud; limited by hosted storage being the default, no EU data region, an auth-off quick start and no valid published benchmark; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, captureHooks: true, vectorSearch: true, teamSharing: true, managedCloud: true, webUi: true, cliTool: true, dockerDeploy: true, mcpServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // merges on main (release/night-20261225); latest PyPI package 0.17.8 (2026-11-11)
  lastUpstreamUpdateSource: 'https://github.com/remembra-ai/remembra/commits/main',
  hqCountry: 'US',
  hqCountrySource: 'https://remembra.dev/privacy',
}
