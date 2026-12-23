// Local AI App Directory — Budibase (layer: low-code internal-tool and agent platform; self-hosted, GPLv3 overall, Community plan free).
// Added 2026-12-23 from the owner's request (not hands-on tested). Review: budibase-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-23: budibase.com (pricing, privacy policy, terms), docs.budibase.com (docker, agents-config, self-hosted-ai-features), budibase.com/blog/updates/ai-agents-beta,
// github.com/Budibase/budibase (README, LICENSE, GitHub API, Releases, commits).
// Notes:
// - Locality 'hybrid': the platform is self-hosted (docker run, Compose, Kubernetes). Agents use a model provider the admin configures. The docs list hosted providers and a "custom provider" with API base URL
//   (OpenAI-compatible URLs must include /v1); the vendor blog says agents support any LLM with an OpenAI-compatible API "including locally hosted models". The docs do not mention Ollama.
// - Edition: pricing page says Community (self-managed) has no Budibase AI ("Bring your own AI key"); Budibase AI is a Budibase-managed provider (needs outbound access to Budibase) on Enterprise/Cloud.
// - License: LICENSE file says "consider Budibase to be GPLv3 licensed overall", each package has its own licence file; Structured Query Server by Neighbourhoodie Software GmbH under SQS_LICENSE (GitHub API: NOASSERTION).
// - Install: docs.budibase.com/docs/docker "Docker run" command (single docker run) -> 'one-command'. Docs recommend 2 CPU cores and 6 GB RAM for most cases.
// - HQ: GB, from the Terms of Service (Budibase Limited, company incorporated in Northern Ireland, registered office Belfast); privacy policy lists Belfast addresses but names no country.
// Last upstream update: 2026-12-22 (newest commit on the default branch; latest release v4.6.0 on 2026-12-21) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'budibase',
  name: 'Budibase',
  categories: ['workflow-node-builders'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['selfhosted', 'web'],
  worksWith: ['OpenAI API', 'Anthropic API', 'Gemini', 'Mistral', 'OpenRouter', 'Groq', 'Docker', 'Kubernetes', 'CouchDB'],
  engine: 'external', // Budibase bundles no model; agents use the provider the admin configures (custom OpenAI-compatible endpoints included)
  license: 'GPL-3.0 overall (per-package licences)', // LICENSE file
  price: 'freemium', // Community self-managed $0; Enterprise/Sovereign custom; Cloud Premium from $299/month (pricing page, read 2026-12-23)
  hardware: { ramGb: 6, vramGb: null, cpuOnly: true, variesByModel: true }, // docs/docker: 2 CPU cores and 6 GB RAM recommended for most use cases, not counting any local model
  stars: 28485, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'budibase.com',
  storeLinks: { web: 'https://budibase.com', github: 'https://github.com/Budibase/budibase' },
  installEffort: 'one-command',
  installEvidence: 'docs.budibase.com/docs/docker (read 2026-12-23): one docker run command (budibase/budibase:latest, -p 10000:80, -v data volume); Docker Compose, Kubernetes and Digital Ocean guides also listed. Releases page carries only openapi files.',
  hqCountry: 'GB',
  hqCountrySource: 'https://budibase.com/terms/',
  compare: { visualBuilder: true, localLlm: true, dockerDeploy: true }, // verified 2026-12-23; apiServer left unset: the pricing page lists the public API as not available in Community
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/Budibase/budibase/commits/HEAD',
  pqReview: { date: '2026-12-23', version: '4.6.0', versionSourceUrl: 'https://github.com/Budibase/budibase/releases/tag/v4.6.0' },
  tagline: {
    en: 'Open-source platform for internal apps, automations and AI agents; self-hosted, agents can use any OpenAI-compatible endpoint',
    de: 'Open-Source-Plattform für interne Apps, Automatisierungen und KI-Agenten; selbst gehostet, Agenten nutzen jeden OpenAI-kompatiblen Endpunkt',
    fr: 'Plateforme open source pour applications internes, automatisations et agents IA ; auto-hébergée, les agents acceptent tout point d’accès compatible OpenAI',
    ja: '社内アプリ・自動化・AIエージェントのためのオープンソース基盤。セルフホストで、エージェントはOpenAI互換のエンドポイントを利用可能',
    zh: '用于内部应用、自动化和 AI 智能体的开源平台；可自托管，智能体可使用任意兼容 OpenAI 的端点',
    es: 'Plataforma de código abierto para apps internas, automatizaciones y agentes de IA; autoalojada, los agentes usan cualquier endpoint compatible con OpenAI',
    pt: 'Plataforma de código aberto para apps internos, automações e agentes de IA; auto-hospedada, os agentes usam qualquer endpoint compatível com OpenAI',
    ar: 'منصة مفتوحة المصدر للتطبيقات الداخلية والأتمتة ووكلاء الذكاء الاصطناعي؛ تُستضاف ذاتيًا ويمكن للوكلاء استخدام أي نقطة نهاية متوافقة مع OpenAI',
    ko: '사내 앱, 자동화, AI 에이전트를 위한 오픈소스 플랫폼. 직접 호스팅하며 에이전트는 OpenAI 호환 엔드포인트를 사용할 수 있습니다',
  },
  reviewSlug: 'budibase-review',
  lastVerifiedDate: '2026-12-23',
}
