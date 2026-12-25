// Local AI App Directory — DigUp by ARahim3 (layer: local semantic file search)
// Added 2026-12-25 (batch intake). No maker outreach; no founder badge.
// Facts read 2026-12-25 from digup.arahim.dev (home, docs) and github.com/ARahim3/DigUp (README, releases, commits, issues).
// Not tested by PromptQuorum. Last upstream update: commits on main 2026-10-26 (Mac release v0.6.2 2026-10-21) -> 60 days, not stale.
// HQ: not set (no privacy policy country statement or impressum found).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'digup',
  name: 'DigUp',
  categories: ['local-search'],
  interfaces: ['desktop'],
  locality: 'local', // network only for the model download and a daily update check
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['EmbeddingGemma', 'llama.cpp'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // README: runs on the processor where a graphics card is not faster; Mac needs Apple silicon
  stars: 7176,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'image', 'audio'],
  url: 'digup.arahim.dev',
  storeLinks: {
    web: 'https://digup.arahim.dev/',
    github: 'https://github.com/ARahim3/DigUp',
  },
  installEffort: 'installer',
  installEvidence: 'v0.6.2 asset DigUp-0.6.2.dmg (Mac, Apple silicon); v0.7.0-beta.3 assets x64-setup.exe, .deb, AppImage (Windows and Linux betas); checked 2026-12-25',
  tagline: {
    en: 'Free, MIT-licensed app that finds your photos, PDFs, recordings and videos from a description, on your computer',
    de: 'Kostenlose MIT-App, die Fotos, PDFs, Aufnahmen und Videos anhand einer Beschreibung auf Ihrem Rechner findet',
    fr: 'Appli gratuite sous licence MIT qui retrouve photos, PDF, enregistrements et vidéos à partir d’une description, en local',
    es: 'App gratuita con licencia MIT que encuentra fotos, PDF, grabaciones y vídeos a partir de una descripción, en tu equipo',
    pt: 'App gratuito com licença MIT que acha fotos, PDFs, gravações e vídeos por uma descrição, no seu computador',
    ja: '説明文から写真、PDF、録音、動画を端末内で探す無料のMITライセンスアプリ',
    zh: '免费的 MIT 许可应用，在本机根据描述找出照片、PDF、录音和视频',
    ar: 'تطبيق مجاني برخصة MIT يعثر على الصور وملفات PDF والتسجيلات والفيديو من وصف، على جهازك',
    ko: '설명만으로 사진, PDF, 녹음, 영상을 내 컴퓨터에서 찾는 MIT 라이선스 무료 앱',
  },
  reviewSlug: 'digup-review',
  pqReview: { date: '2026-12-25', version: '0.6.2', versionSourceUrl: 'https://github.com/ARahim3/DigUp/releases/tag/v0.6.2' },
  // local-search segment: privacy page says the app goes online only for the model and an update check; localLlm and citations not stated.
  compare: { privateDocs: true, webSearch: false },
  verdict: 'Best for people with mixed folders of photos, scans and recordings who want search to stay on their computer; limited by an unencrypted index, Windows and Linux betas with an unsigned Windows installer; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-26',
  lastUpstreamUpdateSource: 'https://github.com/ARahim3/DigUp/commits/main',
}
