// Local AI App Directory — CTranslate2 (layer: inference engine library)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/OpenNMT/CTranslate2 (README, LICENSE: MIT, copyright SYSTRAN and The OpenNMT Authors,
// docs/installation.md, releases, commits), opennmt.net/CTranslate2 and pypi.org/project/ctranslate2.
// Last upstream update: release v4.9.5 and default-branch commits, 2026-12-24 -> NOT stale.
// Re-checked 2027-01-01 (GitHub API, README, docs): release 4.9.5 still latest, last commit 2026-12-30.
// HQ: opennmt.net has no privacy policy or impressum; left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ctranslate2',
  name: 'CTranslate2',
  categories: ['inference-engines'],
  interfaces: ['library'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'library',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // hardware support page: x86-64 (SSE 4.1) and ARM64 CPUs; memory depends on the model
  stars: 4823, // GitHub API 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'opennmt.net/CTranslate2',
  storeLinks: {
    web: 'https://opennmt.net/CTranslate2',
    github: 'https://github.com/OpenNMT/CTranslate2',
  },
  installEffort: 'one-command',
  installEvidence: 'README and installation page: pip install ctranslate2 (wheels for Linux, macOS, Windows on PyPI, 4.9.5); checked 2026-12-25 (not installed or run)',
  tagline: {
    en: 'MIT-licensed C++ and Python engine that runs converted Transformer models on CPU or GPU; on Apple Silicon the Metal GPU is experimental and must be selected',
    de: 'C++- und Python-Engine unter MIT-Lizenz für konvertierte Transformer-Modelle auf CPU oder GPU; auf Apple Silicon ist die Metal-GPU experimentell und muss gewählt werden',
    fr: 'Moteur C++ et Python sous licence MIT pour modèles Transformer convertis sur CPU ou GPU ; sur Apple Silicon, le GPU Metal est expérimental et doit être sélectionné',
    ja: '変換済みTransformerモデルをCPUやGPUで実行するMITライセンスのC++/Pythonエンジン。Apple SiliconのMetal GPUは実験的で指定が必要',
    zh: 'MIT 许可的 C++ 与 Python 引擎，在 CPU 或 GPU 上运行转换后的 Transformer 模型；Apple Silicon 上的 Metal GPU 为实验功能，需手动指定',
    es: 'Motor C++ y Python con licencia MIT para modelos Transformer convertidos en CPU o GPU; en Apple Silicon la GPU Metal es experimental y hay que seleccionarla',
    pt: 'Motor C++ e Python com licença MIT para modelos Transformer convertidos em CPU ou GPU; no Apple Silicon a GPU Metal é experimental e precisa ser selecionada',
    ar: 'محرك C++ وPython برخصة MIT يشغّل نماذج Transformer المحوَّلة على CPU أو GPU؛ ومعالج Metal في Apple Silicon تجريبي ويجب تحديده',
    ko: '변환한 Transformer 모델을 CPU나 GPU에서 실행하는 MIT 라이선스 C++/Python 엔진. Apple Silicon의 Metal GPU는 실험 기능이라 지정이 필요',
  },
  reviewSlug: 'ctranslate2-review',
  pqReview: { date: '2027-01-01', version: '4.9.5', versionSourceUrl: 'https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5' },
  // amdGpu: prebuilt ROCm wheels on the release page; nvidiaGpu: CUDA 12.x wheels; distributed: tensor/data parallelism docs.
  // openaiApi unset: no server in the library (the README links a separate project). appleSilicon unset: MPS backend is experimental.
  compare: { nvidiaGpu: true, amdGpu: true, cpuInference: true, distributed: true },
  verdict: 'Best for developers who embed a supported Transformer model in their own Python or C++ program; it needs model conversion, ships no API server, and on Apple Silicon the GPU backend is experimental and opt-in. Not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/OpenNMT/CTranslate2/commits/master',
}
