// Local AI App Directory — llm-d (layer: distributed LLM inference on Kubernetes)
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts read 2026-12-25: llm-d.ai (home, quickstart, architecture), README, accelerators.md, release v1.1.0 (2026-12-07), security advisories,
// GitHub API. Last substantive commit on main 2026-12-24 -> NOT stale. No HQ flag: multi-company CNCF project.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llm-d',
  name: 'llm-d',
  categories: ['distributed-inference', 'kubernetes-cloud-native'],
  interfaces: ['cli'],
  locality: 'local',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['vLLM', 'SGLang', 'Kubernetes', 'Hugging Face'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: true,
    variesByModel: true,
  },
  stars: 5540,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'llm-d.ai',
  storeLinks: {
    web: 'https://llm-d.ai',
    github: 'https://github.com/llm-d/llm-d',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'llm-d.ai quickstart: git clone, kubectl and helm, Gateway API Inference Extension CRDs, HF token secret; checked 2026-12-25',
  tagline: {
    en: 'Open source stack that routes, scales and operates LLM serving with vLLM or SGLang on your own Kubernetes cluster',
    de: 'Open-Source-Stack, der LLM-Serving mit vLLM oder SGLang auf Ihrem Kubernetes-Cluster routet, skaliert und betreibt',
    fr: 'Pile open source qui route, met à l’échelle et exploite le service de LLM avec vLLM ou SGLang sur votre cluster Kubernetes',
    ja: '自分のKubernetesクラスターでvLLMやSGLangによるLLM配信を振り分け、拡張、運用するオープンソース基盤',
    zh: '在自有Kubernetes集群上对vLLM或SGLang的LLM服务做路由、扩缩和运维的开源软件栈',
    es: 'Pila de código abierto que enruta, escala y opera el servicio de LLM con vLLM o SGLang en tu clúster Kubernetes',
    pt: 'Pilha de código aberto que roteia, escala e opera o serviço de LLMs com vLLM ou SGLang no seu cluster Kubernetes',
    ar: 'حزمة مفتوحة المصدر توجّه خدمة النماذج بـ vLLM أو SGLang وتوسّعها وتشغّلها على عنقود Kubernetes لديك',
    ko: '자체 Kubernetes 클러스터에서 vLLM·SGLang 기반 LLM 서빙을 라우팅, 확장, 운영하는 오픈소스 스택',
  },
  reviewSlug: 'llm-d-review',
  exposesApi: true,
  pqReview: {
    date: '2026-12-25',
    version: '1.1.0',
    versionSourceUrl: 'https://github.com/llm-d/llm-d/releases/tag/v1.1.0',
  },
  compare: {
    openaiApi: true,
    nvidiaGpu: true,
    amdGpu: true,
    cpuInference: true,
    distributed: true,
  },
  verdict: 'Best for platform teams serving models on multi-accelerator Kubernetes clusters; limited by a multi-step setup and a default quickstart that expects 4 NVIDIA GPUs.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/llm-d/llm-d/commits/main',
}
