// Local AI App Directory — AReno (layer: single-node LLM post-training toolkit: RL, SFT/DPO, serving)
// Added 2027-01-02 (owner's intake list). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-02 from the inclusionAI/AReno README, docs (installation, mlx, rsi, usage-stats, inference),
// pyproject.toml and release v0.13.0. Usage statistics are reported by default (ARENO_USAGE_STATS=0 disables).
// No HQ flag: the project pages name Ant Group's ASystem team but no country. Native Windows unsupported (WSL2 only).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'areno',
  name: 'AReno',
  categories: ['training-frameworks', 'fine-tuning-lora'],
  interfaces: ['cli', 'library'],
  exposesApi: true, // `areno serve`: OpenAI-compatible /v1/chat/completions
  locality: 'local',
  platforms: ['linux', 'mac'],
  worksWith: ['PyTorch', 'MLX', 'Hugging Face'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 538, // GitHub API 2027-01-02
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['build', 'serve'],
  url: 'asystem-ai.io/docs/areno/',
  storeLinks: {
    web: 'https://asystem-ai.io/docs/areno/',
    github: 'https://github.com/inclusionAI/AReno',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Installation docs: git clone plus scripts/install.sh on Linux/WSL2 (needs CUDA PyTorch 2.6+), pip source install on Apple Silicon; also a Docker image; checked 2027-01-02 (not run).',
  tagline: {
    en: 'Open-source toolkit for RL, SFT and DPO training and serving of LLMs on one NVIDIA GPU machine or an Apple Silicon Mac',
    de: 'Quelloffenes Toolkit für RL-, SFT- und DPO-Training und Serving von LLMs auf einem NVIDIA-Rechner oder Apple-Silicon-Mac',
    fr: 'Boîte à outils open source pour entraîner (RL, SFT, DPO) et servir des LLM sur une machine NVIDIA ou un Mac Apple Silicon',
    ja: 'NVIDIA GPU搭載機かApple Silicon Macの1台で、LLMのRL・SFT・DPO学習と推論配信を行うオープンソースツール',
    zh: '开源工具包：在一台 NVIDIA GPU 机器或 Apple Silicon Mac 上对 LLM 做 RL、SFT、DPO 训练与部署',
    es: 'Herramientas de código abierto para entrenar (RL, SFT, DPO) y servir LLM en un equipo NVIDIA o un Mac con Apple Silicon',
    pt: 'Kit de código aberto para treinar (RL, SFT, DPO) e servir LLMs em uma máquina NVIDIA ou em um Mac com Apple Silicon',
    ar: 'أدوات مفتوحة المصدر لتدريب النماذج (RL وSFT وDPO) وتقديمها على جهاز NVIDIA واحد أو Mac بمعالج Apple Silicon',
    ko: 'NVIDIA GPU 한 대 또는 Apple Silicon Mac에서 LLM의 RL·SFT·DPO 학습과 서빙을 하는 오픈소스 도구',
  },
  reviewSlug: 'areno-review',
  compare: {
    multiGpu: true, // CLI world-size / backend topology (CUDA path)
    modelParallel: true, // tensor parallelism (--tp-size), CUDA path
    pythonLibrary: true,
    webUi: true, // dashboard
    cliTool: true,
    noCode: false,
    loraQlora: true, // native LoRA, NF4 QLoRA
  },
  pqReview: { date: '2027-01-02', version: '0.13.0', versionSourceUrl: 'https://github.com/inclusionAI/AReno/releases/tag/v0.13.0' },
  verdict: 'Fits developers and researchers who want RL post-training on one machine; it is developer tooling marked alpha, reports usage statistics by default, and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'smallest-named', model: 'Qwen3-0.6B', paramSize: '0.6B', sourceUrl: 'https://github.com/inclusionAI/AReno', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-30', // commits on main, 2026-12-30
  lastUpstreamUpdateSource: 'https://github.com/inclusionAI/AReno/commits/main',
}
