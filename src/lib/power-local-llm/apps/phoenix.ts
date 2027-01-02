// Local AI App Directory — Arize Phoenix by Arize AI (layer: self-hosted LLM tracing and evaluation)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against arize.com/docs/phoenix (self-hosting, authentication, privacy, terminal, license, pxi),
// Arize-ai/phoenix (README, LICENSE, release arize-phoenix-v23.3.0) and arize.com/privacy-policy (HQ).
// Re-checked 2027-01-01: release 23.5.0 (2026-12-29); login required by default on non-loopback hosts (config.py).
// Last upstream update: commit 2026-12-31 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'phoenix',
  name: 'Arize Phoenix',
  categories: ['observability', 'evaluation-benchmarking'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // pip on Python 3.11+ (docs list no OS restriction); Docker and Kubernetes
  worksWith: ['OpenTelemetry', 'Ollama', 'OpenAI API', 'MCP'],
  engine: 'external',
  license: 'Elastic License 2.0 (source-available)',
  price: 'free', // self-hosted; Arize AX is a separate managed product
  hardware: null,
  stars: 12803, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'arize.com/docs/phoenix',
  storeLinks: {
    web: 'https://arize.com/docs/phoenix',
    github: 'https://github.com/Arize-ai/phoenix',
  },
  installEffort: 'one-command',
  installEvidence: 'Terminal deployment docs: pip install arize-phoenix + phoenix serve, or uvx arize-phoenix serve; checked 2027-01-01',
  hqCountry: 'US', // Arize AI, Inc (privacy policy: US Data Privacy Framework, Department of Commerce)
  hqCountrySource: 'https://arize.com/privacy-policy/',
  pqReview: { date: '2027-01-01', version: '23.5.0', versionSourceUrl: 'https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.5.0' },
  // Comparison attributes: docs and README, 2026-12-25; a missing key = not stated, never false.
  compare: { tracing: true, evaluations: true, promptManagement: true, openTelemetry: true, dockerDeploy: true, localLlm: true },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/Arize-ai/phoenix/commits/main',
  tagline: {
    en: "Self-hosted tracing and evaluation for LLM apps, with no feature limits according to the maker",
    de: "Selbst gehostetes Tracing und Bewerten für LLM-Apps, laut Hersteller ohne Funktionsgrenzen",
    es: "Trazas y evaluación autoalojadas para apps LLM, sin límites de funciones según el fabricante",
    fr: "Traçage et évaluation auto-hébergés d’applications LLM, sans limite de fonctions selon l’éditeur",
    ja: "LLMアプリの自己ホスト型トレースと評価。開発元によれば機能制限なし",
    pt: "Tracing e avaliação auto-hospedados para apps LLM, sem limite de recursos segundo o fabricante",
    ar: "تتبّع وتقييم ذاتي الاستضافة لتطبيقات LLM دون قيود على الميزات وفق المطوِّر",
    zh: "自托管的 LLM 应用追踪与评估；开发方称功能无限制",
    ko: "LLM 앱을 위한 자체 호스팅 추적과 평가, 개발사에 따르면 기능 제한 없음",
  },
  reviewSlug: 'phoenix-review',
  verdict: "Suits developers who want tracing and evals on their own server; set up authentication for shared use and note the Elastic License 2.0 limits.",
}
