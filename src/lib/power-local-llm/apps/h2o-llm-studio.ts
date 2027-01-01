// Local AI App Directory — H2O LLM Studio (layer: no-code LLM fine-tuning)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/h2oai/h2o-llmstudio (README, documentation folder, Dockerfile, Makefile, config source;
// Apache-2.0; release v1.15.7 of 2026-12-21; last commit 2026-12-22), docs.h2o.ai/h2o-llmstudio setup guide (128 GB+ system RAM),
// Docker Hub tag API (latest last pushed 2025-09-18; newest version tag v1.15.4). The h2o.ai product URL now shows H2O Cascade, a
// separate commercial successor to H2O Enterprise LLM Studio; this entry is the open-source project, so url = its documentation.
// HQ: h2o.ai/legal/terms-of-use gives 800 W. El Camino Real, Mountain View, CA and California law (privacy policy read first: no address, California law referenced).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'h2o-llm-studio',
  name: 'H2O LLM Studio',
  categories: ['fine-tuning-lora'],
  interfaces: ['web', 'cli'],
  locality: 'local', // trains on the user's own GPU; the default GPT validation metric can call an OpenAI-compatible API (changeable)
  platforms: ['linux', 'win', 'selfhosted'], // setup guide: Ubuntu 16.04+; Windows through WSL2; Docker image
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 128, vramGb: null, cpuOnly: false }, // setup guide: 128 GB+ system RAM and at least one NVIDIA GPU; 24 GB+ GPU memory is a recommendation for larger models, not a minimum
  stars: 5199, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'docs.h2o.ai/h2o-llmstudio',
  storeLinks: {
    web: 'https://docs.h2o.ai/h2o-llmstudio/',
    github: 'https://github.com/h2oai/h2o-llmstudio',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README "Run H2O LLM Studio GUI using Docker": docker run h2oairelease/h2oai-llmstudio-app:latest (needs NVIDIA Container Toolkit); v1.15.7 release has no binary assets; source install is uv + make setup; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://h2o.ai/legal/terms-of-use/',
  tagline: {
    en: 'Free no-code web app for fine-tuning language models on your own NVIDIA hardware; its setup guide asks for 128 GB of system RAM',
    de: 'Kostenlose Web-App zum Fine-Tuning von Sprachmodellen ohne Code auf eigener NVIDIA-Hardware; die Anleitung verlangt 128 GB RAM',
    fr: 'Application web gratuite pour affiner des modèles sans code sur votre matériel NVIDIA ; son guide demande 128 Go de RAM',
    es: 'Aplicación web gratuita para ajustar modelos sin código en tu hardware NVIDIA; su guía pide 128 GB de RAM',
    pt: 'Aplicativo web gratuito para ajustar modelos sem código no seu hardware NVIDIA; o guia pede 128 GB de RAM',
    ja: '自分のNVIDIA環境でコードなしにモデルを調整できる無料Webアプリ。導入ガイドはRAM 128GBを要求します',
    zh: '在自有 NVIDIA 硬件上无代码微调语言模型的免费网页应用；安装指南要求 128GB 内存',
    ar: 'تطبيق ويب مجاني لضبط النماذج دون برمجة على عتاد NVIDIA خاص بك، ويطلب دليل تثبيته 128 GB من الذاكرة',
    ko: '자체 NVIDIA 하드웨어에서 코드 없이 모델을 파인튜닝하는 무료 웹 앱. 설치 가이드는 RAM 128GB를 요구합니다',
  },
  reviewSlug: 'h2o-llm-studio-review',
  pqReview: { date: '2026-12-25', version: 'v1.15.7', versionSourceUrl: 'https://github.com/h2oai/h2o-llmstudio/releases/tag/v1.15.7' },
  // Comparison attributes from the README, FAQ and docs on 2026-12-25; a missing key = not stated there, never false.
  // exportGguf is left out: the documentation describes Hugging Face push and model/adapter download, no GGUF export.
  compare: { loraQlora: true, webUi: true, multiGpu: true, lowVram: true }, // README: LoRA, 8-bit training, DDP on several GPUs; FAQ: 4-bit/8-bit backbone dtype
  verdict: 'Best for teams with a large NVIDIA machine who want form-based fine-tuning and experiment comparison under Apache-2.0; limited by a documented 128 GB RAM minimum, no macOS instructions, a Docker latest image that lags the releases and a default GPT validation metric that uses an OpenAI-compatible API when a key is set.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // last commit on main (release v1.15.7 was 2026-12-21)
  lastUpstreamUpdateSource: 'https://github.com/h2oai/h2o-llmstudio/commits/main',
}
