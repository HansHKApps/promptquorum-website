// Local AI App Directory — LTX Desktop by Lightricks (LTX)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no founder badge. Not installed or tested.
// Facts read 2026-12-25: github.com/Lightricks/LTX-Desktop (README, NOTICES.md, docs: setup-and-settings, api-keys-and-privacy, TELEMETRY, remote-lan,
// releases), github.com/Lightricks/LTX-2 (LICENSE-2), ltx.io/ltx-desktop, LTX privacy policy (PDF). www.ltx.video answered 403 and was not retried.
// Last upstream update: 2026-12-24 (release v1.3.5).
// HQ: IL — LTX privacy policy: Lightricks Ltd., Jerusalem, Israel.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ltx-desktop',
  name: 'LTX Desktop',
  categories: ['video-generation'],
  interfaces: ['desktop', 'web'],
  exposesApi: false,
  locality: 'hybrid', // local generation on supported hardware; optional cloud text encoding, prompt enhancement and API video models
  platforms: ['win', 'mac', 'linux'],
  engine: 'builtin',
  worksWith: null,
  license: 'Apache-2.0 (app); model weights under separate LTX terms',
  price: 'free', // app is free; LTX API video generation is paid
  hardware: { ramGb: 32, vramGb: 24, cpuOnly: false, variesByModel: true }, // README recommended figures
  stars: 2580,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'ltx.io/ltx-desktop',
  storeLinks: {
    web: 'https://ltx.io/ltx-desktop',
    github: 'https://github.com/Lightricks/LTX-Desktop',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases ship desktop installers (github.com/Lightricks/LTX-Desktop/releases)',
  hqCountry: 'IL',
  hqCountrySource: 'https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf',
  tagline: {
    en: 'Free desktop app from Lightricks that generates video with LTX models on NVIDIA GPUs or Apple Silicon',
    de: 'Kostenlose Desktop-App von Lightricks für Videos mit LTX-Modellen auf NVIDIA-GPUs oder Apple Silicon',
    fr: 'Application gratuite de Lightricks pour créer des vidéos avec les modèles LTX sur GPU NVIDIA ou Apple Silicon',
    es: 'App gratuita de Lightricks que genera vídeo con modelos LTX en GPU NVIDIA o Apple Silicon',
    pt: 'App gratuito da Lightricks que gera vídeo com modelos LTX em GPU NVIDIA ou Apple Silicon',
    ja: 'NVIDIA GPUやApple SiliconでLTXモデルの動画を生成する、Lightricksの無料デスクトップアプリ',
    zh: 'Lightricks 推出的免费桌面应用，在 NVIDIA 显卡或 Apple Silicon 上用 LTX 模型生成视频',
    ar: 'تطبيق مكتبي مجاني من Lightricks لتوليد الفيديو بنماذج LTX على بطاقات NVIDIA أو Apple Silicon',
    ko: 'NVIDIA GPU나 Apple Silicon에서 LTX 모델로 영상을 만드는 Lightricks의 무료 데스크톱 앱',
  },
  reviewSlug: 'ltx-desktop-review',
  pqReview: { date: '2026-12-25', version: '1.3.5', versionSourceUrl: 'https://github.com/Lightricks/LTX-Desktop/releases' },
  compare: { videoGeneration: true, nodeWorkflow: false },
  verdict: 'Best for video creators with a 24 GB NVIDIA card or a large-memory Apple Silicon Mac; choose the local text encoder if prompts must stay on the machine.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/Lightricks/LTX-Desktop/releases',
}
