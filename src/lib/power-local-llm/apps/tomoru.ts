// Local AI App Directory — Tomoru (layer: live bilingual subtitle overlay for system audio; GPL-3.0-or-later)
// Added 2026-12-25 (batch intake, owner list). Not hands-on tested. Review: tomoru-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: tomoru.acane.dev (home, en/help/install, en/help/offline), github.com/ACAne0320/Tomoru (README, docs/privacy.md, TRADEMARKS.md,
// release v0.3.2, commits, issues).
// Locality 'hybrid': recognition and translation can run on device; translation defaults to the free Index-Translate cloud.
// HQ: no privacy policy or impressum with a country found -> hqCountry unset.
// Last upstream update: 2027-01-01 (release v0.3.3 of 2027-01-01, re-read 2027-01-01) -> not stale. Stars: GitHub API 2026-12-25.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tomoru',
  name: 'Tomoru',
  categories: ['speech-to-text', 'translation', 'subtitles-dubbing'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Apple Speech', 'OpenAI-compatible endpoints'],
  engine: 'both',
  license: 'GPL-3.0-or-later',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // help page: SenseVoice Small runs on CPU; larger models need a GPU
  stars: 693,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'tomoru.acane.dev',
  storeLinks: {
    web: 'https://tomoru.acane.dev',
    github: 'https://github.com/ACAne0320/Tomoru',
  },
  installEffort: 'installer',
  installEvidence: 'Install help page and GitHub releases: .dmg (Apple silicon, macOS 26+), .exe (Windows x64/arm64), .deb and install script (Linux). Checked 2026-12-25 (not downloaded).',
  compare: { realtime: true, speakerLabels: true, cpuUsable: true, localEngine: true, subtitles: true },
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.3',
  pqReview: { date: '2026-12-25', version: '0.3.2', versionSourceUrl: 'https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2' },
  tagline: {
    en: 'Live bilingual subtitles for whatever your computer is playing; local or cloud engines, free and open source',
    de: 'Zweisprachige Live-Untertitel für alles, was der Computer abspielt; lokale oder Cloud-Engines, kostenlos und quelloffen',
    fr: 'Sous-titres bilingues en direct pour tout ce que joue votre ordinateur ; moteurs locaux ou cloud, gratuit et open source',
    ja: 'パソコンで再生中の音声に二言語のライブ字幕。ローカルかクラウドのエンジンを選べる無料のオープンソースアプリ',
    zh: '为电脑正在播放的任何声音生成双语实时字幕；本地或云端引擎，免费开源',
    es: 'Subtítulos bilingües en directo para todo lo que reproduce tu ordenador; motores locales o en la nube, gratis y de código abierto',
    pt: 'Legendas bilíngues ao vivo para tudo o que o computador toca; motores locais ou na nuvem, grátis e de código aberto',
    ar: 'ترجمة حية بلغتين لكل ما يشغّله حاسوبك؛ محركات محلية أو سحابية، مجاني ومفتوح المصدر',
    ko: '컴퓨터에서 재생되는 모든 소리에 이중 언어 실시간 자막. 로컬 또는 클라우드 엔진, 무료 오픈소스',
  },
  reviewSlug: 'tomoru-review',
  lastVerifiedDate: '2026-12-25',
}
