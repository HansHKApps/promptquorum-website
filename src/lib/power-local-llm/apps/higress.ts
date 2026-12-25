// Local AI App Directory — Higress, open-source AI and API gateway originated at Alibaba (layer: LLM router/gateway)
// Added 2026-12-25 (batch 13). Independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: higress.ai, the higress-group/higress repository (README, plugins/wasm-go/extensions/ai-proxy
// and ai-load-balancer), releases and security advisories.
// Freshness: release v2.2.8 (2026-11-30); last substantive commit 2026-12-10 -> not stale.
// HQ: no privacy policy or impressum naming a country found -> unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'higress',
  name: 'Higress',
  categories: ['routers-gateways', 'kubernetes-cloud-native'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // runs on your own machine or cluster; can route to local servers and to cloud providers
  platforms: ['linux', 'mac', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: null,
  stars: 10036,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'higress.ai',
  storeLinks: { web: 'https://higress.ai', github: 'https://github.com/higress-group/higress' },
  installEffort: 'one-command',
  installEvidence: 'repository README quick start: single docker run of the all-in-one image; Helm chart for Kubernetes; checked 2026-12-25',
  installOn: ['linux', 'mac'],
  tagline: {
    en: 'Open-source AI and API gateway built on Istio and Envoy that can route requests to Ollama, vLLM or cloud providers',
    de: 'Quelloffenes KI- und API-Gateway auf Basis von Istio und Envoy, das Anfragen an Ollama, vLLM oder Cloud-Anbieter weiterleitet',
    fr: 'Passerelle IA et API open source basée sur Istio et Envoy, capable de router vers Ollama, vLLM ou des fournisseurs cloud',
    es: 'Pasarela de IA y API de código abierto sobre Istio y Envoy que enruta hacia Ollama, vLLM o proveedores en la nube',
    pt: 'Gateway de IA e API de código aberto sobre Istio e Envoy que encaminha para Ollama, vLLM ou provedores na nuvem',
    ja: 'IstioとEnvoyを基盤とするオープンソースのAI・APIゲートウェイ。Ollama、vLLM、クラウドへ振り分け可能',
    zh: '基于 Istio 和 Envoy 的开源 AI 与 API 网关，可将请求路由到 Ollama、vLLM 或云端提供方',
    ar: 'بوابة ذكاء اصطناعي وواجهات برمجية مفتوحة المصدر مبنية على Istio وEnvoy توجّه الطلبات إلى Ollama أو vLLM أو مزودي السحابة',
    ko: 'Istio와 Envoy 기반의 오픈소스 AI·API 게이트웨이. Ollama, vLLM, 클라우드 제공자로 라우팅',
  },
  reviewSlug: 'higress-review',
  pqReview: { date: '2026-12-25', version: '2.2.8', versionSourceUrl: 'https://github.com/higress-group/higress/releases/tag/v2.2.8' },
  mcpSupport: true,
  exposesApi: true,
  compare: { openaiApi: true, localModels: true, fallback: true },
  verdict: 'Best for teams that already work with Docker or Kubernetes and want one gateway in front of local and cloud models; limited because it is infrastructure rather than a desktop app, and plugin versions need checking against published security advisories.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-10',
  lastUpstreamUpdateSource: 'https://github.com/higress-group/higress/commits/main',
}
