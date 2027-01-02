// Local AI App Directory — SD.Next (web interface for local image and video generation)
// Added 2027-01-02 (owner intake). Read 2027-01-02: GitHub vladmandic/sdnext (README, LICENSE.txt, CHANGELOG), project site, launcher releases. Not installed or tested.
// LICENSE.txt is Apache-2.0; the README License section still says MIT. HQ: maintainer profile names two places (Miami and Rijeka) -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sdnext',
  name: 'SD.Next',
  categories: ['image-generation', 'video-generation'],
  interfaces: ['web', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['CUDA', 'ROCm', 'Intel XPU', 'OpenVINO', 'Apple MPS', 'Vulkan', 'Hugging Face'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 7425,
  uses: ['image'],
  url: 'vladmandic.github.io/sdnext',
  storeLinks: { web: 'https://vladmandic.github.io/sdnext/', github: 'https://github.com/vladmandic/sdnext' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2027-01-02: sdnext-launcher release v0.3.1 ships SD.Next-0.3.1.exe and .zip (Windows); Linux and macOS clone the repository and run webui.sh.',
  exposesApi: true,
  compare: { inpainting: true, videoGeneration: true, extensions: true, lowVram: true, apiServer: true },
  menuLanguages: { codes: ['en', 'ar', 'bn', 'de', 'es', 'fr', 'he', 'hi', 'hr', 'id', 'it', 'ja', 'ko', 'nb', 'pl', 'pt', 'ru', 'sr', 'tr', 'ur', 'vi', 'zh'], andMore: true, sourceUrl: 'https://github.com/vladmandic/sdnext/tree/master/ui/locale', readDate: '2027-01-02' },
  smallestLlm: { basis: 'not-applicable', sourceUrl: 'https://github.com/vladmandic/sdnext', readDate: '2027-01-02' },
  verdict: 'Best for image and video generation on non-NVIDIA as well as NVIDIA hardware; limited by a developer-style setup outside Windows and model-dependent hardware needs; not tested by PromptQuorum.',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/vladmandic/sdnext/commits/master',
  tagline: {
    en: 'Web interface for local image and video generation on NVIDIA, AMD, Intel and Apple hardware',
    de: 'Weboberfläche für lokale Bild- und Videogenerierung auf Hardware von NVIDIA, AMD, Intel und Apple',
    fr: 'Interface web pour générer images et vidéos en local sur matériel NVIDIA, AMD, Intel et Apple',
    es: 'Interfaz web para generar imágenes y vídeo en local con hardware NVIDIA, AMD, Intel y Apple',
    pt: 'Interface web para gerar imagens e vídeo no seu PC com hardware NVIDIA, AMD, Intel e Apple',
    ja: 'NVIDIA・AMD・Intel・Appleの手元の環境で画像と動画を生成するWebインターフェース',
    zh: '在 NVIDIA、AMD、Intel 和 Apple 硬件上本地生成图像与视频的网页界面',
    ar: 'واجهة ويب لتوليد الصور والفيديو محليًا على عتاد NVIDIA وAMD وIntel وApple',
    ko: 'NVIDIA·AMD·Intel·Apple 하드웨어에서 이미지와 영상을 로컬로 생성하는 웹 인터페이스',
  },
  addedDate: '2027-01-02',
  status: 'listed',
  reviewSlug: 'sdnext-review',
  lastVerifiedDate: '2027-01-02',
}
