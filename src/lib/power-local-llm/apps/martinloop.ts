// Local AI App Directory — MartinLoop (layer: governance CLI/MCP around coding agents; not a coding agent itself)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 (nothing installed or run): martinloop.com (home, install, pricing, faq, about, privacy, terms),
// github.com/Keesan12/martin-loop (README, docs/reference/model-support.md, LICENSE, releases) and the published npm package
// martin-loop 1.0.0. Core is Apache-2.0; the hosted dashboard is proprietary (Developer Pro $49/month).
// Local-model caveat: martinloop.com says the OpenAI-compatible path (hosted and local endpoints) is not claimed as a finished coding worker yet.
// Privacy note: README says anonymous telemetry is on by default after a one-time disclosure; the privacy policy wording differs.
// HQ: Terms section 15 names the law of Ontario, Canada (no address or impressum page found).
// Last upstream update: GitHub release v1.0.0 and npm 1.0.0, 2026-11-27 -> not stale.
// No compare segment fits (governance layer, not a coding agent), so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'martinloop',
  name: 'MartinLoop',
  categories: ['dev-tools-testing-docs', 'guardrails'],
  interfaces: ['cli'],
  locality: 'hybrid', // run records stay local by default; native routes use Claude Code / Codex / Gemini CLI; local OpenAI-compatible endpoints possible; optional hosted dashboard
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Gemini CLI', 'Ollama', 'LM Studio', 'llama.cpp', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0', // LICENSE file; applies to the Core, not the hosted dashboard
  price: 'freemium', // CLI free; Developer Pro $49/month (martinloop.com/pricing, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 260, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'martinloop.com',
  storeLinks: {
    web: 'https://martinloop.com',
    github: 'https://github.com/Keesan12/martin-loop',
  },
  installEffort: 'one-command',
  installEvidence: 'martinloop.com/install: "npx -y martin-loop@latest start"; README: "npm install -g martin-loop"; npm package 1.0.0 declares Node >=20; checked 2026-12-25 (not run)',
  hqCountry: 'CA',
  hqCountrySource: 'https://martinloop.com/terms',
  tagline: {
    en: 'Open-source CLI that puts budget caps, scope limits, verifier checks and run receipts around coding agents such as Claude Code and Codex',
    de: 'Quelloffene CLI, die Coding-Agenten wie Claude Code und Codex mit Budgetgrenzen, Bereichslimits, Prüfschritten und Laufprotokollen umgibt',
    fr: 'CLI open source qui encadre des agents de code comme Claude Code et Codex : plafonds de budget, limites de périmètre, vérifications et reçus d’exécution',
    ja: 'Claude CodeやCodexなどのコーディングエージェントに予算上限、編集範囲の制限、検証、実行記録を加えるオープンソースCLI',
    zh: '开源 CLI：为 Claude Code、Codex 等编程智能体加上预算上限、范围限制、验证检查和运行记录',
    es: 'CLI de código abierto que rodea a agentes de programación como Claude Code y Codex con topes de gasto, límites de alcance, verificaciones y recibos de ejecución',
    pt: 'CLI de código aberto que cerca agentes de programação como Claude Code e Codex com teto de gastos, limites de escopo, verificações e recibos de execução',
    ar: 'أداة سطر أوامر مفتوحة المصدر تحيط وكلاء البرمجة مثل Claude Code وCodex بسقف للميزانية وحدود للنطاق وفحوص تحقق وسجلات تشغيل',
    ko: 'Claude Code, Codex 같은 코딩 에이전트에 예산 상한, 범위 제한, 검증 검사, 실행 기록을 더하는 오픈소스 CLI',
  },
  reviewSlug: 'martinloop-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.0.0',
    versionSourceUrl: 'https://github.com/Keesan12/martin-loop/releases/tag/v1.0.0',
  },
  verdict: 'Best for developers who already use Claude Code, Codex or Gemini CLI and want spend caps, verification and run records around each job; limited for local-model users because the maker does not yet claim that path as a finished coding worker.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, cliTool: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-27', // GitHub release v1.0.0 / npm 1.0.0
  lastUpstreamUpdateSource: 'https://github.com/Keesan12/martin-loop/releases',
}
