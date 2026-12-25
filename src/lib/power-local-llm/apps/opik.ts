// Local AI App Directory — Opik by Comet (layer: self-hosted LLM observability and evaluation)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against comet.com/docs/opik (overview, self-hosting, local deployment, Ollama), comet.com pricing and
// privacy pages and the comet-ml/opik repository (README, usage-statistics doc, docker-compose.yaml, advisories, release 2.5.16).
// Last upstream update: release 2.5.16 published 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opik',
  name: 'Opik',
  categories: ['observability', 'evaluation-benchmarking'],
  interfaces: ['web', 'library'],
  locality: 'local', // fully self-hostable; Comet's cloud is optional. Daily usage report is on by default (usage-statistics doc)
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Docker Compose via opik.sh (Mac, Linux) and opik.ps1 (Windows); Helm chart
  worksWith: ['Ollama', 'OpenAI API', 'OpenTelemetry', 'LangChain', 'Docker'],
  engine: 'external', // no model is bundled
  license: 'Apache-2.0',
  price: 'freemium', // open source free; free cloud tier and paid plans (comet.com pricing)
  hardware: null, // no requirement stated
  stars: 23719, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'comet.com',
  storeLinks: {
    web: 'https://www.comet.com/docs/opik/',
    github: 'https://github.com/comet-ml/opik',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and self-host docs: git clone the repository, then ./opik.sh (or opik.ps1) with Docker and Docker Compose; checked 2026-12-25',
  hqCountry: 'US', // Comet ML, Inc., 228 Park Ave S, New York (privacy policy)
  hqCountrySource: 'https://www.comet.com/site/privacy-policy/',
  tagline: {
    en: "Open-source LLM tracing and evaluation platform by Comet; self-hosted with Docker, without user management",
    de: "Quelloffene Plattform für LLM-Tracing und Bewertung von Comet; per Docker selbst gehostet, ohne Benutzerverwaltung",
    fr: "Plateforme open source de traçage et d’évaluation LLM par Comet ; auto-hébergée avec Docker, sans gestion des utilisateurs",
    es: "Plataforma abierta de trazas y evaluación LLM de Comet; autoalojada con Docker, sin gestión de usuarios",
    pt: "Plataforma aberta de rastreamento e avaliação de LLM da Comet; auto-hospedada com Docker, sem gestão de usuários",
    ja: "Comet製のオープンソースLLMトレース・評価基盤。Dockerで自前運用、ユーザー管理はなし",
    zh: "Comet 的开源 LLM 追踪与评估平台；用 Docker 自托管，不含用户管理",
    ar: "منصة مفتوحة المصدر من Comet لتتبع LLM وتقييمها؛ تُستضاف عبر Docker دون إدارة مستخدمين",
    ko: "Comet의 오픈소스 LLM 추적·평가 플랫폼. Docker로 직접 운영하며 사용자 관리는 없습니다",
  },
  reviewSlug: 'opik-review',
  pqReview: { date: '2026-12-25', version: '2.5.16', versionSourceUrl: 'https://github.com/comet-ml/opik/releases/tag/2.5.16' },
  // Comparison attributes from the Opik docs and README on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, dockerDeploy: true, tracing: true, evaluations: true, promptManagement: true, openTelemetry: true },
  verdict: 'Best for developers who want open-source tracing and evals on their own hardware; the self-hosted edition has no user management, so limit access yourself.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/comet-ml/opik/releases/tag/2.5.16',
}
