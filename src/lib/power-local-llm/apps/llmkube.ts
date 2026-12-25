// Local AI App Directory — LLMKube (Kubernetes operator for self-hosted LLM inference, Defilan Technologies LLC; category: distributed-inference).
// Added 2026-12-25 from the owner's list; no maker outreach, no founder badge.
// Facts verified 2026-12-25 against github.com/defilantech/LLMKube (README, SECURITY.md, docs/site at v0.11.4),
// the GitHub releases API and llmkube.com (home, about, privacy).
// Last upstream update: 2026-12-22 (release v0.11.4 and substantive commits) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llmkube',
  name: 'LLMKube',
  categories: ['distributed-inference', 'kubernetes-cloud-native'],
  interfaces: ['cli'],
  exposesApi: true, // OpenAI-compatible /v1/chat/completions per README
  locality: 'hybrid', // local InferenceServices; optional ModelRouter backends at external providers
  platforms: ['linux', 'mac'], // Kubernetes nodes; Apple Silicon via the Metal Agent (the CLI also ships for Windows)
  worksWith: ['llama.cpp', 'vLLM', 'Ollama'], // README runtime list
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // Apache-2.0; no paid plan found on llmkube.com on 2026-12-25
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // CPU-only models documented; memory depends on the model
  stars: 285, // github.com/defilantech/LLMKube, GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'llmkube.com',
  storeLinks: {
    web: 'https://llmkube.com',
    github: 'https://github.com/defilantech/LLMKube',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Getting-started guide: Kubernetes 1.27+, kubectl and Helm 3; helm install, then llmkube deploy. No graphical installer (read 2026-12-25).',
  pqReview: { date: '2026-12-25', version: '0.11.4', versionSourceUrl: 'https://github.com/defilantech/LLMKube/releases/tag/v0.11.4' },
  hqCountry: 'US',
  hqCountrySource: 'https://llmkube.com/privacy',
  tagline: {
    en: 'Kubernetes operator for self-hosted LLM inference on NVIDIA, AMD and Apple Silicon hardware, with an OpenAI-compatible API',
    de: 'Kubernetes-Operator für selbst betriebene LLM-Inferenz auf NVIDIA-, AMD- und Apple-Silicon-Hardware mit OpenAI-kompatibler API',
    fr: 'Opérateur Kubernetes pour l’inférence LLM auto-hébergée sur matériel NVIDIA, AMD et Apple Silicon, avec une API compatible OpenAI',
    ja: 'NVIDIA・AMD・Apple Siliconで自前のLLM推論を動かすKubernetesオペレーター。OpenAI互換APIを提供',
    zh: '在 NVIDIA、AMD 和 Apple Silicon 硬件上自托管 LLM 推理的 Kubernetes 算子，提供 OpenAI 兼容 API',
    es: 'Operador de Kubernetes para inferencia LLM autoalojada en hardware NVIDIA, AMD y Apple Silicon, con API compatible con OpenAI',
    pt: 'Operador Kubernetes para inferência LLM auto-hospedada em hardware NVIDIA, AMD e Apple Silicon, com API compatível com OpenAI',
    ar: 'مشغّل Kubernetes لاستدلال النماذج اللغوية على خوادمك بعتاد NVIDIA وAMD وApple Silicon مع واجهة متوافقة مع OpenAI',
    ko: 'NVIDIA, AMD, Apple Silicon 하드웨어에서 LLM 추론을 직접 운영하는 Kubernetes 오퍼레이터, OpenAI 호환 API 제공',
  },
  reviewSlug: 'llmkube-review',
  // Inference engines segment. Values from the README and air-gapped guide on 2026-12-25; a missing key = not stated, never false.
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: true, amdGpu: true, cpuInference: true, distributed: true },
  verdict:
    'Best for platform teams that already run Kubernetes and have mixed NVIDIA, AMD and Apple Silicon hardware; limited by pre-1.0 APIs and a default router proxy that does not authenticate callers.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // GitHub release v0.11.4 and commits on main, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/defilantech/LLMKube/releases/tag/v0.11.4',
}
