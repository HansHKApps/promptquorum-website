// Local AI App Directory — Future AGI (layer: self-hosted LLM and agent observability, evals, simulation, gateway)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 (no hands-on test) from future-agi/future-agi (README, INSTALLATION.md, LICENSE-EE, .env.example,
// releases, commits) and futureagi.com (pricing, privacy, terms). Last upstream update: last push 2027-01-01 (release v1.68.3, 2026-12-28) -> NOT stale.
// No HQ flag: neither privacy policy nor an impressum names a country (the terms name Delaware law only).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'future-agi',
  name: 'Future AGI',
  categories: ['observability', 'evaluation-benchmarking', 'guardrails'],
  interfaces: ['web', 'library'],
  locality: 'local', // self-hostable core; the maker's cloud is optional. Deployment telemetry is on by default
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Docker Engine or Docker Desktop/Colima/OrbStack; bin/install and install.ps1
  worksWith: ['Ollama', 'OpenAI API', 'OpenTelemetry', 'LangChain', 'MCP', 'Docker'],
  engine: 'external', // no language model is bundled
  license: 'Apache-2.0 (core), Future AGI Enterprise License for ee/ directories',
  price: 'freemium', // open-source core free; cloud plans and paid Enterprise self-host (futureagi.com/pricing)
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // Standalone: 2 vCPU, 4 GB Docker memory (INSTALLATION.md)
  stars: 8572, // GitHub API 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'futureagi.com',
  storeLinks: {
    web: 'https://futureagi.com',
    github: 'https://github.com/future-agi/future-agi',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README "Get started": git clone, then ./bin/install (Windows .\\bin\\install.ps1) with Docker Compose; checked 2026-12-25',
  tagline: {
    en: 'Self-hostable tracing, evals and simulation for AI agents; deployment telemetry is on by default',
    de: 'Selbst hostbares Tracing, Evals und Simulation für KI-Agenten; Telemetrie ist voreingestellt',
    fr: 'Traçage, évaluations et simulation d’agents IA en auto-hébergement ; télémétrie active par défaut',
    es: 'Trazas, evaluaciones y simulación de agentes de IA autoalojables; la telemetría viene activada',
    pt: 'Rastreamento, avaliações e simulação de agentes de IA auto-hospedáveis; a telemetria vem ligada',
    ja: 'AIエージェントのトレース・評価・シミュレーションを自前運用。テレメトリは初期状態で有効',
    zh: '可自托管的 AI 智能体追踪、评估与模拟平台；部署遥测默认开启',
    ar: 'تتبع وتقييم ومحاكاة لوكلاء الذكاء الاصطناعي باستضافة ذاتية؛ القياس عن بُعد مفعّل افتراضياً',
    ko: '자체 호스팅 가능한 AI 에이전트 추적·평가·시뮬레이션. 원격 측정이 기본으로 켜져 있음',
  },
  reviewSlug: 'future-agi-review',
  pqReview: { date: '2027-01-01', version: '1.68.3', versionSourceUrl: 'https://github.com/future-agi/future-agi/releases/tag/v1.68.3' },
  // Comparison attributes from the README and INSTALLATION.md on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, dockerDeploy: true, tracing: true, evaluations: true, promptManagement: true, openTelemetry: true, promptInjection: true },
  verdict: 'Suits teams that want tracing, evals, simulation and a gateway in one self-hosted stack; turn telemetry off first if account emails must stay private, and check which features need the Enterprise key.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/future-agi/future-agi/releases/tag/v1.68.3',
}
