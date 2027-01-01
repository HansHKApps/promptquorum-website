// Local AI App Directory — Manifest LLM Gateway (Buddyweb SARL, Paris; layer: LLM gateway / router)
// Added 2026-12-25 from the app intake list. No maker outreach, no founder badge.
// Verified 2026-12-25 (not installed or tested) against manifest.build (home, self-hosted, privacy, terms, legal notice, docs, blog) and
// github.com/mnfst/llm-gateway (README, docker/DOCKER_README.md, compose file, app.config.ts, CHANGELOG, open issues).
// Re-read 2027-01-01: repo renamed to mnfst/manifest; Manifest Cloud closed to new accounts since 6.38.0 (release notes).
// Last upstream update: release manifest@6.38.1, 2026-12-31 -> not stale. MIT. Self-hosted free.
// Note: self-hosted log retention differs between sources (code/changelog: forever unless set; privacy policy and env docs: 365 days).
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'manifest-llm-gateway',
  name: 'Manifest LLM Gateway',
  categories: ['routers-gateways'],
  interfaces: ['web', 'cli'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted gateway; upstreams are cloud providers or local servers such as Ollama
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // gateway only, no model runtime
  stars: 7745, // GitHub API, read 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'manifest.build',
  storeLinks: {
    web: 'https://manifest.build',
    github: 'https://github.com/mnfst/manifest',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README: `bash <(curl -sSL .../docker/install.sh)` starts the Docker stack; docker/DOCKER_README.md also lists docker compose and docker run (needs own PostgreSQL); no desktop installer; checked 2027-01-01',
  tagline: {
    en: 'Open-source gateway that routes requests from agents and apps to cloud APIs, subscriptions or local models, self-hosted with Docker',
    de: 'Open-Source-Gateway, das Anfragen von Agenten und Apps an Cloud-APIs, Abos oder lokale Modelle leitet, selbst gehostet mit Docker',
    fr: 'Passerelle open source qui route les requêtes des agents et applications vers des API cloud, des abonnements ou des modèles locaux, auto-hébergée avec Docker',
    es: 'Pasarela de código abierto que enruta peticiones de agentes y apps a API en la nube, suscripciones o modelos locales, autoalojada con Docker',
    pt: 'Gateway de código aberto que roteia requisições de agentes e apps para APIs na nuvem, assinaturas ou modelos locais, auto-hospedado com Docker',
    ja: 'エージェントやアプリのリクエストをクラウドAPI、サブスクリプション、ローカルモデルへ振り分けるオープンソースの自己ホスト型ゲートウェイ',
    zh: '开源网关，将智能体和应用的请求路由到云端 API、订阅或本地模型，可用 Docker 自托管',
    ar: 'بوابة مفتوحة المصدر توجّه طلبات الوكلاء والتطبيقات إلى واجهات سحابية أو اشتراكات أو نماذج محلية، وتُستضاف ذاتياً عبر Docker',
    ko: '에이전트와 앱의 요청을 클라우드 API, 구독, 로컬 모델로 라우팅하는 오픈소스 게이트웨이로 Docker로 자체 호스팅',
  },
  reviewSlug: 'manifest-llm-gateway-review',
  pqReview: { date: '2027-01-01', version: '6.38.1', versionSourceUrl: 'https://github.com/mnfst/manifest/releases' },
  compare: { openaiApi: true, localModels: true, fallback: true }, // README: OpenAI-compatible endpoint, local models, fallback
  verdict: 'Best for people who mix local models with paid APIs and want spending limits and request logs on their own server; limited by full-body logging on by default, conflicting statements on self-hosted log retention and a usage report that must be switched off. Not tested by PromptQuorum.',
  hqCountry: 'FR',
  hqCountrySource: 'https://manifest.build/legal-notice/',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31', // release manifest@6.38.1
  lastUpstreamUpdateSource: 'https://github.com/mnfst/manifest/releases',
}
