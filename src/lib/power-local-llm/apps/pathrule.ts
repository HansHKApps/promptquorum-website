// Local AI App Directory — Pathrule (layer: path-scoped memories, rules and skills for coding agents)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: pathrule.io (home, security, pricing, privacy-policy v1.6 effective 2026-10-19, terms-of-service,
// changelog), github.com/pathrule/pathrule (README, NOTICE, packages/cli README), npm @pathrule/cli and the GitHub API.
// HQ: privacy policy and terms give a registered address in Bursa, Türkiye -> TR. No imprint page.
// Prices are vendor-billed US-dollar subscriptions (canonical fallback note used in de/fr/es/ja/pt/ko).
// Last upstream update: v1.0.8, 2026-11-10 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pathrule',
  name: 'Pathrule',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin', 'web'],
  locality: 'hybrid', // setup --local keeps the store on the machine; default setup uses Pathrule Cloud; the coding agent keeps its own model provider
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'GitHub Copilot', 'Windsurf'],
  engine: 'external',
  license: 'Apache-2.0', // local foundation; Pathrule Cloud is proprietary
  price: 'freemium', // Solo $0; Pro $19/month yearly ($24 monthly); Team $15/seat yearly ($19 monthly); Enterprise on request
  hardware: null,
  stars: 5,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'pathrule.io',
  storeLinks: {
    web: 'https://www.pathrule.io',
    github: 'https://github.com/pathrule/pathrule',
  },
  installEffort: 'one-command',
  installEvidence: 'README quickstart: `npm i -g @pathrule/cli` then `pathrule setup --local`; Node.js 22.14.0+; checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'TR',
  hqCountrySource: 'https://www.pathrule.io/privacy-policy',
  tagline: {
    en: 'Keeps memories, rules and skills per code folder and hands them to coding agents; local mode needs no account',
    de: 'Bewahrt Erinnerungen, Regeln und Skills je Codeordner auf und gibt sie an Coding-Agenten weiter; lokaler Modus ohne Konto',
    fr: 'Conserve mémoires, règles et skills par dossier de code pour les agents de code ; mode local sans compte',
    ja: 'コードのフォルダごとにメモリ・ルール・スキルを保存してエージェントに渡す。ローカルモードはアカウント不要',
    zh: '按代码文件夹保存记忆、规则和技能并提供给编程智能体；本地模式无需账号',
    es: 'Guarda memorias, reglas y skills por carpeta de código para agentes de programación; modo local sin cuenta',
    pt: 'Guarda memórias, regras e skills por pasta de código para agentes de programação; modo local sem conta',
    ar: 'يحفظ الذكريات والقواعد والمهارات لكل مجلد شيفرة ويسلّمها لوكلاء البرمجة، والوضع المحلي دون حساب',
    ko: '코드 폴더별 메모리, 규칙, 스킬을 저장해 코딩 에이전트에 전달하며 로컬 모드는 계정이 필요 없음',
  },
  reviewSlug: 'pathrule-review',
  pqReview: { date: '2026-12-25', version: '1.0.8', versionSourceUrl: 'https://www.npmjs.com/package/@pathrule/cli' },
  // No comparison segment exists for the agent-memory / MCP sub-categories, so no `compare` block.
  verdict: 'Best for developers who switch between coding agents and want project decisions kept per folder; limited by CLI-setup hooks for Claude Code and Codex only, no documented local-model setup and a cloud default that receives prompt text.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, teamSharing: true, managedCloud: true, webUi: true, cliTool: true, mcpServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-10', // v1.0.8 release on npm and GitHub
  lastUpstreamUpdateSource: 'https://www.npmjs.com/package/@pathrule/cli',
}
