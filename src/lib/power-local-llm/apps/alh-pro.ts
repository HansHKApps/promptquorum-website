// Local AI App Directory — ALH Pro (layer: image/video/audio; free GPL-3.0 local AI video upscaler, frame interpolator, image upscaler, background remover and audio cleaner for Windows, plus a separate Android app)
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: alh-pro-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24 (site is Chinese only, read as is): alhpro.cn (home, /download, /faq, /privacy, /licenses, /pro), github.com/AlLHHH/ALH-Pro (README, LICENSE, COPYRIGHT.txt, GitHub API:
// repo, releases, commits), github.com/AlLHHH/ALH-Pro-Mobile (README, LICENSE, TRADEMARK_AND_COMMERCIAL.md, GitHub API), GitHub user AlLHHH (created 2023-11-12, 6 public repos).
// Notes:
// - Official site and repo agree: the repo description and README name alhpro.cn as the official site and download page, the site's JSON-LD sameAs and download links point at AlLHHH/ALH-Pro and AlLHHH/ALH-Pro-Mobile.
//   The tile follows the Windows repo ALH-Pro (stars counted there; the Android repo ALH-Pro-Mobile has its own count and is named in the review). Repos created 2026-08-30 (Windows) and 2026-12-20 (Android); the account itself dates from 2023.
// - Local/cloud (maker statements, attributed in the review): home page and privacy page say images, video and audio are processed on the user's own device and are not uploaded; no account, no usage statistics, no third-party analytics SDK.
//   The Windows app does three read-only online fetches (update check via GitHub API with a gh-proxy.com mirror, advertising text and pictures, interface hint text); the Android app checks GitHub for new versions. Label: local.
// - Price/licence: free, GPL-3.0 (LICENSE file in both repos = GPL-3.0, COPYRIGHT.txt "Copyright (C) 2026 AlL.H", GitHub spdx GPL-3.0). The site says no membership, no in-app purchases, no paywalled features. A paid edition "ALH Pro Max" is listed as coming soon on Steam
//   (store.steampowered.com/app/5654960); no price is stated and it is a separate product, not covered by this tile. The Windows app shows advertising cards (privacy page: can be hidden per card or per run, no permanent switch).
// - Install: Windows installer ALHPro_v1.5.0_Setup.exe (1,933,330,907 bytes, GitHub release v1.5.0, 2026-12-24; earlier releases split a standard installer and a models zip). The maker says the installer carries no commercial code-signing certificate, so Windows may show "unknown publisher".
//   Android: ALH-Pro-Mobile.apk (GitHub release v1.1.1, 2026-12-24, 156,530,695 bytes). The maker's download page still listed v1.4.12 and v1.1.0 on 2026-12-24 while GitHub already had v1.5.0 and v1.1.1.
// - HQ: neither the privacy page, the licences page, the FAQ, the download page nor the repos name a country, company, address or governing law (footer: "software copyright belongs to AlL.H", official QQ group). Unset on purpose, listed in the report.
// Last upstream update: 2026-12-24 (GitHub releases v1.5.0 Windows 01:30 UTC and v1.1.1 Android 04:52 UTC; last push to both repos 2026-12-23/24) -> NOT stale.
// - No compare block: editing-upscaling has no comparison segment in compare-schema.ts. Platform roundups (step 4b): N/A, the Android part is a media tool, not an LLM chat app; category editing-upscaling is outside the roundup scope in validate-platform-roundups.mjs.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'alh-pro',
  name: 'ALH Pro',
  categories: ['editing-upscaling'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local', // maker: processing stays on the device, files are not uploaded; Windows app fetches update info, ad assets and hint text online (privacy page)
  platforms: ['win', 'android'], // site FAQ: Windows 10 (1809+) / 11 x64 and Android 7.0+; no iOS, macOS or Linux version
  worksWith: ['Real-ESRGAN', 'Real-CUGAN', 'RIFE', 'waifu2x', 'BiRefNet', 'Demucs', 'FFmpeg'], // README and privacy page (Windows); Android README lists RIFE, ALH Frame and Real-ESRGAN
  engine: 'builtin', // all engines and models ship inside the installer / APK
  license: 'GPL-3.0', // LICENSE + COPYRIGHT.txt in the repo, GitHub spdx GPL-3.0, site licences page, 2026-12-24
  price: 'free', // maker: free and open source, no membership or in-app purchases; separate paid edition ALH Pro Max announced for Steam
  hardware: { ramGb: 8, vramGb: 6, cpuOnly: null }, // maker (home page, Windows): 8 GB RAM or more (16 GB for 4K or long video); dedicated NVIDIA/AMD GPU with 6 GB+ VRAM recommended, integrated or no GPU "also runs, slower"
  stars: 422, // GitHub API ALH-Pro, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image', 'audio', 'phone'],
  url: 'alhpro.cn',
  storeLinks: {
    web: 'https://alhpro.cn',
    github: 'https://github.com/AlLHHH/ALH-Pro',
  },
  installEffort: 'installer',
  installOn: ['win', 'android'],
  installEvidence: 'GitHub release v1.5.0 (2026-12-24) asset ALHPro_v1.5.0_Setup.exe (1.93 GB, full installer with all free engines and models); GitHub release v1.1.1 of AlLHHH/ALH-Pro-Mobile (2026-12-24) asset ALH-Pro-Mobile.apk (156.5 MB); alhpro.cn/download lists the same installers and a Baidu Netdisk mirror. Checked 2026-12-24.',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.0',
  pqReview: { date: '2026-12-24', version: '1.5.0', versionSourceUrl: 'https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.0' },
  tagline: {
    en: 'Free GPL-3.0 video upscaler, frame interpolator and image upscaler for Windows and Android that, according to the maker, processes files on your own device and offline; Windows adds background removal and audio cleanup',
    de: 'Kostenloser GPL-3.0-Video-Upscaler, Zwischenbild-Generator und Bild-Upscaler für Windows und Android, der Dateien laut Hersteller auf dem eigenen Gerät und offline verarbeitet; unter Windows kommen Freistellen und Audio-Aufbereitung dazu',
    fr: 'Upscaler vidéo, générateur d\'images intermédiaires et upscaler d\'images gratuit sous GPL-3.0 pour Windows et Android qui, selon l\'éditeur, traite les fichiers sur votre appareil et hors ligne ; Windows ajoute le détourage et le nettoyage audio',
    ja: 'WindowsとAndroid向けの無料（GPL-3.0）の動画アップスケーラー・フレーム補間・画像拡大ツール。開発元によるとファイルは自分の端末でオフライン処理される。Windows版は背景除去と音声処理も搭載',
    zh: '免费（GPL-3.0）的视频超分、补帧和图片放大工具，支持 Windows 和 Android，据开发者称素材在你自己的设备上离线处理；Windows 版另有抠图和音频处理',
    es: 'Escalador de vídeo, interpolador de fotogramas y escalador de imágenes gratuito (GPL-3.0) para Windows y Android que, según el desarrollador, procesa los archivos en tu propio dispositivo y sin conexión; Windows añade recorte de fondo y limpieza de audio',
    pt: 'Upscaler de vídeo, interpolador de quadros e upscaler de imagens gratuito (GPL-3.0) para Windows e Android que, segundo o desenvolvedor, processa os arquivos no seu próprio dispositivo e offline; o Windows acrescenta remoção de fundo e limpeza de áudio',
    ar: 'أداة مجانية (GPL-3.0) لتكبير الفيديو وتوليد الإطارات الوسيطة وتكبير الصور على Windows وAndroid، تعالج الملفات بحسب المطوّر على جهازك وبدون اتصال؛ ويضيف إصدار Windows إزالة الخلفية وتنقية الصوت',
    ko: 'Windows와 Android용 무료(GPL-3.0) 영상 업스케일러·프레임 보간·이미지 확대 도구로, 개발사에 따르면 파일을 내 기기에서 오프라인으로 처리하며 Windows 버전은 배경 제거와 오디오 정리도 지원',
  },
  reviewSlug: 'alh-pro-review',
  verdict: 'Best for people who want a free, installable tool to upscale videos and images and to raise the frame rate of footage on a Windows PC or an Android phone, with the files processed on the device as the maker describes; limited by a Chinese-only website and documentation, no named company or country, advertising cards in the Windows app, a Windows installer that the maker says carries no code-signing certificate, a repository that is only a few months old, a separate paid ALH Pro Max announced for Steam, and speed, quality and privacy claims PromptQuorum could not verify.',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, backgroundRemoval: true, batch: true },
  lastVerifiedDate: '2026-12-24',
}
