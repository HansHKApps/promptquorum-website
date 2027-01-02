// Local AI App Directory — Forge Orchestrator by NXTG.AI (layer: multi-agent coordination for coding agents)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: forge.nxtg.ai, nxtg-ai/forge-orchestrator README, src/core/state.rs, release v1.8.8 (2026-12-24),
// advisories GHSA-p6pq-2688-r6g4 / GHSA-pgjh-24vm-gv4p, https://nxtg.ai/legal/privacy-policy, Homebrew tap. HQ: privacy policy
// ("based in the United States") and terms (Illinois law). No documented local-model option found.
// Last upstream update: 2026-12-24 (release v1.8.8) -> NOT stale. No compare segment covers multi-agent orchestration.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'forge-orchestrator',
  name: 'Forge Orchestrator',
  categories: ['multi-agent-orchestration'],
  interfaces: ['cli'],
  locality: 'hybrid', // the binary runs locally; the coding agents it drives and the optional openai brain use hosted models
  platforms: ['mac', 'win', 'linux'], // release assets for all three; product page: native Windows not supported yet, use WSL
  worksWith: null,
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: null,
  stars: 169, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'forge.nxtg.ai',
  storeLinks: {
    web: 'https://forge.nxtg.ai',
    github: 'https://github.com/nxtg-ai/forge-orchestrator',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README: `curl -fsSL https://forge.nxtg.ai/install.sh | sh` (also Homebrew tap, cargo); release v1.8.8 ships tar.gz/zip binaries, no graphical installer; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Free, open-source Rust CLI that gives Claude Code, Codex and Antigravity a shared task board, file-lock records and project knowledge (alpha)',
    de: 'Kostenloses Open-Source-CLI in Rust: gemeinsames Task-Board, Dateisperren und Projektwissen für Claude Code, Codex und Antigravity (Alpha)',
    fr: 'CLI Rust gratuit et open source : tableau de tâches, verrous de fichiers et connaissances partagés pour Claude Code, Codex et Antigravity (alpha)',
    es: 'CLI en Rust gratis y de código abierto: tablero de tareas, bloqueos y conocimiento compartido para Claude Code, Codex y Antigravity (alfa)',
    pt: 'CLI em Rust grátis e de código aberto: quadro de tarefas, bloqueios e conhecimento compartilhado para Claude Code, Codex e Antigravity (alfa)',
    ja: 'Claude Code、Codex、Antigravityにタスクボード、ロック記録、知識を共有させる無料のRust製CLI（アルファ版）',
    zh: '免费开源的 Rust 命令行工具，为 Claude Code、Codex 和 Antigravity 提供共享任务看板、文件锁记录和项目知识（alpha）',
    ar: 'أداة سطر أوامر مجانية مفتوحة المصدر بلغة Rust توفر لـ Claude Code وCodex وAntigravity لوحة مهام وأقفالًا ومعرفة مشتركة (ألفا)',
    ko: 'Claude Code, Codex, Antigravity에 공유 작업 보드, 파일 잠금 기록, 프로젝트 지식을 제공하는 무료 오픈소스 Rust CLI(알파)',
  },
  reviewSlug: 'forge-orchestrator-review',
  pqReview: { date: '2027-01-01', version: '1.11.0', versionSourceUrl: 'https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0' },
  verdict: 'Best for developers already running two or more coding agents on one repository who want a shared task log in the terminal; it is alpha, its file locks govern task starts rather than edits, versions before 1.8.9 have security advisories, and PromptQuorum has not tested it.',
  hqCountry: 'US',
  hqCountrySource: 'https://nxtg.ai/legal/privacy-policy',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, cliTool: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/nxtg-ai/forge-orchestrator/releases/tag/v1.11.0',
}
