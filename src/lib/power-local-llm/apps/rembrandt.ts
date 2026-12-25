// Local AI App Directory — Rembrandt (layer: image; free GPL photo editor / RAW developer with on-device AI)
// Added 2026-12-25 (not hands-on tested). Review: rembrandt-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: rembrandteditor.dev (home, download, pricing, privacy, terms), github.com/thesnarkitecht/rembrandt
// (README, PRIVACY.md, SECURITY.md, NOTICE.md, commits, release v0.3.37, GitHub API). Not the same as other projects named "rembrandt".
// The website privacy and terms pages are unfilled templates ("[Company name, LLC]"), there is no impressum -> no HQ flag.
// The site lists phone apps as "coming soon" but commit 0ac9fb0 (2026-12-21) removed the mobile app -> desktop platforms only.
// Last upstream update: 2026-12-21 (release v0.3.37 and last commit) -> NOT stale.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rembrandt',
  name: 'Rembrandt',
  categories: ['editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'local', // PRIVACY.md: photos and AI on the device; network = update check, model downloads, services the user connects
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // WebGL 2 required; no RAM/VRAM figure published
  stars: 233, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'rembrandteditor.dev',
  storeLinks: { web: 'https://rembrandteditor.dev', github: 'https://github.com/thesnarkitecht/rembrandt' },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.3.37 (2026-12-21) assets: Rembrandt-macos-arm64.dmg, -x64.dmg, Rembrandt-windows-x64-setup.exe, .msi, AppImage, deb, rpm; linked from rembrandteditor.dev/download.html; README: not code-signed yet. Checked 2026-12-25.',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37',
  pqReview: { date: '2026-12-25', version: '0.3.37', versionSourceUrl: 'https://github.com/thesnarkitecht/rembrandt/releases/tag/v0.3.37' },
  tagline: {
    en: 'Free GPL-3.0 photo editor and RAW developer for macOS, Windows and Linux with AI masks, denoise and upscaling that the maker says run on your device',
    de: 'Kostenloser Fotoeditor und RAW-Entwickler (GPL-3.0) für macOS, Windows und Linux mit KI-Masken, Entrauschen und Hochskalieren, laut Entwickler auf dem eigenen Gerät',
    fr: 'Éditeur photo et développeur RAW gratuit (GPL-3.0) pour macOS, Windows et Linux, avec masques IA, réduction du bruit et agrandissement exécutés sur l’appareil selon l’auteur',
    es: 'Editor de fotos y revelador RAW gratuito (GPL-3.0) para macOS, Windows y Linux, con máscaras, reducción de ruido y ampliación con IA en tu equipo, según su autor',
    pt: 'Editor de fotos e revelador RAW gratuito (GPL-3.0) para macOS, Windows e Linux, com máscaras, redução de ruído e ampliação por IA no próprio aparelho, segundo o autor',
    ja: 'macOS・Windows・Linux向けの無料写真編集・RAW現像アプリ（GPL-3.0）。開発者によるとAIマスク、ノイズ除去、拡大は端末内で実行',
    zh: '免费的 GPL-3.0 照片编辑与 RAW 处理软件，支持 macOS、Windows、Linux；作者称 AI 蒙版、降噪和放大在本机运行',
    ar: 'محرر صور ومحمّض RAW مجاني (GPL-3.0) لأنظمة macOS وWindows وLinux، وأقنعة الذكاء الاصطناعي وإزالة الضجيج والتكبير تعمل على جهازك بحسب المطوّر',
    ko: 'macOS, Windows, Linux용 무료 사진 편집기 겸 RAW 현상 프로그램(GPL-3.0). 개발자에 따르면 AI 마스크, 노이즈 제거, 확대가 기기에서 실행',
  },
  reviewSlug: 'rembrandt-review',
  // Comparison attributes from the README, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, faceTools: true, objectRemoval: true, batch: true },
  verdict: 'Best for photographers who want a free, open-source RAW editor with on-device AI and XMP edits and who keep their originals safe; limited by unsigned installers, a young editing engine that may change between versions, unfinished website legal pages and no named company.',
  lastVerifiedDate: '2026-12-25',
}
