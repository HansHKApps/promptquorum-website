// Local AI App Directory — Lightning Pose (layer: animal pose estimation, labeling and training on your own machine)
// Added 2026-12-25 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: GitHub repositories paninski-lab/lightning-pose and lightning-pose-app (README, docs, app source, changelog, issues),
// lightning-pose.readthedocs.io, PyPI, the Hugging Face model card of mightymouse-v14-base.
// Notes:
// - Code MIT; pre-trained Mighty Mouse weights CC BY-NC 4.0. App adds Umami analytics unless DO_NOT_TRACK=1.
// - HQ country US: the project's GitHub organisation (Liam Paninski's Lab at Columbia University) gives New York, NY. No privacy policy or imprint found.
// - No compare block: the directory has no data-labeling or science comparison segment (compare-schema.ts).
// - Version 2.5.2 (GitHub release and PyPI, 2026-12-22); app lightning-pose-app 2.5.0.2 (2026-12-18). NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lightning-pose',
  name: 'Lightning Pose',
  categories: ['science-research', 'data-labeling'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'local',
  platforms: ['linux', 'win', 'mac'], // all features on Linux/WSL2; macOS CPU only; native Windows with limits
  worksWith: null,
  engine: 'builtin', // trains and runs its own pose models
  license: 'MIT', // code; pre-trained Mighty Mouse weights are CC BY-NC 4.0
  price: 'free',
  hardware: { ramGb: null, vramGb: 8, cpuOnly: true }, // FAQ: GPU with at least 8 GB recommended; CPU works with limits (OS support page)
  stars: 325,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'image'],
  url: 'lightning-pose.readthedocs.io',
  storeLinks: {
    github: 'https://github.com/paninski-lab/lightning-pose',
    web: 'https://lightning-pose.readthedocs.io/en/latest/',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Installation guide read 2026-12-25: install FFmpeg, check the NVIDIA driver, create a conda environment, then `pip install lightning-pose lightning-pose-app`; native Windows also needs a CUDA build of PyTorch. GitHub release v2.5.2 carries no assets.',
  tagline: {
    en: 'Open-source animal pose estimation with a browser app for labeling, training and inference on your own GPU',
    de: 'Open-Source-Posenschätzung für Tiere mit Browser-App zum Labeln, Trainieren und Auswerten auf der eigenen GPU',
    fr: "Estimation de pose animale open source avec application web pour annoter, entraîner et inférer sur votre propre GPU",
    ja: '自分のGPUでラベル付け・学習・推論ができるブラウザアプリ付きの、オープンソース動物姿勢推定',
    zh: '开源动物姿态估计工具，带浏览器应用，可在自己的 GPU 上标注、训练和推理',
    es: 'Estimación de pose animal de código abierto con app en el navegador para etiquetar, entrenar e inferir en tu propia GPU',
    pt: 'Estimativa de pose animal de código aberto com app no navegador para rotular, treinar e inferir na sua própria GPU',
    ar: 'أداة مفتوحة المصدر لتقدير وضعية الحيوان مع تطبيق في المتصفح للوسم والتدريب والاستدلال على وحدة GPU لديك',
    ko: '자신의 GPU에서 라벨링·학습·추론하는 브라우저 앱을 갖춘 오픈소스 동물 자세 추정 도구',
  },
  reviewSlug: 'lightning-pose-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.5.2',
    versionSourceUrl: 'https://github.com/paninski-lab/lightning-pose/releases/tag/v2.5.2',
  },
  verdict: 'Best for research labs that track animal keypoints in video and have an NVIDIA GPU on Linux or WSL2; limited on macOS and native Windows, the pre-trained mouse model is non-commercial, and the app uses web analytics unless you opt out.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { labelVideo: true, pythonLibrary: true, gpuAccel: true, trainOwn: true, pretrained: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // release v2.5.2 and last commits, GitHub API, 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/paninski-lab/lightning-pose/releases/tag/v2.5.2',
}
