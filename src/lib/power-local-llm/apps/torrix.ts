// Local AI App Directory — Torrix (layer: AI agent observability and governance, self-hosted)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. Not hands-on tested.
// Facts read 2026-12-25 from torrix.ai (home, /pricing; /privacy and /terms redirect to the repo docs; no impressum) and github.com/TorrixAI/torrix
// (README, LICENSE FSL-1.1-ALv2, CHANGELOG, SECURITY.md, docs/*, release v1.5.0 published 2026-12-09 with Linux/macOS/Windows binaries, last commit 868a97b of 2026-12-16 (docs),
// last code commit 2026-11-15; repository created 2026-10-10).
// HQ: no page read states a company address, country or governing law -> flag left unset.
// Compare block: observability / guardrails have no segment in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'torrix',
  name: 'Torrix',
  categories: ['observability', 'guardrails'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'hybrid', // self-hosted server and database; calls go to whichever provider the user configures (cloud or local such as Ollama)
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'opencode', 'OpenTelemetry', 'OpenAI-compatible', 'Ollama', 'MCP'],
  engine: 'external',
  license: 'FSL-1.1-ALv2 (source-available); paid Pro and Enterprise editions',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // a logging server, runs no model itself
  stars: 3, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'torrix.ai',
  storeLinks: {
    web: 'https://torrix.ai',
    github: 'https://github.com/TorrixAI/torrix',
  },
  installEffort: 'one-command',
  installEvidence: 'README quick start checked 2026-12-25: docker run gettorrixai/torrix, or deploy/install.sh on Linux/macOS; release v1.5.0 assets torrix-linux-x64/arm64, torrix-darwin-x64/arm64, torrix-windows-x64.exe, torrix-web.tar.gz',
  tagline: {
    en: 'Self-hosted records of AI agent model and tool calls with costs and spend caps; approving or denying actions needs a paid edition',
    de: 'Selbst gehostete Protokolle von Modell- und Werkzeugaufrufen von KI-Agenten mit Kosten und Obergrenzen; Freigaben nur in Bezahlversionen',
    fr: 'Journal auto-hébergé des appels de modèles et d’outils des agents IA, avec coûts et plafonds ; la validation d’actions est payante',
    ja: 'AIエージェントのモデル・ツール呼び出しを費用と上限付きで記録する自己ホスト型ツール。操作の承認は有料版',
    zh: '自托管记录 AI 智能体的模型与工具调用、费用和支出上限；操作审批需付费版',
    es: 'Registro autoalojado de las llamadas de agentes de IA a modelos y herramientas, con costes y topes; aprobar acciones es de pago',
    pt: 'Registro auto-hospedado das chamadas de agentes de IA a modelos e ferramentas, com custos e tetos; aprovar ações é pago',
    ar: 'سجل ذاتي الاستضافة لاستدعاءات وكلاء الذكاء الاصطناعي مع التكلفة وحدود الإنفاق؛ الموافقة على الأفعال في النسخ المدفوعة',
    ko: 'AI 에이전트의 모델·도구 호출을 비용과 지출 상한과 함께 기록하는 자체 호스팅 도구. 작업 승인은 유료판',
  },
  compare: { tracing: true, evaluations: true, promptManagement: true, openTelemetry: true, dockerDeploy: true, localLlm: true, cliTool: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'torrix-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.5.0',
    versionSourceUrl: 'https://github.com/TorrixAI/torrix/releases/tag/v1.5.0',
  },
  verdict: 'Best for developers who want agent traces and spend caps on their own server; limited by approvals and policies being paid, unpublished paid prices and a young public repository.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-09', // GitHub release v1.5.0 published (changelog date and last code commit 2026-11-15), read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/TorrixAI/torrix/releases/tag/v1.5.0',
}
