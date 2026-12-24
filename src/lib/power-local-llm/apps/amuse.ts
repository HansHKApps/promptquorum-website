// Local AI App Directory — Amuse (layer: image; also video, audio and text studios in the same Windows app)
// Added 2026-12-23 from the owner's request (not hands-on tested). Review: amuse-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-23: amuse-ai.com (home, FAQ, hardware, footer; the page header still showed v4.0.0 and 674 stars while GitHub was ahead), github.com/saddam213/AmuseAI
// (README, LICENSE Apache-2.0, AMUSELICENSE "Amuse License Version 2.0", GitHub API: not archived, last push 2026-12-19), GitHub releases v4.0.0 to v4.4.0, docs (installation, first-run,
// settings, tool-calls, getting-started/ryzen-ai-npu), tensorstack.ai (names Amuse as its "reference app"). No separate privacy policy or terms page exists; AMUSELICENSE is the only legal text.
// Notes:
// - This entry covers the current Apache-2.0 / v4 line published from the GitHub repo saddam213/AmuseAI (v4.0.0 on 2026-11-27, v4.4.0 on 2026-12-19). Older 2.x/3.x builds that AMD blog posts
//   described (search results only, AMD pages not fetched) are not covered and not claimed about.
// - Maker as the sources state it: the site names no company or person ("Built on TensorStack"); the repo is under the GitHub user account saddam213; AMUSELICENSE names "TensorStack Limited" as
//   copyright holder, "The Developer" as licensor (contact sa_ddam213@live.com) and New Zealand law as governing law. The site does not describe Amuse as an AMD product.
// - Local/cloud (maker statements, attributed in the review): the site says generation "runs entirely on your PC", prompts, images, recordings and documents stay on the PC, internet only for model/backend/update
//   downloads and optional online tools such as web search; docs: tools that call online services ask first (External Access) unless the user enables them. Label: local.
// - Licence: source Apache-2.0; compiled releases under the Amuse 2.0 License (no redistribution/bundling, no use of Amuse itself in advertising without permission; generated content is the user's,
//   models carry their own licences, user responsible for model licences and for checking generated content). Price: free.
// - Hardware (maker): Windows 10 1809+ or Windows 11, 64-bit; any Vulkan GPU minimum; NVIDIA CUDA 13 (driver 580.65+) / CUDA 12 / Vulkan; AMD ROCm on newer Radeon / Vulkan ("support varies by GPU and driver");
//   Intel Vulkan; 8 GB VRAM for smaller image models, 16 GB+ recommended for video; 20 GB free disk minimum, 100 GB+ recommended. Ryzen AI XDNA 2 NPU (driver 32.0.203.311+): chat and transcription since
//   v4.3.0, image/music/video since v4.4.0, image/music/video only tested on Ryzen AI Max+ 395 per the maker.
// - Release assets v4.4.0: Amuse_v4.4.0.exe (installer, about 400 MB per the site) and Amuse_v4.4.0.zip (portable). Windows only ("Not currently" for macOS/Linux, site FAQ).
// - HQ: AMUSELICENSE section 9 "governed by ... the laws of New Zealand" -> NZ (owner rule 2026-11-15: governing law counts). Source URL = the licence file.
// Last upstream update: 2026-12-19 (GitHub release v4.4.0 published 2026-12-19 22:36 UTC; last push 2026-12-19 22:47 UTC) -> NOT stale (3-month rule). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'amuse',
  name: 'Amuse',
  categories: ['image-generation', 'video-generation'],
  interfaces: ['desktop'],
  locality: 'local', // generation runs on the user's GPU or Ryzen AI NPU per the maker; internet only for downloads, update checks and optional online tools that ask first
  platforms: ['win'], // Windows 10 (1809+) and 11, 64-bit; no macOS or Linux build (site FAQ)
  worksWith: ['FLUX', 'Qwen-Image', 'Wan', 'Stable Diffusion', 'ACE-Step', 'Qwen', 'Gemma', 'MCP servers'],
  engine: 'builtin', // downloads its own native backends (stable-diffusion.cpp, llama.cpp, audio.cpp, ONNX Runtime, FastFlowLM for the NPU) and models inside the app
  license: 'Apache 2.0 source; compiled releases under the Amuse 2.0 License (models carry their own licences)',
  price: 'free',
  hardware: { ramGb: null, vramGb: 8, cpuOnly: false, variesByModel: true }, // maker: 8 GB VRAM for smaller image models, 16 GB or more recommended for video and larger models
  stars: 821, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['image', 'audio', 'chat'],
  url: 'amuse-ai.com',
  storeLinks: {
    web: 'https://amuse-ai.com',
    github: 'https://github.com/saddam213/AmuseAI',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'GitHub release v4.4.0 (2026-12-19) ships Amuse_v4.4.0.exe (installer, about 400 MB per the site) and Amuse_v4.4.0.zip (portable); README install steps: run the installer, pick a model folder, let Amuse install the backends for your hardware, download a model on the Models page. Windows only. Checked 2026-12-23.',
  hqCountry: 'NZ',
  hqCountrySource: 'https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE', // section 9: the licence is governed by the laws of New Zealand; copyright holder named as TensorStack Limited
  mcpSupport: true, // README: MCP servers, local or remote, can be added to the text studio (client side)
  // Comparison attributes (image-video-generation segment) from the maker's README and site, verified 2026-12-23: inpainting and outpainting, text/image/video-to-video generation, memory modes and
  // lower-precision quality levels for smaller cards. No node/graph editor, extension system or local API server is stated, so those keys are omitted (never false).
  compare: { inpainting: true, videoGeneration: true, lowVram: true },
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/saddam213/AmuseAI/releases/tag/v4.4.0',
  pqReview: { date: '2026-12-23', version: '4.4.0', versionSourceUrl: 'https://github.com/saddam213/AmuseAI/releases' },
  tagline: {
    en: 'Free Windows studio for local AI image, video, music, speech and text generation on NVIDIA, AMD and Intel GPUs or Ryzen AI NPUs, source under Apache 2.0, no account',
    de: 'Kostenloses Windows-Studio für lokale KI-Bild-, Video-, Musik-, Sprach- und Textgenerierung auf NVIDIA-, AMD- und Intel-GPUs oder Ryzen-AI-NPUs, Quellcode unter Apache 2.0, ohne Konto',
    fr: 'Studio Windows gratuit pour générer en local, avec l’IA, images, vidéo, musique, voix et texte sur GPU NVIDIA, AMD et Intel ou NPU Ryzen AI, code source sous Apache 2.0, sans compte',
    ja: 'NVIDIA・AMD・Intel GPUやRyzen AI NPU上で、ローカルAIによる画像・動画・音楽・音声・テキストの生成ができるWindows向けの無料スタジオ。ソースコードはApache 2.0、アカウント不要',
    zh: '免费的 Windows 本地 AI 工作室，可在 NVIDIA、AMD、Intel GPU 或 Ryzen AI NPU 上生成图像、视频、音乐、语音和文本，源代码采用 Apache 2.0 许可，无需账号',
    es: 'Estudio gratuito para Windows que genera con IA local imágenes, vídeo, música, voz y texto en GPU NVIDIA, AMD e Intel o NPU Ryzen AI, código fuente con licencia Apache 2.0, sin cuenta',
    pt: 'Estúdio gratuito para Windows que gera imagens, vídeo, música, voz e texto com IA local em GPUs NVIDIA, AMD e Intel ou NPUs Ryzen AI, código-fonte sob Apache 2.0, sem conta',
    ar: 'استوديو مجاني لويندوز يولّد الصور والفيديو والموسيقى والصوت والنص بالذكاء الاصطناعي المحلي على بطاقات NVIDIA وAMD وIntel أو وحدات Ryzen AI NPU، والشيفرة المصدرية بترخيص Apache 2.0، دون حساب',
    ko: 'NVIDIA·AMD·Intel GPU 또는 Ryzen AI NPU에서 로컬 AI로 이미지·영상·음악·음성·텍스트를 생성하는 Windows용 무료 스튜디오로, 소스 코드는 Apache 2.0이며 계정이 필요 없습니다',
  },
  reviewSlug: 'amuse-review',
  verdict: 'Best for Windows PC owners with an NVIDIA, AMD or Intel graphics card (or a Ryzen AI PC) who want a free local studio for images, video, music, speech and chat in one app, as the maker describes; limited to Windows, 8 GB of video memory or more for smaller image models and 16 GB or more recommended for video, NPU image generation that the maker tested on one chip only, a maker with no company named on the site, and speed and privacy claims PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-23',
}
