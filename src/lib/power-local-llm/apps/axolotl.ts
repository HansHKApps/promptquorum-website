// Local AI App Directory — Axolotl by axolotl-ai-cloud (layer: config-driven fine-tuning and post-training)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against docs.axolotl.ai (installation, telemetry, airgapped), axolotl-ai-cloud/axolotl (README, release v0.22.0).
// Last upstream update: commit 2026-12-23 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'axolotl',
  name: 'Axolotl',
  categories: ['fine-tuning-lora', 'training-frameworks'],
  interfaces: ['cli', 'library'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'], // macOS: source install listed, requirements name no Apple GPU; Windows: WSL2 or Docker
  worksWith: ['Hugging Face', 'llama.cpp', 'Ollama'], // GGUF export
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 12825, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'docs.axolotl.ai',
  storeLinks: {
    web: 'https://docs.axolotl.ai',
    github: 'https://github.com/axolotl-ai-cloud/axolotl',
  },
  installEffort: 'one-command',
  installOn: ['linux', 'win'],
  installEvidence: 'Installation docs: docker run axolotlai/axolotl:main-latest, or uv pip install after PyTorch; checked 2026-12-25',
  // No HQ flag: no privacy policy, terms or imprint found on axolotl.ai.
  pqReview: { date: '2026-12-25', version: '0.22.0', versionSourceUrl: 'https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0' },
  // Comparison attributes: docs and README, 2026-12-25; a missing key = not stated, never false.
  compare: { loraQlora: true, multiGpu: true, exportGguf: true, lowVram: true, cliTool: true, pythonLibrary: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/axolotl-ai-cloud/axolotl/commits/main',
  tagline: {
    en: "Fine-tune and post-train models on your own GPUs from a YAML file; telemetry is on by default",
    de: "Modelle per YAML-Datei auf eigenen GPUs nachtrainieren; Telemetrie ist ab Werk aktiv",
    es: "Ajusta modelos en tus propias GPU desde un YAML; la telemetría viene activada",
    fr: "Affinez des modèles sur vos GPU via un fichier YAML ; télémétrie activée par défaut",
    ja: "YAMLファイルで自分のGPU上のモデルを追加学習。テレメトリは既定で有効",
    pt: "Ajuste modelos nas suas GPUs a partir de um YAML; telemetria ligada por padrão",
    ar: "ضبط النماذج على وحدات GPU لديك عبر ملف YAML، مع قياس مفعّل افتراضياً",
    zh: "用 YAML 文件在自有 GPU 上微调模型；遥测默认开启",
    ko: "YAML 파일로 자체 GPU에서 모델을 미세 조정, 원격 측정은 기본 켜짐",
  },
  reviewSlug: 'axolotl-review',
  verdict: "Suits configuration-driven fine-tuning on your own GPUs from the command line; decide about the default-on telemetry before the first run.",
}
