// Local AI App Directory — NextGenUp (layer: image/audio; free MIT upscaler and media toolbox that runs on the device)
// Added 2026-12-25 (not hands-on tested). Review: nextgenup-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: matily.org/nextgenup, Android privacy policy, Google Play listing, github.com/riponcm/nextgenUp
// (README, release v1.3.0, nextgenup-server.spec, app.py, ai_engine.py). No impressum; no country in the privacy policy -> no HQ flag.
// The GFPGAN face model is not bundled in the desktop installer (spec file), so faceTools is left unset.
// Last upstream update: release v1.4.1 (2026-12-26), last commit 2026-12-30 (read 2027-01-01) -> NOT stale.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nextgenup',
  name: 'NextGenUp',
  categories: ['editing-upscaling', 'stem-separation-cleanup'],
  interfaces: ['desktop', 'mobile', 'web'],
  locality: 'local', // maker: AI runs on the device; network = model downloads and update check
  platforms: ['mac', 'win', 'linux', 'android'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // maker: runs on CPU; no RAM/VRAM figure published
  stars: 310, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'audio'],
  url: 'matily.org/nextgenup',
  storeLinks: {
    web: 'https://matily.org/nextgenup/',
    github: 'https://github.com/riponcm/nextgenUp',
    googlePlay: 'https://play.google.com/store/apps/details?id=org.matily.nextgenup',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux', 'android'],
  installEvidence: 'GitHub release v1.4.1 (2026-12-26) assets: Windows setup exe and msi, Mac AppleSilicon and Intel dmg, Linux AppImage, deb and Fedora rpm; Android on Google Play. Checked 2027-01-01.',
  lastUpstreamUpdate: '2026-12-30', // GitHub API read 2027-01-01: release v1.4.1 published 2026-12-26; last commit on main 2026-12-30
  lastUpstreamUpdateSource: 'https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1',
  pqReview: { date: '2027-01-01', version: '1.4.1', versionSourceUrl: 'https://github.com/riponcm/nextgenUp/releases/tag/v1.4.1' },
  tagline: {
    en: 'Free MIT upscaler and media toolbox for Windows, macOS, Linux and Android that the maker says runs on your device',
    de: 'Kostenloser Upscaler und Medienwerkzeugkasten (MIT) für Windows, macOS, Linux und Android, der laut Entwickler auf dem eigenen Gerät läuft',
    fr: 'Agrandisseur et boîte à outils médias gratuit (MIT) pour Windows, macOS, Linux et Android, exécuté sur l’appareil selon l’auteur',
    es: 'Ampliador y kit multimedia gratuito (MIT) para Windows, macOS, Linux y Android que, según su autor, funciona en tu dispositivo',
    pt: 'Ampliador e kit de mídia gratuito (MIT) para Windows, macOS, Linux e Android que, segundo o autor, roda no próprio aparelho',
    ja: 'Windows・macOS・Linux・Android向けの無料拡大・メディアツール（MIT）。開発者によると端末内で動作',
    zh: '免费的 MIT 放大与媒体工具箱，支持 Windows、macOS、Linux、Android；作者称在本机运行',
    ar: 'أداة تكبير ووسائط مجانية (MIT) لأنظمة Windows وmacOS وLinux وAndroid، تعمل على جهازك بحسب المطوّر',
    ko: 'Windows, macOS, Linux, Android용 무료 업스케일·미디어 도구(MIT). 개발자에 따르면 기기에서 실행',
  },
  reviewSlug: 'nextgenup-review',
  // Comparison attributes from the README, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, backgroundRemoval: true, objectRemoval: true, batch: true },
  verdict: 'Best for people who want one free offline toolbox for upscaling and cleanup on desktop and Android; limited by a face restoration model that must be added by hand on desktop, no published speed figures and no published hardware minimum.',
  lastVerifiedDate: '2027-01-01',
}
