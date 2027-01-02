// Local AI App Directory — SLEAP by the Talmo Lab (layer: multi-animal pose tracking; labeling, training, tracking GUI)
// Added 2026-12-25 at the owner's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: sleap.ai, docs.sleap.ai/latest/installation and /help, github.com/talmolab/sleap (README, LICENSE =
// Clear BSD, sleap/gui/web.py + sleap/prefs.py: GUI usage ping on by default), release v1.6.6 (2026-10-20). Not tested hands-on.
// Last upstream update: 2026-11-10 (commit 52ad6a1 on develop) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sleap',
  name: 'SLEAP',
  categories: ['data-labeling', 'science-research'],
  interfaces: ['desktop', 'cli', 'library'],
  locality: 'local', // training and inference run on your own machine; the GUI sends a usage ping (on by default) to analytics.sleap.ai, without video or labels
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin', // ships its own neural-network backend (sleap-nn, PyTorch); no LLM involved
  license: 'BSD-3-Clause-Clear',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // a CPU build is documented; no minimum RAM/VRAM published
  stars: 633,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'build'],
  url: 'sleap.ai',
  storeLinks: {
    web: 'https://sleap.ai',
    github: 'https://github.com/talmolab/sleap',
  },
  installEffort: 'one-command',
  installEvidence: 'docs.sleap.ai/latest/installation: after installing uv, `uv tool install --python 3.13 "sleap[nn]" --torch-backend auto`; release v1.6.6 lists no installer assets; checked 2026-12-25',
  tagline: {
    en: 'Free open-source multi-animal pose tracking for video: label, train and track on your own computer',
    de: 'Kostenloses Open-Source-Pose-Tracking für mehrere Tiere im Video: beschriften, trainieren und verfolgen auf dem eigenen Rechner',
    fr: 'Suivi de posture multi-animaux open source et gratuit : annoter, entraîner et suivre sur votre propre ordinateur',
    ja: '映像内の複数動物の姿勢を追跡する無料のオープンソース。ラベル付けから学習、追跡まで手元のPCで行う',
    zh: '免费开源的视频多动物姿态追踪：在自己的电脑上标注、训练和追踪',
    es: 'Seguimiento de poses de varios animales en vídeo, gratis y de código abierto: etiqueta, entrena y sigue en tu equipo',
    pt: 'Rastreamento de pose de vários animais em vídeo, gratuito e de código aberto: rotule, treine e rastreie no próprio computador',
    ar: 'تتبّع مجاني مفتوح المصدر لوضعيات عدة حيوانات في الفيديو: علّم ودرّب وتتبّع على حاسوبك',
    ko: '영상 속 여러 동물의 자세를 추적하는 무료 오픈소스. 내 컴퓨터에서 라벨링, 학습, 추적',
  },
  reviewSlug: 'sleap-review',
  pqReview: { date: '2026-12-25', version: '1.6.6', versionSourceUrl: 'https://github.com/talmolab/sleap/releases/tag/v1.6.6' },
  // No compare block: compare-schema.ts has no segment for data-labeling or science-research.
  verdict: 'Best for research labs that track animal pose on their own hardware and can install from a terminal; check the usage-data setting (on by default in the source) and the Clear BSD licence, which grants no patent rights. PromptQuorum has not tested accuracy or speed.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, labelVideo: true, pythonLibrary: true, gpuAccel: true, trainOwn: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-29', // latest commit on develop (read 2027-01-01); latest release v1.6.6 on 2026-10-20
  lastUpstreamUpdateSource: 'https://github.com/talmolab/sleap',
  hqCountry: 'US',
  hqCountrySource: 'https://talmolab.org/team/', // Talmo Lab, Salk Institute, La Jolla, California (no privacy policy or imprint on sleap.ai)
}
