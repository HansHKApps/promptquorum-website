// Local AI App Directory — IV Studio by Infinite Variance (layer: desktop AI film studio driving the user's own ComfyUI)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against infinitevariance.ai/studio (robots.txt allows /studio) and github.com/hollisorg/iv-studio
// (README, TERMS.md, release v1.3.2 and assets) and MiniMax's H3 licence on Hugging Face.
// HQ: no privacy-policy, terms or imprint page on infinitevariance.ai (all 404) -> no flag (not clear).
// Last upstream update: release v1.3.2 published 2026-12-23 on the default branch (main) -> NOT stale (3-month rule).
// Compare block: none. The image-video-generation segment in compare-schema.ts does not list IV Studio by name.
// No iOS/Android build, so no platform-roundup entry.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'iv-studio',
  name: 'IV Studio',
  categories: ['video-generation', 'image-generation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // runs on the user's own ComfyUI and NVIDIA GPU, or on a GPU in the user's own RunPod/Modal/Comfy Cloud account; Mac renders only in the cloud
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['ComfyUI', 'Claude Code', 'Codex', 'Ollama', 'RunPod', 'Modal'],
  engine: 'external', // drives the user's own ComfyUI 0.33+; models are downloaded separately (about 60 GB for H3)
  license: 'MIT (app); MiniMax H3 community licence excludes EU, UK, South Korea, USA', // README + MiniMax LICENSE
  price: 'free', // app is free; cloud GPUs and paid model accounts are billed by their providers
  hardware: { ramGb: null, vramGb: 16, cpuOnly: false }, // README: 24 GB VRAM recommended, 16 GB works; 64 GB RAM recommended
  stars: 215,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'agent', 'audio'],
  url: 'infinitevariance.ai/studio',
  storeLinks: {
    web: 'https://infinitevariance.ai/studio',
    github: 'https://github.com/hollisorg/iv-studio',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: release v1.3.2 on GitHub lists IV-Studio-Setup.exe (about 180 MB), IV-Studio-mac-arm64.dmg, IV-Studio-mac-x64.dmg and IV-Studio.AppImage (about 240 MB); no terminal step, but ComfyUI and about 60 GB of models are needed; files not downloaded',
  tagline: {
    en: 'Free MIT-licensed desktop AI film studio with recurring characters, voices, music and an editor, driven through your own ComfyUI or a cloud GPU',
    de: 'Kostenloses Desktop-KI-Filmstudio unter MIT mit wiederkehrenden Figuren, Stimmen, Musik und Editor, gesteuert über Ihr eigenes ComfyUI oder eine Cloud-GPU',
    fr: "Studio de films IA de bureau gratuit sous licence MIT, avec personnages récurrents, voix, musique et éditeur, piloté via votre propre ComfyUI ou un GPU cloud",
    ja: '同じキャラクター、声、音楽、編集機能を備え、自分のComfyUIまたはクラウドGPUで動かす、MITライセンスの無料デスクトップAI映画スタジオ',
    zh: '免费的 MIT 许可桌面 AI 电影工作室，带固定角色、声音、音乐和剪辑器，通过你自己的 ComfyUI 或云端 GPU 运行',
    es: 'Estudio de cine con IA de escritorio gratuito (MIT) con personajes recurrentes, voces, música y editor, que usa tu propio ComfyUI o una GPU en la nube',
    pt: 'Estúdio de cinema com IA de desktop gratuito (MIT) com personagens recorrentes, vozes, música e editor, usando seu próprio ComfyUI ou uma GPU na nuvem',
    ar: 'استوديو أفلام مجاني بالذكاء الاصطناعي لسطح المكتب بترخيص MIT مع شخصيات متكررة وأصوات وموسيقى ومحرّر، يعمل عبر ComfyUI الخاص بك أو معالج رسوميات سحابي',
    ko: '고정 캐릭터, 목소리, 음악, 편집기를 갖추고 내 ComfyUI 또는 클라우드 GPU로 구동하는 MIT 라이선스의 무료 데스크톱 AI 영화 스튜디오',
  },
  compare: { inpainting: true, videoGeneration: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'iv-studio-review',
  pqReview: { date: '2026-12-25', version: '1.3.2', versionSourceUrl: 'https://github.com/hollisorg/iv-studio/releases/tag/v1.3.2' },
  verdict: 'Best for Windows users with a 24 GB NVIDIA card (or a cloud GPU account) who want a free all-in-one tool for short AI films and have checked the MiniMax H3 licence for their location; limited by the EU, UK, South Korea and US exclusion, Mac cloud-only rendering and Mac and Linux builds the README says are untried.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // GitHub main: last code change 2026-12-25 (merge of PR #167, characters with their own LoRA); latest release v1.3.2 published 2026-12-23; read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/hollisorg/iv-studio/commits/main',
}
