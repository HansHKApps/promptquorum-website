// Local AI App Directory — Semantica (layer: context graph / knowledge graph library with decision provenance for AI agents)
// Added 2026-12-25 from the owner's app list; independent PromptQuorum entry, no maker outreach, no founder badge.
// Facts verified 2026-12-25 against github.com/semantica-agi/semantica (README, v0.8.0 notes; MIT), pypi.org/project/semantica
// and getsemantica.ai (home, pricing, privacy, terms, about).
// Freshness: v0.8.0 released 2026-12-08; default-branch code fixes 2026-12-23 -> NOT stale.
// HQ: unset — privacy policy, terms and about page name no country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'semantica',
  name: 'Semantica',
  categories: ['knowledge-graphs', 'agent-memory', 'mcp-servers-skills'],
  interfaces: ['library', 'cli', 'web'],
  locality: 'local', // Privacy Policy: graph computation runs locally; model providers are optional
  platforms: ['mac', 'win', 'linux'], // README: install matrix on Ubuntu, macOS, Windows
  worksWith: ['Ollama', 'Claude Code', 'Codex', 'Cursor', 'LangChain', 'CrewAI', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // library free; paid pilot, custom pricing (getsemantica.ai/pricing)
  hardware: null,
  stars: 15178,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build', 'docs'],
  url: 'getsemantica.ai',
  storeLinks: {
    web: 'https://getsemantica.ai',
    github: 'https://github.com/semantica-agi/semantica',
  },
  installEffort: 'one-command',
  installEvidence: 'README Quick Start: pip install semantica (Python 3.11.5-3.13); PyPI 0.8.0; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Python library that records agent decisions and sources in a queryable knowledge graph',
    de: 'Python-Bibliothek, die Agenten-Entscheidungen samt Quellen in einem abfragbaren Wissensgraphen festhält',
    fr: 'Bibliothèque Python qui consigne décisions d’agents et sources dans un graphe de connaissances interrogeable',
    ja: 'エージェントの判断と出典を検索できる知識グラフに記録するPythonライブラリ',
    zh: '把智能体决策及来源记录到可查询知识图谱的 Python 库',
    es: 'Biblioteca de Python que registra decisiones de agentes y sus fuentes en un grafo consultable',
    pt: 'Biblioteca Python que registra decisões de agentes e suas fontes em um grafo consultável',
    ar: 'مكتبة Python تسجل قرارات الوكلاء ومصادرها في رسم معرفة قابل للاستعلام',
    ko: '에이전트의 결정과 출처를 조회 가능한 지식 그래프에 기록하는 Python 라이브러리',
  },
  reviewSlug: 'semantica-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.8.0',
    versionSourceUrl: 'https://pypi.org/project/semantica/',
  },
  verdict: 'Best for developers who must reconstruct why an agent acted and can build around a library; it explains the system around the model, not the model’s own reasoning.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, webUi: true, cliTool: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // default-branch code fixes (release 0.8.0: 2026-12-08)
  lastUpstreamUpdateSource: 'https://github.com/semantica-agi/semantica',
}
