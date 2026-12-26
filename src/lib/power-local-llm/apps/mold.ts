// Local AI App Directory — Mold, free MIT image and video generator in Rust that runs on the user's own NVIDIA CUDA or Apple Silicon GPU (CLI, desktop apps, web studio, REST/SSE API).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: utensils.io/mold (home, /models/, /privacy effective 2026-10-11; robots.txt has no Disallow),
// github.com/utensils/mold (README, MIT LICENSE, release v0.37.0 published 2026-10-31).
// Privacy page and site name no company, address or country (README credits two core contributors) -> hqCountry unset.
// The README lists identity photos and lip dub among features; they are not the main function. The review mentions them only with a consent/legal caution.
// Published Windows installer is CPU / remote-hosts only (README); local generation needs CUDA (Linux/Windows build recipe) or Metal (macOS). iOS (TestFlight) and Android (APK) are remote companions, so they are not listed as platforms.
// Last upstream update: 2026-10-31 (release v0.37.0, 55 days before 2026-12-25) -> NOT stale (threshold 90 days).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mold',
  name: 'Mold',
  categories: ['image-generation', 'video-generation'],
  interfaces: ['desktop', 'cli', 'web', 'mobile'],
  locality: 'local', // generation runs on the user's own GPU or on remote hosts the user adds; the maker states it runs no hosted generation service
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Tailscale', 'RunPod', 'Hugging Face', 'Civitai'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: 5, cpuOnly: false, variesByModel: true }, // models page: about 5 GB for FLUX.2 Klein Q4 (smallest listed), up to about 26 GB for FLUX.1 Dev BF16
  stars: 61, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'build', 'serve'],
  url: 'utensils.io/mold',
  storeLinks: {
    web: 'https://utensils.io/mold/',
    github: 'https://github.com/utensils/mold',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: GitHub release v0.37.0 ships Mold-Studio-macos-arm64.dmg (Apple Silicon, macOS 26+, signed and notarized per the README) and Mold-macos-arm64.dmg (macOS 12+); the published Windows installer is self-signed and CPU / remote-hosts only, Linux uses install.sh or a GPU-free desktop archive, and local CUDA generation on Windows needs a build recipe',
  tagline: {
    en: 'Free MIT image and video generator in Rust for NVIDIA CUDA or Apple Silicon GPUs; the published Windows installer is CPU and remote-hosts only',
    de: 'Kostenloser MIT-Bild- und Videogenerator in Rust für NVIDIA-CUDA- oder Apple-Silicon-GPUs; der veröffentlichte Windows-Installer arbeitet nur mit CPU und Remote-Hosts',
    fr: 'Générateur d’images et de vidéos gratuit sous MIT, écrit en Rust, pour GPU NVIDIA CUDA ou Apple Silicon ; l’installeur Windows publié ne sert que le processeur et des hôtes distants',
    ja: 'NVIDIA CUDAまたはApple Silicon GPU向けのRust製の無料MIT画像・動画生成ツール。公開Windows版インストーラーはCPUとリモートホスト専用',
    zh: '用 Rust 编写的免费 MIT 图像和视频生成工具，面向 NVIDIA CUDA 或 Apple Silicon GPU；已发布的 Windows 安装包仅支持 CPU 和远程主机',
    es: 'Generador de imágenes y vídeo gratuito con licencia MIT, escrito en Rust, para GPU NVIDIA CUDA o Apple Silicon; el instalador de Windows publicado solo sirve para CPU y hosts remotos',
    pt: 'Gerador de imagens e vídeo gratuito sob MIT, escrito em Rust, para GPUs NVIDIA CUDA ou Apple Silicon; o instalador do Windows publicado só serve para CPU e hosts remotos',
    ar: 'مولّد صور وفيديو مجاني بترخيص MIT مكتوب بلغة Rust لوحدات رسوميات NVIDIA CUDA أو Apple Silicon؛ ومثبّت Windows المنشور للمعالج والمضيفين البعيدين فقط',
    ko: 'NVIDIA CUDA 또는 Apple Silicon GPU용 Rust 기반 무료 MIT 이미지·영상 생성 도구. 공개된 Windows 설치 파일은 CPU와 원격 호스트 전용',
  },
  compare: { inpainting: true, videoGeneration: true, apiServer: true, },
  reviewSlug: 'mold-review',
  pqReview: { date: '2026-12-25', version: '0.37.0', versionSourceUrl: 'https://github.com/utensils/mold/releases/tag/v0.37.0' },
  mcpSupport: false,
  // No compare block: Mold is not named in a compare-schema.ts segment tools list.
  verdict: 'Best for people with an NVIDIA CUDA or Apple Silicon GPU who want one command line, desktop apps and API for local image, video and 3D generation; limited by a remote-only published Windows installer, macOS 26 for the Mac Studio app, per-model licenses (some non-commercial), an unnamed maker and speed, quality and privacy statements PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-31',
  lastUpstreamUpdateSource: 'https://github.com/utensils/mold/releases/tag/v0.37.0',
}
