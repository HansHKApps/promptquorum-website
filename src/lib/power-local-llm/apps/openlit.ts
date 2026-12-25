// Local AI App Directory — OpenLIT (layer: self-hosted OpenTelemetry observability, evals, guardrails for LLM apps)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 (no hands-on test) from the openlit/openlit repository (README, LICENSE, docker-compose.yml, prisma/seed.js,
// docs/: installation, configuration, anonymous-telemetry, quickstart, Ollama integration; releases, commits).
// openlit.io answered our robots.txt request with 403, so no page of the site was read; no HQ flag for the same reason.
// Last upstream update: commits on main 2026-12-25, release openlit-2.3.0 on 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openlit',
  name: 'OpenLIT',
  categories: ['observability', 'evaluation-benchmarking'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'local', // self-hosted. Anonymous usage telemetry is on by default
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Docker Compose, Helm chart
  worksWith: ['Ollama', 'vLLM', 'OpenAI API', 'OpenTelemetry', 'Docker'],
  engine: 'external', // no language model is bundled
  license: 'Apache-2.0',
  price: 'freemium', // community edition free; OpenLIT Enterprise for governance features
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // no requirement stated in the installation docs
  stars: 3182, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'openlit.io',
  storeLinks: {
    web: 'https://openlit.io',
    github: 'https://github.com/openlit/openlit',
  },
  installEffort: 'terminal-setup',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Installation docs: git clone, then docker compose up -d (Compose 2.24 or later); checked 2026-12-25',
  tagline: {
    en: 'Self-hosted OpenTelemetry tracing and evals for AI agents; change the default login first',
    de: 'Selbst gehostetes OpenTelemetry-Tracing und Evals für KI-Agenten; zuerst den Standard-Login ändern',
    fr: 'Traçage OpenTelemetry et évaluations d’agents auto-hébergés ; changez d’abord l’identifiant par défaut',
    es: 'Trazas OpenTelemetry y evaluaciones de agentes autoalojadas; cambia primero el acceso por defecto',
    pt: 'Rastreamento OpenTelemetry e avaliações de agentes auto-hospedados; troque antes o login padrão',
    ja: 'OpenTelemetryで追跡・評価する自前運用の基盤。まず既定ログインの変更を',
    zh: '自托管的 OpenTelemetry 智能体追踪与评估;请先修改默认账号',
    ar: 'تتبع وتقييم للوكلاء عبر OpenTelemetry باستضافة ذاتية؛ غيّر حساب الدخول الافتراضي أولاً',
    ko: 'OpenTelemetry 기반 자체 호스팅 에이전트 추적·평가. 기본 계정부터 변경하세요',
  },
  reviewSlug: 'openlit-review',
  pqReview: { date: '2026-12-25', version: '2.3.0', versionSourceUrl: 'https://github.com/openlit/openlit/releases/tag/openlit-2.3.0' },
  // Comparison attributes from the repository docs on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, dockerDeploy: true, tracing: true, evaluations: true, promptManagement: true, openTelemetry: true },
  verdict: 'Fits OpenTelemetry teams that want tracing, evals and GPU monitoring in one tool; change the default login and database passwords and decide about telemetry before sharing it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/openlit/openlit/commits/main',
}
