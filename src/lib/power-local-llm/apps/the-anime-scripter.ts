// Local AI App Directory — The Anime Scripter (layer: local AI video enhancement: upscaling, interpolation, restoration)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against tas.nevermindnilas.dev (home, wiki, after-effects) and github.com/NevermindNilas/TheAnimeScripter.
// CLI is AGPL-3.0; the Standalone and Adobe Edition apps are free and closed source, CUDA/TensorRT/kernel/OpenVINO backends need a $3+ sponsorship, DirectML/NCNN/CPU are free (site FAQ).
// HQ flag unset: no privacy page or imprint found. Release v3.2.0 (2026-12-20), last commit 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'the-anime-scripter',
  name: 'The Anime Scripter',
  categories: ['video-editing'],
  interfaces: ['desktop', 'cli', 'plugin'],
  locality: 'local',
  platforms: ['win', 'mac', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'AGPL-3.0 (CLI); apps closed source',
  price: 'freemium',
  hardware: { ramGb: 8, vramGb: 6, cpuOnly: null },
  stars: 370,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'tas.nevermindnilas.dev',
  storeLinks: { web: 'https://tas.nevermindnilas.dev', github: 'https://github.com/NevermindNilas/TheAnimeScripter' },
  installEffort: 'installer',
  installEvidence: 'Release v3.2.0 assets: Standalone Windows setup exe, macOS dmg, Linux deb and AppImage; checked 2026-12-25',
  tagline: {
    en: 'Local AI upscaling, interpolation and restoration for anime video',
    de: 'Lokale KI für Upscaling, Zwischenbilder und Restaurierung von Anime-Videos',
    fr: 'IA locale pour agrandir, interpoler et restaurer les vidéos d’anime',
    es: 'IA local para ampliar, interpolar y restaurar vídeos de anime',
    pt: 'IA local para ampliar, interpolar e restaurar vídeos de anime',
    ja: 'アニメ動画の高解像度化・補間・修復をローカルAIで行うツール',
    zh: '用本地 AI 对动画视频超分、补帧和修复',
    ar: 'ذكاء اصطناعي محلي لرفع دقة فيديو الأنمي وتوليد الإطارات والترميم',
    ko: '애니 영상의 업스케일·보간·복원을 위한 로컬 AI 도구',
  },
  reviewSlug: 'the-anime-scripter-review',
  pqReview: { date: '2026-12-25', version: '3.2.0', versionSourceUrl: 'https://github.com/NevermindNilas/TheAnimeScripter/releases/tag/v3.2.0' },
  compare: { upscaling: true, batch: true },
  verdict: 'Best for editors who want several anime-oriented models in one chain; the command-line tool is open source, while the free desktop apps put CUDA, TensorRT, kernel and OpenVINO behind a sponsorship from $3 a month.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/NevermindNilas/TheAnimeScripter/commits/main',
}
