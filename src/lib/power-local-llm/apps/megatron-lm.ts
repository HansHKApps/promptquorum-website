// Local AI App Directory — Megatron-LM by NVIDIA (layer: GPU training framework)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against docs.nvidia.com/megatron (quickstart, install), NVIDIA/Megatron-LM (README, LICENSE, release core_v0.21.0, commits)
// and the NVIDIA privacy policy.
// Last upstream update: commit 2026-12-25 on main -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'megatron-lm',
  name: 'Megatron-LM',
  categories: ['training-frameworks'],
  interfaces: ['cli', 'library'],
  locality: 'local',
  platforms: ['linux'], // docs show Linux shell commands and NVIDIA containers; no OS list published
  worksWith: ['Hugging Face'], // Megatron Bridge checkpoint conversion
  engine: 'library',
  license: 'BSD-3-Clause + third-party licenses', // LICENSE file opens with 3-clause BSD-style NVIDIA terms; README badge reads Apache
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 18886, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'docs.nvidia.com/megatron/quickstart',
  storeLinks: {
    web: 'https://docs.nvidia.com/megatron/quickstart',
    github: 'https://github.com/NVIDIA/Megatron-LM',
  },
  installEffort: 'one-command',
  installEvidence: 'docs.nvidia.com/megatron/install: uv pip install megatron-core (library); clone for examples; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://www.nvidia.com/en-us/about-nvidia/privacy-policy/', // NVIDIA Corporation, Santa Clara, CA
  pqReview: { date: '2026-12-25', version: '0.21.0', versionSourceUrl: 'https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0' },
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, multiGpu: true, modelParallel: true, pythonLibrary: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/NVIDIA/Megatron-LM/commits/main',
  tagline: {
    en: "NVIDIA's open-source code for training large transformer models across many GPUs",
    de: 'NVIDIAs Open-Source-Code für das Training großer Transformer-Modelle auf vielen GPUs',
    es: 'Código abierto de NVIDIA para entrenar grandes modelos transformer en muchas GPU',
    fr: 'Code open source de NVIDIA pour entraîner de grands transformers sur de nombreux GPU',
    ja: '多数のGPUで大型Transformerを学習するNVIDIAのオープンソースコード',
    pt: 'Código aberto da NVIDIA para treinar grandes modelos transformer em muitas GPUs',
    ar: 'شيفرة NVIDIA مفتوحة المصدر لتدريب نماذج Transformer الكبيرة على وحدات GPU كثيرة',
    zh: 'NVIDIA 的开源代码，用于在大量 GPU 上训练大型 Transformer 模型',
    ko: '여러 GPU에서 대형 Transformer 모델을 학습하는 NVIDIA 오픈소스 코드',
  },
  reviewSlug: 'megatron-lm-review',
  verdict: 'Suits teams that train models on several NVIDIA GPUs and work close to the code; more than needed for adapting an existing model.',
}
