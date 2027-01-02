// Local AI App Directory — IA Locale Facile Studio: local image, video, audio and chat studio for Windows (layer: image/video generation)
// Added 2027-01-01. Facts read 2027-01-01 from the GitHub repository gm59110-blip/ia-locale-facile-studio (README, CHANGELOG, usage licence,
// privacy and sales terms in docs/, release v1.3.9 published 2026-12-26) and www.ia-locale-facile.fr. The repository holds no source code:
// the app ships as a ZIP under the maker's own usage licence (docs/LICENCE-UTILISATEUR.md), so it is proprietary. First release 2026-11-20. No hands-on testing.
// HQ FR: mentions legales and sales terms give a micro-enterprise in La Madeleine, France.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ia-locale-facile-studio',
  name: 'IA Locale Facile Studio',
  categories: ['image-generation', 'video-generation', 'one-click-installers'],
  interfaces: ['desktop'],
  locality: 'local', // generation and chat on the PC; network for installation, model downloads, update, catalogue and licence checks, optional sharing
  platforms: ['win'], // Windows 10/11 64-bit; NVIDIA or Intel Arc; AMD not supported
  worksWith: ['ComfyUI', 'llama.cpp', 'Hugging Face', 'Civitai'],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'freemium', // Premium EUR 19.99 until 2027-01-04, then EUR 29.99, one time, one PC
  hardware: { ramGb: 16, vramGb: 6, cpuOnly: false }, // README: 6 GB VRAM minimum, 16 GB RAM, 40 GB disk
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['image', 'chat', 'audio'],
  url: 'www.ia-locale-facile.fr',
  storeLinks: {
    github: 'https://github.com/gm59110-blip/ia-locale-facile-studio',
    web: 'https://www.ia-locale-facile.fr/ia-locale-facile-studio',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.3.9 (2026-12-26): IA-Locale-Facile-Studio.zip (5.6 MB) plus SHA-256 file; unzip and double-click Demarrer.cmd, the app then installs its own Python, engine and models; checked 2027-01-01',
  tagline: {
    en: "Windows studio for local images, video, audio and chat on ComfyUI and llama.cpp, with a free edition and a one-time Premium licence",
    de: "Windows-Studio für lokale Bilder, Videos, Audio und Chat auf ComfyUI und llama.cpp, mit Gratis-Ausgabe und Premium als Einmallizenz",
    fr: "Studio Windows d’images, vidéos, audio et chat en local sur ComfyUI et llama.cpp, avec édition gratuite et Premium à paiement unique",
    ja: "ComfyUIとllama.cppで画像・動画・音声・チャットをPC内で作る、無料版と買い切りPremiumのあるWindowsアプリ",
    zh: "基于 ComfyUI 与 llama.cpp 的 Windows 本地图像、视频、音频和聊天工具，有免费版和一次性 Premium 授权",
    es: "Estudio para Windows de imagen, vídeo, audio y chat en local sobre ComfyUI y llama.cpp, con edición gratuita y Premium de pago único",
    pt: "Estúdio para Windows de imagem, vídeo, áudio e chat locais sobre ComfyUI e llama.cpp, com edição grátis e Premium de pagamento único",
    ar: "استوديو Windows للصور والفيديو والصوت والمحادثة محلياً على ComfyUI وllama.cpp بإصدار مجاني وترخيص Premium بدفعة واحدة",
    ko: "ComfyUI와 llama.cpp로 이미지·영상·오디오·채팅을 PC에서 처리하는 Windows 스튜디오. 무료판과 1회 결제 Premium 제공",
  },
  reviewSlug: 'ia-locale-facile-studio-review',
  compare: { videoGeneration: true, inpainting: true, nodeWorkflow: false }, // README/CHANGELOG 2027-01-01: Wan 2.2 video; painted-area editing; "no nodes to connect"
  pqReview: { date: '2027-01-01', version: '1.3.9', versionSourceUrl: 'https://github.com/gm59110-blip/ia-locale-facile-studio/releases/tag/v1.3.9' },
  verdict: 'Best for Windows users with an NVIDIA or Intel Arc card who want images, video, audio and chat in one local app without node graphs; it is very new, closed source, maintained by one person and not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  hqCountry: 'FR',
  hqCountrySource: 'https://www.ia-locale-facile.fr/mentions-legales',
  lastUpstreamUpdate: '2026-12-26', // release v1.3.9
  lastUpstreamUpdateSource: 'https://github.com/gm59110-blip/ia-locale-facile-studio/releases/tag/v1.3.9',
  menuLanguages: { codes: ['fr', 'en', 'de', 'es'], sourceUrl: 'https://github.com/gm59110-blip/ia-locale-facile-studio#readme', readDate: '2027-01-01' },
  smallestLlm: { basis: 'smallest-named', model: 'Ministral 3 3B', paramSize: '3B', sourceUrl: 'https://github.com/gm59110-blip/ia-locale-facile-studio/blob/main/CHANGELOG.md', readDate: '2027-01-01' },
}
