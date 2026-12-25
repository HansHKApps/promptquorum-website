// Local AI App Directory — CalibRaw: free open-source RAW photo editor with on-device AI tools.
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts verified 2026-12-25 against Duecki1/CalibRaw (README, release v1.6.1, play/privacypolicy.md, THIRD_PARTY_NOTICES.md, commits).
// The official site calibraw.dueckis.de disallows Claude user agents in robots.txt, so facts are taken from the repository. Stars 440 (GitHub API).
// Last upstream update: 2026-12-25 = commits on main -> not stale.
// HQ DE: the app privacy policy in the repository names a controller in Germany (the website impressum was not read, see above).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'calibraw',
  name: 'CalibRaw',
  categories: ['editing-upscaling'],
  interfaces: ['desktop', 'mobile', 'cli'],
  locality: 'local', // network only for model/runtime downloads, consented update check, optional Discord status
  platforms: ['mac', 'win', 'linux', 'android'],
  worksWith: null,
  engine: 'builtin', // ONNX Runtime models downloaded on first use
  license: 'GPL-3.0-or-later',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // needs Vulkan/Direct3D 12/Metal; Linux CPU fallback is slow (README)
  stars: 440,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'calibraw.dueckis.de',
  storeLinks: {
    web: 'https://calibraw.dueckis.de',
    github: 'https://github.com/Duecki1/CalibRaw',
    googlePlay: 'https://play.google.com/store/apps/details?id=de.duecki.calibraw',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.6.1 assets Windows setup .exe, macOS .zip, AppImage, .deb and .apk; README lists Flathub, Google Play and F-Droid; checked 2026-12-25',
  hqCountry: 'DE',
  hqCountrySource: 'https://github.com/Duecki1/CalibRaw/blob/main/play/privacypolicy.md',
  tagline: {
    en: 'Free GPL-3.0 RAW photo editor for desktop and Android with AI masks, object removal and denoise running on your own device',
    de: 'Kostenloser RAW-Editor unter GPL-3.0 für Desktop und Android mit KI-Masken, Objektentfernung und Entrauschen auf dem eigenen Gerät',
    fr: 'Éditeur RAW gratuit sous GPL-3.0 pour ordinateur et Android, avec masques IA, suppression d’objets et débruitage sur votre appareil',
    ja: 'AIマスク、物体除去、ノイズ低減が端末内で動く、デスクトップとAndroid向けのGPL-3.0の無料RAW編集ソフト',
    zh: '免费的 GPL-3.0 RAW 编辑器，支持桌面和 Android，AI 蒙版、物体移除和降噪在本机运行',
    es: 'Editor RAW gratuito con GPL-3.0 para escritorio y Android, con máscaras de IA, eliminación de objetos y reducción de ruido en tu dispositivo',
    pt: 'Editor RAW gratuito sob GPL-3.0 para desktop e Android, com máscaras de IA, remoção de objetos e redução de ruído no próprio aparelho',
    ar: 'محرر صور RAW مجاني برخصة GPL-3.0 للحاسوب وAndroid بأقنعة ذكية وإزالة أشياء وتقليل ضجيج على جهازك',
    ko: 'AI 마스크, 객체 제거, 노이즈 감소가 기기에서 실행되는 데스크톱·Android용 GPL-3.0 무료 RAW 편집기',
  },
  reviewSlug: 'calibraw-review',
  pqReview: { date: '2026-12-25', version: '1.6.1', versionSourceUrl: 'https://github.com/Duecki1/CalibRaw/releases' },
  compare: { denoise: true, objectRemoval: true, batch: true }, // README: AI Denoise, AI Remove, batch exports with presets and LUTs
  verdict: 'Best for photographers who want free RAW editing with on-device AI masks and object removal on desktop and Android; limited by a modern-GPU requirement, no HEIC or Nikon HE support, an AI-edit mark written into exports after large removals, a young codebase and image quality PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Duecki1/CalibRaw/commits/main',
}
