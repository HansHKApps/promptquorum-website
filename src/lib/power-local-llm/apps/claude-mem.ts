// Local AI App Directory — Claude-Mem by Alex Newman (layer: persistent memory for coding agents)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/thedotmack/claude-mem (README, releases, advisory GHSA-w94x-f842-fvjv),
// docs.claude-mem.ai (installation, configuration, openai-compatible provider, telemetry, auto-update) and cmem.ai
// (home, pricing, privacy, terms, about). claude-mem.ai 308-redirects to cmem.ai; same project (the site links the repo).
// HQ: privacy, terms and about name no country; cmem.ai/impressum is a 404; GitHub profile location empty -> no flag.
// Vendor prices are billed in USD only (cmem.ai/pricing). Last upstream update: v17.20.5, 2026-12-25 -> NOT stale.
// No comparison segment exists for the agent-memory / MCP sub-categories, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'claude-mem',
  name: 'Claude-Mem',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin', 'web'],
  locality: 'hybrid', // database on-device; the text to summarise goes to the configured provider (default: claude); Ollama/LM Studio possible
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // engine free; Cloud Sync $12/month or $99/year, hosted observer from $30/month, TeamBrain $49/seat/month
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 124100,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'cmem.ai',
  storeLinks: {
    web: 'https://cmem.ai',
    github: 'https://github.com/thedotmack/claude-mem',
  },
  installEffort: 'one-command',
  installEvidence: 'README Quick Start: `npx claude-mem install` (needs Node.js 20.19+ / 22.12+); only release asset is Claude-Mem-Messages.zip, no desktop installer; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Open-source memory for coding agents: notes from each session are stored on your machine; a Claude model writes them unless you pick another',
    de: 'Quelloffenes Gedächtnis für Coding-Agenten: Sitzungsnotizen liegen auf Ihrem Rechner; ohne Umstellung schreibt sie ein Claude-Modell',
    fr: 'Mémoire open source pour agents de code : les notes restent sur votre machine ; un modèle Claude les rédige sauf réglage contraire',
    ja: 'コーディングエージェント向けのオープンソース記憶ツール。メモは手元に保存され、変更しない限りClaudeが書きます',
    zh: '面向编程代理的开源记忆工具：会话笔记保存在本机，若不更改设置则由 Claude 模型撰写',
    es: 'Memoria de código abierto para agentes de programación: las notas quedan en tu equipo y las escribe Claude si no eliges otro modelo',
    pt: 'Memória de código aberto para agentes de programação: as notas ficam no seu computador e o Claude as escreve se você não mudar',
    ar: 'ذاكرة مفتوحة المصدر لوكلاء البرمجة: تُحفظ ملاحظات الجلسات على جهازك ويكتبها نموذج Claude ما لم تختر غيره',
    ko: '코딩 에이전트용 오픈소스 기억 도구. 세션 노트는 내 컴퓨터에 저장되며, 바꾸지 않으면 Claude 모델이 작성합니다',
  },
  reviewSlug: 'claude-mem-review',
  pqReview: {
    date: '2026-12-25',
    version: '17.20.5',
    versionSourceUrl: 'https://github.com/thedotmack/claude-mem/releases',
  },
  verdict: 'Best for daily users of coding agents who want project context to carry over between sessions and will review the settings; limited by a default that has a Claude model write the memory, analytics and self-updates switched on by default, terminal-only installation and a very fast release pace; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, captureHooks: true, managedCloud: true, webUi: true, cliTool: true, agentPlugin: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // GitHub release v17.20.5
  lastUpstreamUpdateSource: 'https://github.com/thedotmack/claude-mem/releases',
}
