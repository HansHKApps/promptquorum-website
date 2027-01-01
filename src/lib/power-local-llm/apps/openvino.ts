// Local AI App Directory — OpenVINO by Intel (layer: inference optimization toolkit / runtime)
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge.
// Verified 2026-12-25 against: github.com/openvinotoolkit/openvino (README, releases, commits), docs.openvino.ai (telemetry, system
// requirements, install), pypi.org/project/openvino, Intel Privacy Notice and Terms of Use.
// Last upstream update: 2026-12-25 = substantive commit on master (GPU OpenCL kernels); latest release 2026.5.1 (2026-12-09) -> not stale.
// HQ: Intel Terms of Use name Intel Corporation, Santa Clara, CA, USA.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openvino',
  name: 'OpenVINO',
  categories: ['inference-engines', 'quantization-conversion'],
  interfaces: ['library', 'cli'],
  locality: 'local', // inference on the user's device; anonymous telemetry on by default (docs telemetry page), opt_in_out --opt_out
  platforms: ['mac', 'win', 'linux'], // system requirements page: Windows 10/11, Ubuntu/RHEL/openSUSE, macOS 12.6+ ARM64 (CPU)
  worksWith: ['PyTorch', 'TensorFlow', 'ONNX', 'Hugging Face'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 13933,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'serve'],
  url: 'docs.openvino.ai',
  storeLinks: {
    web: 'https://docs.openvino.ai',
    github: 'https://github.com/openvinotoolkit/openvino',
  },
  installEffort: 'one-command',
  installEvidence: 'README: pip install -U openvino; install guide lists APT, YUM, Conda Forge, Homebrew, Docker and archives; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://www.intel.com/content/www/us/en/legal/terms-of-use.html',
  tagline: {
    en: "Intel's Apache-2.0 toolkit that converts, optimizes and runs AI models on CPUs, Intel GPUs and NPUs; telemetry is on until you opt out",
    de: 'Intels Apache-2.0-Toolkit, das KI-Modelle konvertiert, optimiert und auf CPUs, Intel-GPUs und NPUs ausführt; Telemetrie ist bis zum Opt-out aktiv',
    fr: "Outil Intel (Apache-2.0) qui convertit, optimise et exécute des modèles d'IA sur CPU, GPU Intel et NPU ; télémétrie active par défaut",
    es: 'Kit de Intel (Apache-2.0) que convierte, optimiza y ejecuta modelos de IA en CPU, GPU y NPU de Intel; telemetría activa por defecto',
    pt: 'Kit da Intel (Apache-2.0) que converte, otimiza e executa modelos de IA em CPUs, GPUs e NPUs Intel; telemetria ativa por padrão',
    ja: 'AIモデルを変換・最適化し、CPUやIntelのGPU・NPUで実行するIntelのツール（Apache-2.0）。テレメトリは初期状態で有効',
    zh: 'Intel 的 Apache-2.0 工具包，转换、优化 AI 模型并在 CPU、Intel GPU 和 NPU 上运行；遥测默认开启',
    ar: 'أداة Intel برخصة Apache-2.0 لتحويل نماذج الذكاء الاصطناعي وتحسينها وتشغيلها على CPU وGPU وNPU من Intel؛ القياس عن بُعد مفعّل افتراضيًا',
    ko: 'AI 모델을 변환·최적화해 CPU와 Intel GPU·NPU에서 실행하는 Intel의 Apache-2.0 도구. 원격 측정은 기본으로 켜져 있음',
  },
  reviewSlug: 'openvino-review',
  pqReview: { date: '2026-12-25', version: '2026.5.1', versionSourceUrl: 'https://github.com/openvinotoolkit/openvino/releases/tag/2026.5.1' },
  compare: { cpuInference: true, appleSilicon: true }, // system requirements CPU list includes Apple silicon (GPU/NPU entries are Intel)
  verdict: 'Best for developers deploying local AI on Intel CPUs, GPUs or NPUs; one toolkit for CPU, GPU and NPU; anonymous telemetry is on until you opt out, accelerators need separate drivers, and on Apple silicon only the CPU is listed.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/openvinotoolkit/openvino/commits/master',
}
