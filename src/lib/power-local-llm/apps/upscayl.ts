// Local AI App Directory — Upscayl (layer: image; open-source desktop AI image upscaler built on Real-ESRGAN and NCNN/Vulkan; separate paid Upscayl Cloud service from the same maker)
// Added 2026-12-24 from the owner's request (not hands-on tested). Review: upscayl-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: upscayl.org (home, /download, /pricing, /cloud, /privacy, /terms), docs.upscayl.org (index), github.com/upscayl/upscayl (README, GitHub API: not archived, AGPL-3.0, branches, commits,
// releases and tags, wiki Compatibility-List), github.com/upscayl/upscayl-ncnn (README: backend, AGPL-3.0, fork of Real-ESRGAN-ncnn-vulkan), Apple storefront lookups for the Mac App Store listing id6468265473.
// Notes:
// - Official site and GitHub repo agree on: free and open source, Linux/macOS/Windows, desktop app. Differences, all stated neutrally in the review: the site says "Free and Open Source" without naming a licence
//   (the GitHub repo says AGPL-3.0, and the README says the backend is AGPLv3); the site download page lists the Mac App Store for macOS, and that listing is a paid app (US storefront $12.99, version 2.15.0),
//   while the README also offers a DMG on GitHub Releases and a Homebrew cask; the README footer says "By Nayam Amarshe and TGS963" and the site footer says "AI Corp".
// - Local/cloud (maker statements, attributed in the review): the download page says "Upscayl Desktop does all the processing on your local machine. No need for internet connection."; the README says it uses
//   "Real-ESRGAN and Vulkan architecture" and needs a Vulkan-compatible GPU. Upscayl Cloud (upscayl.org/cloud, /pricing) is a separate hosted service with credits; its Privacy Policy covers only that service.
//   Label: local (desktop app); Cloud is a separate paid service and is not what this tile is about.
// - Price: free desktop app (download page: "completely free and open source"); Mac App Store listing paid; Upscayl Cloud has a free trial and paid plans on /pricing (amounts not repeated).
// - Licence: AGPL-3.0 (GitHub API spdx, upscayl-ncnn README "AGPL-3.0"; README: backend "fully open-source under the AGPLv3 license"). The terms page states no licence for the desktop app.
// - HQ: the Terms say "governed by and construed in accordance with the laws of India", arbitration seat New Delhi -> IN (owner rule 2026-11-15: governing law counts). No postal address anywhere.
// - Releases: latest published release v2.15.0 (2024-12-25); tag v2.15.1 exists without a release; last commit on main 2026-03-27; last push 2026-12-28 (re-checked 2027-01-01) to the development branch upgrade-codebase.
// Last upstream update: 2026-12-28 (newer of latest release and last push, per CLAUDE.md; push on branch upgrade-codebase, not main) -> NOT stale by the 3-month rule. The review states the release date and the
// main-branch date next to it, so the gap stays visible.
// - No compare block: editing-upscaling has no comparison segment in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'upscayl',
  name: 'Upscayl',
  categories: ['editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'local', // maker: the desktop app "does all the processing on your local machine. No need for internet connection."; Upscayl Cloud is a separate hosted paid service
  platforms: ['win', 'mac', 'linux'], // README: Windows 10+, macOS 12+, Linux (AppImage, deb, rpm, zip, Flathub, Snap, AUR); release 2.15.0 assets
  worksWith: ['Real-ESRGAN', 'NCNN', 'Vulkan'],
  engine: 'builtin', // bundles the upscayl-ncnn backend (Real-ESRGAN architecture, NCNN, Vulkan); extra models are loaded from files
  license: 'AGPL-3.0', // GitHub API spdx, README (backend "fully open-source under the AGPLv3 license"), 2026-12-24
  price: 'free', // maker: desktop app "completely free and open source"; the Mac App Store listing is paid; optional separate Upscayl Cloud plans
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // README: a Vulkan-compatible GPU is required, "won't work with most iGPUs or CPUs"; no RAM or VRAM figure is documented
  stars: 54800, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'upscayl.org',
  hqCountry: 'IN',
  hqCountrySource: 'https://upscayl.org/terms', // Terms: "governed by and construed in accordance with the laws of India", seat of arbitration New Delhi, India (read 2026-12-24)
  storeLinks: {
    web: 'https://upscayl.org',
    github: 'https://github.com/upscayl/upscayl',
    appStore: 'https://apps.apple.com/us/app/upscayl/id6468265473',
  },
  installEffort: 'installer',
  installOn: ['win', 'mac', 'linux'],
  installEvidence: 'GitHub release v2.15.0 (2024-12-25) assets: upscayl-2.15.0-win.exe, upscayl-2.15.0-mac.dmg, upscayl-2.15.0-linux.AppImage, .deb, .rpm and .zip; README also lists Flathub, Snap, AUR, Homebrew cask and the Mac App Store; upscayl.org/download lists the AppImage, the Windows exe and the Mac App Store. Checked 2026-12-24.',
  lastUpstreamUpdate: '2026-12-28',
  lastUpstreamUpdateSource: 'https://github.com/upscayl/upscayl/commits/upgrade-codebase',
  pqReview: { date: '2027-01-01', version: '2.15.0', versionSourceUrl: 'https://github.com/upscayl/upscayl/releases/tag/v2.15.0' },
  tagline: {
    en: 'Free, AGPL-3.0 desktop AI image upscaler for Windows, macOS and Linux built on Real-ESRGAN and NCNN/Vulkan, with batch mode, custom model support and, per the maker, offline processing on your own GPU',
    de: 'Kostenloser KI-Bild-Upscaler für den Desktop unter AGPL-3.0 für Windows, macOS und Linux, auf Basis von Real-ESRGAN und NCNN/Vulkan, mit Stapelverarbeitung, eigenen Modellen und laut Hersteller Offline-Verarbeitung auf der eigenen GPU',
    fr: 'Upscaler d\'images IA de bureau gratuit sous AGPL-3.0 pour Windows, macOS et Linux, basé sur Real-ESRGAN et NCNN/Vulkan, avec traitement par lots, modèles personnalisés et, selon l\'éditeur, traitement hors ligne sur votre propre GPU',
    ja: 'Real-ESRGANとNCNN/Vulkanをベースにした、Windows・macOS・Linux対応の無料デスクトップAI画像アップスケーラー（AGPL-3.0）。バッチ処理とカスタムモデルに対応し、開発元によると自分のGPUでオフライン処理できる',
    zh: '免费的桌面 AI 图像放大工具（AGPL-3.0），支持 Windows、macOS 和 Linux，基于 Real-ESRGAN 与 NCNN/Vulkan，支持批量处理和自定义模型，据开发者称可在自己的 GPU 上离线处理',
    es: 'Escalador de imágenes con IA de escritorio, gratuito (AGPL-3.0), para Windows, macOS y Linux, basado en Real-ESRGAN y NCNN/Vulkan, con modo por lotes, modelos personalizados y, según el desarrollador, procesamiento sin conexión en tu propia GPU',
    pt: 'Upscaler de imagens com IA para desktop, gratuito (AGPL-3.0), para Windows, macOS e Linux, baseado em Real-ESRGAN e NCNN/Vulkan, com modo em lote, modelos personalizados e, segundo o desenvolvedor, processamento offline na sua própria GPU',
    ar: 'أداة مجانية لتكبير الصور بالذكاء الاصطناعي على سطح المكتب (AGPL-3.0) لأنظمة Windows وmacOS وLinux، مبنية على Real-ESRGAN وNCNN/Vulkan، مع معالجة دفعية ونماذج مخصصة، وبحسب المطوّر معالجة دون اتصال على بطاقتك الرسومية',
    ko: 'Real-ESRGAN과 NCNN/Vulkan 기반의 Windows·macOS·Linux용 무료 데스크톱 AI 이미지 업스케일러(AGPL-3.0)로, 일괄 처리와 사용자 모델을 지원하며 개발사에 따르면 내 GPU에서 오프라인으로 처리',
  },
  reviewSlug: 'upscayl-review',
  verdict: 'Best for people with a Vulkan-capable GPU on Windows, macOS or Linux who want a free, installable desktop app for upscaling single images or batches with Real-ESRGAN-type models, as the maker describes; limited by the Vulkan GPU requirement, no published release since December 2024 (development continues on a separate branch), a paid Mac App Store listing next to the free DMG, a separate paid Upscayl Cloud service with its own terms, and speed, quality and privacy claims PromptQuorum could not verify.',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, batch: true },
  lastVerifiedDate: '2026-12-24',
}
