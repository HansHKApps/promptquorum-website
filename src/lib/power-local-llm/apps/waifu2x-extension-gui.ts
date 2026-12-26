// Local AI App Directory — Waifu2x-Extension-GUI (layer: Windows desktop image, GIF and video upscaler with frame interpolation)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from github.com/AaronFeng753/Waifu2x-Extension-GUI (README, LICENSE, Change_log.md, releases v3.144.01 and v3.144.16-beta, GitHub API).
// The project has no website of its own: the GitHub homepage field points to patreon.com/aaronfeng (Premium version), which is linked in the review but not read.
// Allowed under the owner website rule as a GitHub project with more than 5,000 stars used as an app.
// Licence: custom file, "free for PERSONAL USE ONLY", commercial use needs the Premium version; GitHub API reports NOASSERTION.
// HQ: unset (no privacy policy or impressum states a country; the README privacy statement names none).
// Last upstream update: 2026-12-13 (release v3.144.16-beta; latest stable v3.144.01 on 2026-12-02) -> NOT stale.
// No compare block: the photo-editing segment in compare-schema.ts does not list this app by name.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'waifu2x-extension-gui',
  name: 'Waifu2x-Extension-GUI',
  categories: ['editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'local', // README privacy statement: uploads nothing, no server; connects only for update checks and the donation QR code
  platforms: ['win'], // README: portable package for Windows x64; no macOS or Linux build found
  worksWith: ['Real-ESRGAN', 'Waifu2x', 'RIFE', 'Real-CUGAN'],
  engine: 'builtin', // bundles Waifu2x, SRMD, RealSR, Real-ESRGAN, Real-CUGAN, Anime4K, ACNet, RTX VSR, HAT and RIFE, CAIN, DAIN, IFRNet engines
  license: 'Personal use only (custom licence); commercial use needs Premium', // LICENSE file, read 2026-12-25
  price: 'freemium', // free for personal use; Premium version for commercial use sold on Patreon (price not read)
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // README: Intel, AMD or Nvidia GPU; no RAM or VRAM figure stated
  stars: 17416, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'github.com/AaronFeng753/Waifu2x-Extension-GUI',
  storeLinks: {
    github: 'https://github.com/AaronFeng753/Waifu2x-Extension-GUI',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-25: GitHub release v3.144.01 (stable, 2026-12-02) ships Waifu2x-Extension-GUI-v3.144.01-Win64.7z (about 1.5 GB) and README says "Just Unzip and Start"; no setup wizard or terminal step described, file not downloaded',
  tagline: {
    en: 'Windows GUI that upscales images, GIFs and video and interpolates frames with built-in Waifu2x, Real-ESRGAN, Real-CUGAN and RIFE engines; free for personal use only',
    de: 'Windows-Oberfläche, die Bilder, GIFs und Videos hochskaliert und Zwischenbilder mit eingebauten Waifu2x-, Real-ESRGAN-, Real-CUGAN- und RIFE-Engines berechnet; nur privat kostenlos',
    fr: 'Interface Windows qui agrandit images, GIF et vidéos et interpole des images avec les moteurs Waifu2x, Real-ESRGAN, Real-CUGAN et RIFE ; gratuit en usage personnel seulement',
    ja: 'Waifu2x、Real-ESRGAN、Real-CUGAN、RIFEの内蔵エンジンで画像・GIF・動画を拡大しフレームを補間するWindows用GUI。無料は個人利用のみ',
    zh: '内置 Waifu2x、Real-ESRGAN、Real-CUGAN 和 RIFE 引擎、可放大图片、GIF 和视频并补帧的 Windows 图形界面;仅个人使用免费',
    es: 'Interfaz para Windows que amplía imágenes, GIF y vídeo e interpola fotogramas con motores Waifu2x, Real-ESRGAN, Real-CUGAN y RIFE integrados; gratis solo para uso personal',
    pt: 'Interface para Windows que amplia imagens, GIFs e vídeos e interpola quadros com motores Waifu2x, Real-ESRGAN, Real-CUGAN e RIFE integrados; grátis só para uso pessoal',
    ar: 'واجهة ويندوز تكبّر الصور وGIF والفيديو وتستكمل الإطارات بمحركات Waifu2x وReal-ESRGAN وReal-CUGAN وRIFE المدمجة؛ مجانية للاستخدام الشخصي فقط',
    ko: 'Waifu2x, Real-ESRGAN, Real-CUGAN, RIFE 내장 엔진으로 이미지, GIF, 영상을 키우고 프레임을 보간하는 Windows GUI. 무료는 개인 사용만',
  },
  reviewSlug: 'waifu2x-extension-gui-review',
  pqReview: { date: '2026-12-25', version: '3.144.01', versionSourceUrl: 'https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.01' },
  verdict: 'For Windows users who want one program for upscaling and frame interpolation in personal projects and accept a roughly 1.5 GB download and a custom licence; limited by a Windows-only package, a personal-use-only free licence and no PromptQuorum testing.',
  compare: { upscaling: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/AaronFeng753/Waifu2x-Extension-GUI/releases/tag/v3.144.16-beta',
}
