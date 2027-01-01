// Local AI App Directory — Crisp Video (layer: video enhancement desktop app for Mac and Windows; models run on the user's own computer)
// Added 2026-12-29 from the owner's request ("please add") after a check of kerrandcompanyholdings.com. NOT hands-on tested. No maker outreach, no founder-review badge.
// Same maker as Outlier (Kerr & Company LLC). The Crisp photo and video app on phones is a different product by a different company (maker's FAQ).
// Facts read 2026-12-29 from crispvideo.app: home page and FAQ, /download/, /pricing/, /free-vs-pro/, /facts/, /windows/, /about/, /support/,
// /legal/privacy/, /legal/terms/, /legal/refunds/, /learn/realesr-general-x4v3/, /learn/rife-v4-6/, /vs/topaz-alternative-mac/; GitHub API for release assets.
// Local vs cloud (maker statements, attributed in the review): "Crisp runs entirely on your own computer, Mac or PC. No upload, no account, no queue";
// the privacy policy lists every connection (licence checks, update checks, optional Max pack download on Mac, price check, up to six anonymous counts).
// Price (maker, USD, read 2027-01-01): free copy; Pro $9.99 once until 31 January, then $29.99; one key covers 3 computers, Mac or Windows.
// Licence: proprietary closed source; FFmpeg (GPLv3) and open-source models bundled (terms section 5). The GitHub repo mattkerr09/crisp-site holds the website and the release downloads, no app source.
// HQ: Kerr & Company LLC, a Michigan limited liability company, Grand Rapids; terms governed by the laws of the State of Michigan, United States -> US.
// Last upstream update: 2026-12-27 (GitHub release assets: Windows installer 1.0.2637 created 2026-12-27T16:19Z, Mac Crisp.dmg 2026-12-27T05:41Z) -> NOT stale.
// Compare block: from the maker's own pages (home page: "Arrange, trim and split clips on the timeline", "AI upscaling", "Crisp can denoise them"). Batch is Pro-only, so it is left out.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'crisp-video',
  name: 'Crisp Video',
  categories: ['editing-upscaling', 'video-editing'],
  interfaces: ['desktop'],
  locality: 'local', // maker: media is processed on the computer with bundled models and never uploaded; network only for licence, updates, price check, counts and the optional Max pack
  platforms: ['mac', 'win'], // Mac: Apple silicon (M1 or later), macOS 14+; Windows 10/11 64-bit; no Intel Mac, Linux or phone version
  worksWith: null,
  engine: 'builtin', // ships its own models (Real-ESRGAN, RIFE v4.6; SeedVR2 for Max on Mac)
  license: 'Proprietary (closed source)', // terms: licensed, not sold; no application source found
  price: 'freemium', // free copy (AI exports capped at 15 seconds, small mark on video and GIF exports); Pro $9.99 once until 31 January, then $29.99 (pricing page, USD, read 2027-01-01)
  // No base memory figure is stated for the app. Max (Mac, Pro) needs 16 GB (photos) or 48 GB (video); on Windows the AI upscaler needs Vulkan graphics.
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: null, // closed source, no application repository
  addedDate: '2026-12-29',
  status: 'listed',
  uses: ['image'],
  url: 'crispvideo.app',
  storeLinks: {
    web: 'https://crispvideo.app/',
  },
  installEffort: 'installer',
  installEvidence: 'crispvideo.app/download/: Crisp.dmg (about 107 MB, notarized by Apple per the site) and Crisp-1.0.2637-x64-setup.exe (signed by Kerr & Company LLC per the site, also a Microsoft Store listing); GitHub release assets uploaded 2026-12-27; checked 2026-12-29 (files not downloaded)',
  tagline: {
    en: 'Local AI video upscaler and restorer for Mac and Windows; free to try, Pro is a one-time purchase',
    de: 'Lokaler KI-Video-Upscaler und -Restaurator für Mac und Windows; kostenlos testbar, Pro ist ein Einmalkauf',
    fr: 'Agrandisseur et restaurateur vidéo IA local pour Mac et Windows ; essai gratuit, Pro en achat unique',
    es: 'Ampliador y restaurador de vídeo con IA local para Mac y Windows; se puede probar gratis, Pro se paga una sola vez',
    pt: 'Ampliador e restaurador de vídeo com IA local para Mac e Windows; dá para testar grátis, e o Pro é pago uma única vez',
    ja: 'MacとWindowsで動くローカルAIの動画高画質化・修復アプリ。無料で試せて、Proは買い切り',
    zh: '适用于 Mac 和 Windows 的本地 AI 视频放大与修复应用；可免费试用，Pro 一次性付费',
    ar: 'تطبيق ذكاء اصطناعي محلي لرفع دقة الفيديو وترميمه على Mac وWindows؛ يمكن تجربته مجانًا، والنسخة Pro بدفعة واحدة',
    ko: 'Mac과 Windows용 로컬 AI 영상 업스케일·복원 앱. 무료로 써볼 수 있고, Pro는 한 번만 결제합니다',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://crispvideo.app/legal/terms/', // Michigan LLC; section 11: governed by the laws of the State of Michigan, United States
  reviewSlug: 'crisp-video-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.0.2709',
    versionSourceUrl: 'https://crispvideo.app/download/',
  },
  // Comparison attributes from the maker's pages, read 2026-12-29 (a missing key = not stated or only on the paid tier, never false).
  compare: { timeline: true, upscaling: true },
  verdict: 'Best for people who want to upscale or restore old video on their own Mac or Windows PC with a free copy to try and a one-time paid licence; limited by the 15-second cap on free AI exports, Vulkan-capable graphics for AI on Windows, a Mac-only Max mode that needs 48 GB for video, and output quality that PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-29',
  // GitHub release assets (API, repo mattkerr09/crisp-site, tag v1): Windows installer 1.0.2637 created 2026-12-27T16:19Z, Mac Crisp.dmg 2026-12-27T05:41Z.
  // The release title still reads 1.0.2605 and its publish date is 2026-08-14 because the tag is a rolling pointer; the asset dates are the update dates.
  lastUpstreamUpdate: '2026-12-31', // GitHub release assets 1.0.2709 (Windows and Mac), read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/mattkerr09/crisp-site/releases/tag/v1',
}
