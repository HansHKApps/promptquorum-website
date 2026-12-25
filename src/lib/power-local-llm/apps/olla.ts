// Local AI App Directory — Olla by TensorFoundry (layer: router / proxy)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: tensorfoundry.io/products/olla, /legal/privacy, /legal/terms, github.com/thushan/olla
// (readme, config/config.yaml, scripts/generate-container-config.sh, Dockerfile.goreleaser, GitHub API), docs security guide,
// release v0.2.0 (published 2026-11-24), open issues 214, 220, 288.
// HQ: AU = privacy policy gives TensorFoundry Pty Ltd, Melbourne VIC; terms name Victoria law.
// Last upstream update: 2026-11-24 = release v0.2.0 (later commits are dependency bumps) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'olla',
  name: 'Olla',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'web'], // web = read-only dashboard at /internal/ui/
  exposesApi: true,
  locality: 'hybrid', // self-hosted proxy; backends are the operator's own servers or remote endpoints such as LiteLLM
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // proxy only, no model runtime
  stars: 361, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'tensorfoundry.io/products/olla',
  storeLinks: {
    web: 'https://tensorfoundry.io/products/olla',
    github: 'https://github.com/thushan/olla',
  },
  installEffort: 'one-command',
  installEvidence: 'readme install script and docker run command; release v0.2.0 archives for macOS, Windows, Linux and FreeBSD; checked 2026-12-25 (not downloaded or run)',
  hqCountry: 'AU',
  hqCountrySource: 'https://tensorfoundry.io/legal/privacy',
  tagline: {
    en: 'Apache 2.0 proxy and load balancer that puts one address in front of self-hosted model servers, with failover',
    de: 'Apache-2.0-Proxy und Lastverteiler: eine Adresse vor eigenen Modellservern, mit Ausfallsicherung',
    fr: 'Proxy et répartiteur de charge Apache 2.0 : une seule adresse devant vos serveurs de modèles, avec bascule',
    ja: '自前のモデルサーバーを一つのアドレスにまとめる、Apache 2.0のプロキシ兼ロードバランサー（切り替え対応）',
    zh: 'Apache 2.0 代理与负载均衡器：用一个地址统一访问自建模型服务器，支持故障切换',
    es: 'Proxy y balanceador Apache 2.0: una sola dirección para tus servidores de modelos, con conmutación ante fallos',
    pt: 'Proxy e balanceador Apache 2.0: um só endereço para seus servidores de modelos, com failover',
    ar: 'وسيط وموازن أحمال برخصة Apache 2.0 يضع عنواناً واحداً أمام خوادم النماذج الذاتية مع التبديل عند العطل',
    ko: '직접 운영하는 모델 서버를 하나의 주소로 묶는 Apache 2.0 프록시 겸 로드 밸런서, 장애 전환 지원',
  },
  reviewSlug: 'olla-review',
  pqReview: { date: '2026-12-25', version: 'v0.2.0', versionSourceUrl: 'https://github.com/thushan/olla/releases/tag/v0.2.0' },
  // Comparison attributes from the readme on 2026-12-25; a missing key = not stated there, never false.
  compare: { openaiApi: true, localModels: true, fallback: true },
  verdict: 'Best for people who already run several model servers and want one address with health checks and failover; limited by no built-in client login or TLS, a Docker configuration that listens on all interfaces, status routes outside the dashboard access policy (open issue 214) and a pre-1.0 version. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-24', // GitHub release v0.2.0, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/thushan/olla/releases/tag/v0.2.0',
}
