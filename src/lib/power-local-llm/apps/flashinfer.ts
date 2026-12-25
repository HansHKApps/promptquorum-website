// Local AI App Directory — FlashInfer (layer: GPU kernel library for LLM inference)
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts read 2026-12-25: flashinfer.ai, README, docs.flashinfer.ai/installation.html, release v0.7.8 (2026-12-16), PyPI, GitHub API.
// Last substantive commit on main 2026-12-23 -> NOT stale. No HQ flag: no privacy policy or impressum found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'flashinfer',
  name: 'FlashInfer',
  categories: ['inference-engines', 'sdks-libraries'],
  interfaces: ['library', 'cli'],
  locality: 'local',
  platforms: ['linux'],
  worksWith: ['PyTorch', 'vLLM', 'SGLang', 'TensorRT-LLM'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 7180,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'flashinfer.ai',
  storeLinks: {
    web: 'https://flashinfer.ai',
    github: 'https://github.com/flashinfer-ai/flashinfer',
  },
  installEffort: 'one-command',
  installEvidence: 'docs.flashinfer.ai/installation.html: pip install flashinfer-python (Linux only, Python 3.11-3.14, CUDA 12.9+); checked 2026-12-25',
  tagline: {
    en: 'Open source GPU kernel library for LLM inference on NVIDIA cards, used by serving engines such as SGLang and vLLM',
    de: 'Open-Source-Bibliothek mit GPU-Kerneln für LLM-Inferenz auf NVIDIA-Karten, genutzt von Engines wie SGLang und vLLM',
    fr: 'Bibliothèque open source de noyaux GPU pour l’inférence LLM sur cartes NVIDIA, utilisée par des moteurs comme SGLang et vLLM',
    ja: 'NVIDIAカードでのLLM推論向けオープンソースGPUカーネル集。SGLangやvLLMなどのエンジンが利用',
    zh: '面向 NVIDIA 显卡大模型推理的开源 GPU 内核库，SGLang、vLLM 等引擎在使用',
    es: 'Biblioteca de código abierto de kernels de GPU para inferencia LLM en tarjetas NVIDIA, usada por motores como SGLang y vLLM',
    pt: 'Biblioteca de código aberto de kernels de GPU para inferência de LLM em placas NVIDIA, usada por motores como SGLang e vLLM',
    ar: 'مكتبة مفتوحة المصدر لأنوية GPU لاستدلال النماذج على بطاقات NVIDIA، تستخدمها محركات مثل SGLang وvLLM',
    ko: 'NVIDIA 카드의 LLM 추론용 오픈소스 GPU 커널 라이브러리. SGLang, vLLM 같은 엔진이 사용',
  },
  reviewSlug: 'flashinfer-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.7.8',
    versionSourceUrl: 'https://github.com/flashinfer-ai/flashinfer/releases/tag/v0.7.8',
  },
  compare: {
    nvidiaGpu: true,
    distributed: true,
  },
  verdict: 'Best for developers of serving engines and kernels on NVIDIA GPUs; limited to Linux, and pre-built kernel wheels must be reinstalled after every upgrade.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/flashinfer-ai/flashinfer/commits/main',
}
