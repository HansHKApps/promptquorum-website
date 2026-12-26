// Local AI App Directory — LitGPT by Lightning AI (layer: fine-tuning / training toolkit)
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge.
// Verified 2026-12-25 against: github.com/Lightning-AI/litgpt (README, releases, commits, pyproject at v0.5.13/v0.5.14, tutorials/deploy.md,
// tutorials/finetune_lora.md, litgpt/deploy/serve.py), LitServe server.py/auth.py, pypi.org/project/litgpt, lightning.ai/legal/privacy.
// Last upstream update: 2026-11-10 = release v0.5.14 / commit "make requests a core dependency" (the 2026-12-09 commit is CI only) -> not stale.
// PyPI still served 0.5.13 (2026-07-03) on 2026-12-25; the GitHub v0.5.14 tag keeps version "0.5.13" in pyproject.toml.
// HQ: privacy policy names Grid.ai, Inc. dba "Lightning AI", New York.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'litgpt',
  name: 'LitGPT',
  categories: ['fine-tuning-lora', 'training-frameworks'],
  interfaces: ['cli', 'library'],
  exposesApi: true, // litgpt serve (LitServe), optional OpenAI-compatible spec
  locality: 'local', // runs on the user's own hardware; weights downloaded from Hugging Face
  platforms: ['mac', 'win', 'linux'], // CI runners ubuntu/macos/windows; bitsandbytes markers for darwin/linux/win32
  worksWith: ['Hugging Face', 'PyTorch', 'LitServe'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 13802,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'serve'],
  url: 'lightning.ai',
  storeLinks: {
    web: 'https://lightning.ai',
    github: 'https://github.com/Lightning-AI/litgpt',
  },
  installEffort: 'one-command',
  installEvidence: "README quick start: pip install 'litgpt[extra]'; releases carry only .whl/.tar.gz assets; checked 2026-12-25",
  hqCountry: 'US',
  hqCountrySource: 'https://lightning.ai/legal/privacy',
  tagline: {
    en: 'Apache-2.0 command line and Python toolkit to run, fine-tune, pretrain and serve 20+ open LLM families on your own hardware',
    de: 'Kommandozeilen- und Python-Toolkit (Apache-2.0), um über 20 offene LLM-Familien auf eigener Hardware auszuführen, zu trainieren und bereitzustellen',
    fr: 'Outil en ligne de commande et Python (Apache-2.0) pour exécuter, affiner et servir plus de 20 familles de LLM ouverts sur votre matériel',
    es: 'Kit de línea de comandos y Python (Apache-2.0) para ejecutar, ajustar y servir más de 20 familias de LLM abiertos en tu hardware',
    pt: 'Kit de linha de comando e Python (Apache-2.0) para rodar, ajustar e servir mais de 20 famílias de LLMs abertos no seu hardware',
    ja: '20以上の公開LLM系列を手元で実行・ファインチューニング・配信できる、Apache-2.0のコマンドライン兼Pythonツール',
    zh: '在自有硬件上运行、微调、预训练和部署 20 多个开放大模型系列的命令行与 Python 工具包（Apache-2.0）',
    ar: 'أداة سطر أوامر وPython برخصة Apache-2.0 لتشغيل أكثر من 20 عائلة من نماذج LLM المفتوحة وضبطها وتقديمها على عتادك',
    ko: '20개 이상의 공개 LLM 계열을 내 하드웨어에서 실행·파인튜닝·서비스하는 Apache-2.0 명령줄 및 Python 도구',
  },
  reviewSlug: 'litgpt-review',
  pqReview: { date: '2026-12-25', version: '0.5.14', versionSourceUrl: 'https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14' },
  compare: { loraQlora: true, multiGpu: true, lowVram: true, cliTool: true, pythonLibrary: true }, // README: LoRA/QLoRA, FSDP multi-GPU, 4-bit/8-bit quantization and low-memory GPUs
  verdict: 'Best for developers who want readable model code and one command line from download to serving; limited by a server that asks for no API key by default and a PyPI release behind the newest GitHub release.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-10',
  lastUpstreamUpdateSource: 'https://github.com/Lightning-AI/litgpt/releases/tag/v0.5.14',
}
