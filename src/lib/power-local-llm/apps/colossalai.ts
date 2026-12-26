// Local AI App Directory — Colossal-AI by HPC-AI Technology (layer: parallel training and inference system)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against hpcaitech/ColossalAI (README, release v0.6.0, commits) and colossalai.org.
// Last upstream update: merged code change 2026-12-23 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'colossalai',
  name: 'Colossal-AI',
  categories: ['training-frameworks'],
  interfaces: ['library', 'cli'],
  locality: 'local',
  platforms: ['linux'], // README: "only Linux is supported for now"
  worksWith: ['Hugging Face'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 41426, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'colossalai.org',
  storeLinks: {
    web: 'https://colossalai.org',
    github: 'https://github.com/hpcaitech/ColossalAI',
  },
  installEffort: 'one-command',
  installEvidence: 'README: pip install colossalai (Linux only) or docker pull hpcaitech/colossalai:0.6.0; checked 2026-12-25',
  // No HQ flag: no privacy policy, terms or imprint found on colossalai.org.
  pqReview: { date: '2026-12-25', version: '0.6.0', versionSourceUrl: 'https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0' },
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, multiGpu: true, modelParallel: true, pythonLibrary: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/hpcaitech/ColossalAI/commits/main',
  tagline: {
    en: 'Open-source system for parallel training and inference of large models on your own Linux GPUs',
    de: 'Open-Source-System für paralleles Training und Inferenz großer Modelle auf eigenen Linux-GPUs',
    es: 'Sistema abierto para entrenar e inferir en paralelo modelos grandes en tus GPU con Linux',
    fr: 'Système open source d’entraînement et d’inférence parallèles sur vos GPU Linux',
    ja: '自分のLinux GPUで大規模モデルを並列に学習・推論するオープンソースシステム',
    pt: 'Sistema de código aberto para treino e inferência em paralelo nas suas GPUs Linux',
    ar: 'نظام مفتوح المصدر للتدريب والاستدلال المتوازي للنماذج الكبيرة على وحدات GPU بنظام لينكس',
    zh: '在自有 Linux GPU 上并行训练与推理大模型的开源系统',
    ko: '자체 Linux GPU에서 대형 모델을 병렬 학습·추론하는 오픈소스 시스템',
  },
  reviewSlug: 'colossalai-review',
  verdict: 'Suits Linux teams that need several parallelism strategies and can give its pinned versions a separate environment.',
}
