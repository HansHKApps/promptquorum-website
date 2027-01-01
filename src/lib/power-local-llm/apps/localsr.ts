// Local AI App Directory — LocalSR by Hermes Reisner (layer: image and video upscaling / restoration with local neural networks; macOS, Windows, Linux desktop plus iPhone and Android apps).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: localsr-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: localsr.com (home, download, models, privacy, terms and licence, release notes, help, mobile page, guide), github.com/HerRei/local-upscale (README, GitHub API, releases v0.7.4-beta to v0.6.3-beta
// and mobile-v1.1.0, commits), App Store lookup (id6837801876).
// Notes:
// - Not an LLM app: 55 specialised (website read 2027-01-01) upscaling / restoration networks (only the Edit mode takes a prompt). Same layer as chaiNNer and Real-ESRGAN, so editing-upscaling, no compare segment, no platform roundup (not a chat/LLM app).
// - Locality 'local': models run on the user's CPU/GPU/Neural Engine; models download only when chosen (SHA-256 pinned) and then run offline. Privacy page lists the desktop app's connections: update check, optional daily anonymous count,
//   downloads; crash reports stay local. Phone apps make no network requests (privacy page). No network capture, not tested.
// - Licence: AGPL-3.0 (desktop, from 0.7.0, with LICENSE-EXCEPTIONS for GPU runtimes; GitHub API spdx AGPL-3.0). Versions up to 0.6.4, the phone app and Lightroom/Photoshop plugins MIT. Models keep their own licences (PolyForm Shield, FLUX Kommunity for one edit model).
// - Price: free (website, terms; phone apps have no in-app purchases).
// - HQ: CH. Privacy page: "Hermes Reisner, Basel, Switzerland ... is responsible for the processing described here".
// - Desktop labelled beta (v0.8.4-beta); Windows installers not code-signed (download page, help). Repository created 2026-08-06.
// Last upstream update: 2027-01-01 (latest desktop release v0.8.4-beta, GitHub releases read 2027-01-01) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'localsr',
  name: 'LocalSR',
  categories: ['editing-upscaling'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'ios', 'android'],
  worksWith: ['PyTorch', 'MPS', 'CUDA', 'DirectML', 'ROCm', 'Lightroom Classic', 'Photoshop'],
  engine: 'builtin',
  license: 'AGPL-3.0', // GitHub API spdx and terms page, read 2026-12-22 (desktop from 0.7.0; phone app MIT)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // download page: starts on the CPU, optional GPU engine; Mac uses Neural Engine and Apple GPU; no RAM floor stated
  stars: 546, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['image'],
  url: 'localsr.com',
  hqCountry: 'CH',
  hqCountrySource: 'https://localsr.com/privacy/',
  storeLinks: {
    appStore: 'https://apps.apple.com/app/id6837801876',
    github: 'https://github.com/HerRei/local-upscale',
    web: 'https://localsr.com',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux', 'ios', 'android'],
  installEvidence: 'localsr.com/download (read 2026-12-22): macOS .dmg (Apple silicon, macOS 14+, also brew install --cask localsr), Windows .exe (not code-signed), Linux AppImage or .deb; the app then offers a GPU engine as a second download. Phone apps: App Store (iOS 27+) and Android .apk (Android 10+).',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/HerRei/local-upscale/releases/tag/v0.8.4-beta',
  pqReview: { date: '2027-01-01', version: '0.8.4-beta', versionSourceUrl: 'https://github.com/HerRei/local-upscale/releases/tag/v0.8.4-beta' },
  tagline: {
    en: 'Free open-source AI image and video upscaler for Mac, Windows and Linux (AGPL-3.0, beta) with iPhone and Android apps; models run offline on your own computer, no account and no upload according to the maker',
    de: 'Kostenloser Open-Source-KI-Upscaler für Bild und Video unter Mac, Windows und Linux (AGPL-3.0, Beta) mit Apps für iPhone und Android; die Modelle laufen offline auf Ihrem Computer, laut Entwickler ohne Konto und ohne Upload',
    fr: 'Upscaler IA d’images et de vidéos gratuit et open source pour Mac, Windows et Linux (AGPL-3.0, bêta) avec applis iPhone et Android ; les modèles fonctionnent hors ligne sur votre ordinateur, sans compte ni envoi selon l’auteur',
    ja: 'Mac、Windows、Linux向けの無料のオープンソースAI画像・動画アップスケーラー（AGPL-3.0、ベータ版）で、iPhoneとAndroidのアプリもあります。モデルは自分のパソコンでオフライン動作し、作者によるとアカウントもアップロードも不要です',
    zh: '面向 Mac、Windows 和 Linux 的免费开源 AI 图像与视频放大工具（AGPL-3.0，测试版），另有 iPhone 和 Android 应用；模型在您自己的电脑上离线运行，据作者称无需账号、无需上传',
    es: 'Escalador de imagen y vídeo con IA gratuito y de código abierto para Mac, Windows y Linux (AGPL-3.0, beta) con apps para iPhone y Android; los modelos funcionan sin conexión en tu ordenador, sin cuenta ni subida según el autor',
    pt: 'Ampliador de imagem e vídeo com IA gratuito e open source para Mac, Windows e Linux (AGPL-3.0, beta) com apps para iPhone e Android; os modelos rodam offline no seu computador, sem conta nem upload segundo o autor',
    ar: 'مكبّر صور وفيديو بالذكاء الاصطناعي مجاني ومفتوح المصدر لأنظمة Mac وWindows وLinux (AGPL-3.0، تجريبي) مع تطبيقي iPhone وAndroid؛ تعمل النماذج دون إنترنت على حاسوبك، وبحسب المطوّر بلا حساب ولا رفع',
    ko: 'Mac, Windows, Linux용 무료 오픈소스 AI 이미지·동영상 업스케일러(AGPL-3.0, 베타)로 iPhone·Android 앱도 있습니다. 모델은 내 컴퓨터에서 오프라인으로 실행되며, 개발자에 따르면 계정과 업로드가 없습니다',
  },
  reviewSlug: 'localsr-review',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, faceTools: true, batch: true },
  lastVerifiedDate: '2026-12-22',
}
