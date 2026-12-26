// Local AI App Directory — Wake (layer: free, open-source (MIT) desktop app that indexes, searches and resumes the local session
// histories of ~30 coding agents (Claude Code, Codex, Cursor, OpenCode, Gemini CLI, ...), with a read-only MCP server (wake-mcp) and a CLI (wake-cli);
// ships NO AI model of its own)
// Added 2026-12-23 from the owner's request (wave 5, developer tools). No maker outreach; no founder-review badge; NOT hands-on tested. Review: wake-review.
// Facts read 2026-12-23 from wake.cool (home, docs/mcp, zh locale checked), the GitHub README and API (iAmCorey/Wake: MIT, created 2026-08-18,
// v0.11.3 published 2026-12-23, last push 2026-12-23) and the v0.11.3 release assets.
// locality 'local': nothing in Wake calls a model; the developer states it is read-only, makes no background network requests (only a manual update check
//   and SSH/rsync to remote hosts the user adds) and has no account or telemetry (README "Privacy stance", docs/mcp "Privacy and scope"). The agents that consume
//   wake-mcp send what they read to their own providers; that is stated in the review.
// engine 'external' + hardware null: no model runs inside Wake.
// HQ: not clear — no privacy policy, terms or about page; individual developer "Corey Chiu" / GitHub iAmCorey -> no flag.
// Last upstream update: 2026-12-23 (release v0.11.3) -> NOT stale (3-month rule).
// installEffort 'installer': release v0.11.3 ships Wake-0.11.3-macos.zip (unzip + drag to Applications; ad-hoc signed), wake_0.11.3_amd64.deb / arm64.deb,
//   linux tar.gz and windows zip (experimental) (checked 2026-12-23).
// Categories: agent-memory + multi-agent-orchestration (neither is in a compare segment, so no compare block). mcpSupport true: ships wake-mcp (5 read-only tools).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'wake',
  name: 'Wake',
  categories: ['agent-memory', 'multi-agent-orchestration'],
  interfaces: ['desktop', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'], // README: macOS first; Linux and Windows experimental
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Gemini CLI', 'Kiro', 'GitHub Copilot'], // README supported-agents table
  engine: 'external', // no model inside; reads the session files other agents write
  license: 'MIT', // GitHub license field + README
  price: 'free', // no paid tier on wake.cool or in the README (checked 2026-12-23)
  hardware: null, // no model runs through Wake
  stars: 1648, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'wake.cool',
  storeLinks: { web: 'https://wake.cool', github: 'https://github.com/iAmCorey/Wake' },
  mcpSupport: true, // ships wake-mcp, a read-only MCP server with five tools (README, wake.cool/docs/mcp)
  installEffort: 'installer',
  installEvidence: 'github.com/iAmCorey/Wake/releases/tag/v0.11.3, checked 2026-12-23: assets include Wake-0.11.3-macos.zip (macOS universal), wake_0.11.3_amd64.deb and wake_0.11.3_arm64.deb, wake-0.11.3-linux-amd64.tar.gz and -arm64.tar.gz (Linux, experimental) and wake-0.11.3-windows-x86_64.zip (Windows, experimental); wake-cli ships as separate binaries.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, desktopApp: true, cliTool: true },
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/iAmCorey/Wake/releases/tag/v0.11.3',
  pqReview: { date: '2026-12-23', version: '0.11.3', versionSourceUrl: 'https://github.com/iAmCorey/Wake/releases/tag/v0.11.3' },
  tagline: {
    en: 'Free, open-source (MIT) desktop app that indexes, searches and resumes the session histories of about thirty coding agents on your machine, with a read-only MCP server and CLI; no AI model of its own',
    de: 'Kostenlose Open-Source-Desktop-App (MIT), die die Sitzungsverläufe von rund dreißig Coding-Agenten auf Ihrem Rechner indiziert, durchsucht und fortsetzt, mit schreibgeschütztem MCP-Server und CLI; kein eigenes KI-Modell',
    fr: 'Application de bureau gratuite et open source (MIT) qui indexe, recherche et reprend les historiques de sessions d’une trentaine d’agents de code sur votre machine, avec serveur MCP en lecture seule et CLI ; aucun modèle d’IA propre',
    ja: '無料のオープンソース（MIT）デスクトップアプリ。パソコン上の約30種のコーディングエージェントのセッション履歴を索引化・検索・再開でき、読み取り専用のMCPサーバーとCLIも備える。独自のAIモデルは持たない',
    zh: '免费开源（MIT）的桌面应用，为你电脑上约三十种编程智能体的会话历史建立索引、搜索并恢复，带只读 MCP 服务器和命令行；自身不带 AI 模型',
    es: 'App de escritorio gratuita y de código abierto (MIT) que indexa, busca y reanuda los historiales de sesiones de unos treinta agentes de programación en tu equipo, con servidor MCP de solo lectura y CLI; sin modelo de IA propio',
    pt: 'App de desktop gratuito e de código aberto (MIT) que indexa, busca e retoma os históricos de sessões de cerca de trinta agentes de programação no seu computador, com servidor MCP somente leitura e CLI; sem modelo de IA próprio',
    ar: 'تطبيق مكتبي مجاني ومفتوح المصدر (MIT) يفهرس سجلات جلسات نحو ثلاثين وكيل برمجة على جهازك ويبحث فيها ويستأنفها، مع خادم MCP للقراءة فقط وسطر أوامر؛ دون نموذج ذكاء اصطناعي خاص به',
    ko: '무료 오픈소스(MIT) 데스크톱 앱. 컴퓨터에 있는 약 서른 가지 코딩 에이전트의 세션 기록을 색인·검색·재개하며 읽기 전용 MCP 서버와 CLI를 제공함. 자체 AI 모델은 없음',
  },
  reviewSlug: 'wake-review',
  lastVerifiedDate: '2026-12-23',
}
