// Local AI App Directory — LichtFeld Studio (layer: 3D Gaussian Splatting workstation)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from lichtfeld.io, portal.lichtfeld.io (home, terms, privacy) and github.com/MrNeRF/LichtFeld-Studio
// (README, release v0.5.5, model releases, wiki FAQ, build docs). No hands-on test. No compare segment fits 3D reconstruction.
// Price: source free (GPL-3.0); official Windows binaries are paid portal access, "From $30" on the home page (USD, vendor-billed).
// HQ: portal terms name the seller as a sole proprietorship in Basel, Switzerland.
// Last upstream update: 2026-12-23 (release v0.5.5) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lichtfeld-studio',
  name: 'LichtFeld Studio',
  categories: ['3d-generation'],
  interfaces: ['desktop', 'cli'],
  locality: 'local',
  platforms: ['win', 'linux'],
  worksWith: [],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'freemium', // free source build; paid prebuilt Windows binaries
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 4250,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'lichtfeld.io',
  storeLinks: { web: 'https://lichtfeld.io', github: 'https://github.com/MrNeRF/LichtFeld-Studio' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'portal.lichtfeld.io and wiki FAQ: paid Windows zip, unzip and run the .exe (no installer); Linux and free route: build from source (CUDA, CMake, vcpkg); checked 2026-12-25',
  tagline: {
    en: '3D Gaussian Splatting workstation that trains and edits scenes from photos or video on your own NVIDIA GPU',
    de: 'Arbeitsplatz für 3D Gaussian Splatting: trainiert und bearbeitet Szenen aus Fotos oder Video auf der eigenen NVIDIA-GPU',
    fr: 'Atelier de 3D Gaussian Splatting qui entraîne et retouche des scènes issues de photos ou vidéos sur votre GPU NVIDIA',
    ja: '写真や動画のシーンを手元のNVIDIA GPUで学習・編集する3D Gaussian Splattingの作業環境',
    zh: '在自己的 NVIDIA 显卡上由照片或视频训练并编辑场景的 3D Gaussian Splatting 工作站',
    es: 'Estación de 3D Gaussian Splatting que entrena y edita escenas de fotos o vídeo en tu GPU NVIDIA',
    pt: 'Estação de 3D Gaussian Splatting que treina e edita cenas de fotos ou vídeo na sua GPU NVIDIA',
    ar: 'محطة عمل 3D Gaussian Splatting تدرّب مشاهد من الصور أو الفيديو وتحررها على بطاقة NVIDIA لديك',
    ko: '사진·영상 장면을 내 NVIDIA GPU에서 학습하고 편집하는 3D Gaussian Splatting 작업 환경',
  },
  reviewSlug: 'lichtfeld-studio-review',
  hqCountry: 'CH',
  hqCountrySource: 'https://portal.lichtfeld.io/terms/',
  pqReview: { date: '2026-12-25', version: '0.5.5', versionSourceUrl: 'https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5' },
  verdict: 'For NVIDIA owners who want to train and clean up Gaussian splats locally; free only if you build from source, and not for Mac, AMD or Intel graphics.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5',
}
