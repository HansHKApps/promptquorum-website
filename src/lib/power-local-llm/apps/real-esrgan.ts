// Local AI App Directory — Real-ESRGAN (layer: image)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'real-esrgan',
  name: 'Real-ESRGAN',
  categories: ['editing-upscaling'],
  interfaces: ['cli'],
  locality: 'local',
  platforms: ['win', 'linux', 'mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'BSD 3-Clause', // LICENSE file on master is BSD 3-Clause (GitHub API spdx BSD-3-Clause), read 2026-12-12
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // per github.com/xinntao/Real-ESRGAN README: the NCNN-based portable executables run with no CUDA/PyTorch environment (Intel/AMD/Nvidia GPU via Vulkan, or CPU); no minimum RAM/VRAM figure is documented. Verified 2026-09-13
  stars: 38107,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['image'],
  url: 'github.com/xinntao/Real-ESRGAN',
  tagline: {
    en: 'AI upscaler for high-quality image enlargement — no release since 2022 (4+ yrs)',
    de: 'KI-Upscaler für hochwertige Bildvergrößerung — kein Release seit 2022 (4+ Jahren)',
    fr: 'Upscaler IA pour l\'agrandissement d\'images haute qualité',
    ja: '高品質な画像拡大のためのAIアップスケーラー — 2022年以降リリースなし（4年以上）',
    zh: 'AI图像放大工具，实现高质量图像放大——自2022年起无新版本发布（4年以上）',
    es: 'Escalador de imágenes con IA para ampliación de alta calidad — sin lanzamientos desde 2022 (4+ años)',
    pt: 'Upscaler de IA para ampliação de imagens de alta qualidade — sem lançamento desde 2022 (4+ anos)',
    ar: 'مُكبِّر صور بالذكاء الاصطناعي لتحسين جودة الصور — لا إصدار منذ 2022 (4 أعوام+)',
    ko: '고품질 이미지 확대를 위한 AI 업스케일러 — 2022년 이후 릴리스 없음(4년 이상)',
  },
  reviewSlug: 'real-esrgan-ai-image-upscaler-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, faceTools: true, batch: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2024-08-06', // GitHub pushed_at, read 2026-12-12 (latest release v0.3.0, 2022-09-20)
  lastUpstreamUpdateSource: 'https://github.com/xinntao/Real-ESRGAN',
}
