// Local AI App Directory — Laminar (observability for AI agents, LMNR AI, Inc.)
// Added 2027-01-02 (owner intake). Read 2027-01-02: GitHub lmnr-ai/lmnr (README, docker-compose, releases), laminar.sh docs, pricing, privacy, terms. Not installed or tested.
// HQ US: privacy notice and terms give a San Francisco postal address. lmnr.ai redirects to laminar.sh.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'laminar',
  name: 'Laminar',
  categories: ['observability', 'evaluation-benchmarking'],
  interfaces: ['web', 'library', 'cli'],
  locality: 'hybrid',
  platforms: ['selfhosted', 'web'],
  worksWith: ['OpenTelemetry', 'Vercel AI SDK', 'LangChain', 'Browser Use', 'vLLM', 'MCP', 'Docker'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 3628,
  uses: ['build', 'agent'],
  url: 'laminar.sh',
  storeLinks: { web: 'https://laminar.sh', github: 'https://github.com/lmnr-ai/lmnr' },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2027-01-02: README: git clone, then docker compose up -d (several services).',
  hqCountry: 'US',
  hqCountrySource: 'https://laminar.sh/policies/privacy',
  mcpSupport: true,
  compare: { localLlm: true, dockerDeploy: true, tracing: true, evaluations: true, openTelemetry: true },
  smallestLlm: { basis: 'not-stated', externalServers: ['vLLM'], sourceUrl: 'https://github.com/lmnr-ai/lmnr', readDate: '2027-01-02' },
  pqReview: { date: '2027-01-02', version: '0.3.6', versionSourceUrl: 'https://github.com/lmnr-ai/lmnr/releases/tag/v0.3.6' },
  verdict: 'Best for teams that want to trace and evaluate agent runs on their own infrastructure; limited by features reserved for the cloud or a licence and a default-on usage heartbeat; not tested by PromptQuorum.',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/lmnr-ai/lmnr/releases',
  tagline: {
    en: 'Tracing and evals for AI agents with SQL access, self-hosted with Docker',
    de: 'Tracing und Evals für KI-Agenten mit SQL-Zugriff, selbst gehostet mit Docker',
    fr: 'Traces et évaluations d’agents IA avec accès SQL, auto-hébergées avec Docker',
    es: 'Trazas y evaluaciones de agentes de IA con acceso SQL, autoalojado con Docker',
    pt: 'Rastreamento e avaliação de agentes de IA com SQL, auto-hospedado com Docker',
    ja: 'SQLで調べられるAIエージェントのトレースと評価を、Dockerで自前運用',
    zh: '支持 SQL 查询的 AI 智能体追踪与评测工具，用 Docker 自托管',
    ar: 'تتبّع وتقييم لوكلاء الذكاء الاصطناعي مع وصول SQL، باستضافة ذاتية عبر Docker',
    ko: 'SQL로 조회하는 AI 에이전트 추적·평가 도구, Docker로 직접 호스팅',
  },
  addedDate: '2027-01-02',
  status: 'listed',
  reviewSlug: 'laminar-review',
  lastVerifiedDate: '2027-01-02',
}
