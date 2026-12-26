// Local AI App Directory — DeepSpeed (layer: distributed training and inference library)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against www.deepspeed.ai (home, getting-started, advanced-install) and deepspeedai/DeepSpeed (README, release v0.20.4, commits).
// Last upstream update: commit 2026-12-25 on master -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'deepspeed',
  name: 'DeepSpeed',
  categories: ['training-frameworks'],
  interfaces: ['library', 'cli'],
  locality: 'local',
  platforms: ['linux', 'win'], // Windows: build from source per README; async IO and GDS unsupported there
  worksWith: ['Hugging Face'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 43509, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'deepspeed.ai',
  storeLinks: {
    web: 'https://www.deepspeed.ai',
    github: 'https://github.com/deepspeedai/DeepSpeed',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README and deepspeed.ai/getting-started: pip install deepspeed (PyTorch first); Windows section describes build_win.bat from source; checked 2026-12-25',
  // No HQ flag: no privacy policy or imprint found on deepspeed.ai.
  pqReview: { date: '2026-12-25', version: '0.20.4', versionSourceUrl: 'https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4' },
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, multiGpu: true, pythonLibrary: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/deepspeedai/DeepSpeed/commits/master',
  tagline: {
    en: 'Open-source PyTorch library that spreads training and inference across your own GPUs',
    de: 'Open-Source-Bibliothek für PyTorch, die Training und Inferenz auf eigene GPUs verteilt',
    es: 'Biblioteca abierta para PyTorch que reparte entrenamiento e inferencia entre tus GPU',
    fr: 'Bibliothèque PyTorch open source qui répartit entraînement et inférence sur vos GPU',
    ja: '自分のGPUに学習と推論を分散させるオープンソースのPyTorchライブラリ',
    pt: 'Biblioteca PyTorch de código aberto que distribui treino e inferência nas suas GPUs',
    ar: 'مكتبة PyTorch مفتوحة المصدر توزع التدريب والاستدلال على وحدات GPU لديك',
    zh: '开源 PyTorch 库，把训练和推理分摊到自有 GPU 上',
    ko: '자체 GPU에 학습과 추론을 분산하는 오픈소스 PyTorch 라이브러리',
  },
  reviewSlug: 'deepspeed-review',
  verdict: 'Suits people who write their own PyTorch training code and have outgrown one GPU; set up PyTorch and a CUDA or ROCm compiler first.',
}
