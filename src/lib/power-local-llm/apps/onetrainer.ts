// Local AI App Directory — OneTrainer (layer: training tool for image and video diffusion models: LoRA, full fine-tuning, embeddings)
// Added 2026-12-21 from the owner's list (not hands-on tested). Facts read 2026-12-21 from github.com/Nerogar/OneTrainer (README, docs/, pyproject.toml,
// lib.include.sh, modules/ui source, GitHub API: repo, releases, commits) and the project wiki (Getting Started, F.A.Q., Cloud Training, Model Support Overview).
// local: training runs on your own GPU/CPU. The Cloud tab (Runpod or a remote Linux server) is optional and off by default; base models can be downloaded from Hugging Face.
// No numbered releases (GitHub Releases is empty; the tags "pre-flux2"/"pre-upgrade" are not versions), so no pqReview.version.
// HQ flag unset: no website, privacy policy, imprint or terms found; the maintainer's GitHub profile names no location.
// Last upstream update 2026-12-23 (newest commit on master, read 2027-01-01). Stale warning OFF.
// Install: git clone, then install.bat / install.sh (terminal-setup).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'onetrainer',
  name: 'OneTrainer',
  categories: ['lora-image-training', 'fine-tuning-lora'],
  interfaces: ['desktop', 'cli'], // README "Usage": GUI mode (Qt, PySide6) and CLI mode
  locality: 'local',
  platforms: ['win', 'linux', 'mac'], // README: install.bat (Windows), install.sh (Linux and Mac); pyproject.toml lists osx-arm64 (macOS 26) only for Mac
  worksWith: ['Hugging Face', 'TensorBoard', 'Runpod', 'ComfyUI'], // README, wiki Cloud Training and Model Support Overview
  engine: 'builtin',
  license: 'AGPL-3.0', // GitHub API spdx_id and LICENSE.txt
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // wiki F.A.Q.: SD1.5 LoRA at 512 from 6 GB VRAM, most things 10-12 GB; pyproject.toml also defines a CPU environment
  stars: 3294, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['image', 'build'],
  url: 'github.com/Nerogar/OneTrainer',
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-21: GitHub Releases is empty. README "Installation": git clone the repository, then run install.bat (Windows) or install.sh (Linux, Mac); manual route uses pixi.',
  tagline: {
    en: 'Open-source trainer for image and video diffusion models on your own GPU: LoRA, full fine-tuning and embeddings, with a desktop interface and a command line',
    de: 'Quelloffenes Trainingsprogramm für Bild- und Video-Diffusionsmodelle auf der eigenen GPU: LoRA, komplettes Fine-Tuning und Embeddings, mit Desktop-Oberfläche und Kommandozeile',
    fr: 'Outil libre pour entraîner des modèles de diffusion d’images et de vidéos sur votre GPU : LoRA, fine-tuning complet et embeddings, avec interface de bureau et ligne de commande',
    ja: '画像・動画の拡散モデルを自分のGPUで学習するオープンソースツール。LoRA、フルファインチューニング、エンベディングに対応し、デスクトップ画面とコマンドラインで使えます',
    zh: '在自己的 GPU 上训练图像和视频扩散模型的开源工具：支持 LoRA、完整微调和嵌入，提供桌面界面和命令行',
    es: 'Entrenador de código abierto para modelos de difusión de imagen y vídeo en tu propia GPU: LoRA, ajuste fino completo y embeddings, con interfaz de escritorio y línea de comandos',
    pt: 'Treinador de código aberto para modelos de difusão de imagem e vídeo na sua própria GPU: LoRA, fine-tuning completo e embeddings, com interface de desktop e linha de comando',
    ar: 'أداة مفتوحة المصدر لتدريب نماذج الانتشار للصور والفيديو على بطاقتك الرسومية: LoRA وضبط دقيق كامل وتضمينات، بواجهة سطح مكتب وسطر أوامر',
    ko: '내 GPU에서 이미지·영상 확산 모델을 학습하는 오픈소스 도구. LoRA, 전체 파인튜닝, 임베딩을 지원하며 데스크톱 화면과 명령줄로 사용합니다',
  },
  reviewSlug: 'onetrainer-review',
  // Comparison (fine-tuning segment), verified 2026-12-21: LoRA (README), low-VRAM RAM offloading (docs/RamOffloading.md), multi-GPU setting (modules/ui/GeneralTabController.py). Web UI and GGUF export not stated.
  compare: { loraQlora: true, lowVram: true, multiGpu: true },
  verdict: 'Best for people who want to train image or video LoRAs, embeddings or full fine-tunes on their own GPU with a desktop interface; limited by a clone-and-script setup, no numbered releases, VRAM needs that rise quickly with the model, and by PromptQuorum not having tested any training run.',
  lastVerifiedDate: '2026-12-21',
  lastUpstreamUpdate: '2026-12-23', // newest commit on master 2026-12-23T08:09Z (GitHub API, read 2027-01-01); no releases
  lastUpstreamUpdateSource: 'https://github.com/Nerogar/OneTrainer/commits/master',
}
