// Local AI App Directory — LangWatch (layer: self-hosted LLM and agent observability, evals, simulations, gateway)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 (no hands-on test) from the langwatch/langwatch repository (README, LICENSE.md, .env.example, docs/:
// data-retention, licensing, data-and-telemetry, docker-compose, custom models, pricing; releases, commits).
// langwatch.ai answered our robots.txt request with 403, so no page of the site was read; no HQ flag for the same reason.
// Last upstream update: commits on main 2026-12-25, platform release v3.37.0 on 2026-12-18 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'langwatch',
  name: 'LangWatch',
  categories: ['observability', 'evaluation-benchmarking'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'local', // self-hostable; LangWatch Cloud is optional. Daily usage report is on by default
  platforms: ['mac', 'linux', 'selfhosted'], // npx @langwatch/server: macOS or glibc Linux; Docker Compose and Helm
  worksWith: ['Ollama', 'OpenAI API', 'OpenTelemetry', 'LangChain', 'MCP', 'Docker'],
  engine: 'external', // no language model is bundled
  license: 'Apache-2.0; enterprise/ modules need a commercial license; SDKs MIT',
  price: 'freemium', // unlicensed self-host free; cloud plans and per-seat Enterprise license
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // Docker Compose docs: 4 CPU cores, 8 GB RAM, 20 GB disk
  stars: 5101, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'langwatch.ai',
  storeLinks: {
    web: 'https://langwatch.ai',
    github: 'https://github.com/langwatch/langwatch',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README "Self-host": npx @langwatch/server, Node.js 24 or newer, macOS or glibc Linux; checked 2026-12-25',
  tagline: {
    en: 'Tracing, evals and agent simulations you can self-host; free installs keep traces for 49 days',
    de: 'Selbst hostbares Tracing, Evals und Agentensimulationen; ohne Lizenz bleiben Traces 49 Tage',
    fr: 'Traçage, évaluations et simulations d’agents auto-hébergeables ; sans licence, traces gardées 49 jours',
    es: 'Trazas, evaluaciones y simulación de agentes autoalojables; sin licencia se guardan 49 días',
    pt: 'Rastreamento, avaliações e simulação de agentes auto-hospedáveis; sem licença, traces por 49 dias',
    ja: '自前運用できるトレース・評価・エージェントシミュレーション。ライセンスなしでは保存は49日',
    zh: '可自托管的追踪、评估与智能体模拟;无许可证时记录保留 49 天',
    ar: 'تتبع وتقييم ومحاكاة وكلاء باستضافة ذاتية؛ دون ترخيص تُحفظ التتبعات 49 يوماً',
    ko: '자체 호스팅 가능한 추적·평가·에이전트 시뮬레이션. 라이선스 없이는 49일 보관',
  },
  reviewSlug: 'langwatch-review',
  pqReview: { date: '2026-12-25', version: '3.37.0', versionSourceUrl: 'https://github.com/langwatch/langwatch/releases/tag/v3.37.0' },
  // Comparison attributes from the repository docs on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, dockerDeploy: true, tracing: true, evaluations: true, promptManagement: true, openTelemetry: true },
  verdict: 'Fits teams that want tracing, evals and agent testing together; the free self-hosted edition keeps traces only 49 days and sends a daily usage report unless switched off.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/langwatch/langwatch/commits/main',
}
