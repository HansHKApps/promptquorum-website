// Local AI App Directory — Captionshaper (layer: desktop)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against hollowbit.dev/captionshaper (home, download, changelog, privacy, support), hollowbit.dev studio page
// and github.com/hollowbit-dev/captionshaper (GPL-3.0, releases v1.0.0 to v1.1.2 all 2026-11-11, commits to 2026-12-21).
// Site and privacy page name no country and there is no impressum: HQ not stated, no flag. Stars read from the repo page 2026-12-25 (9).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'captionshaper',
  name: 'Captionshaper',
  categories: ['speech-to-text', 'subtitles-dubbing'],
  interfaces: ['desktop'],
  locality: 'local', // privacy page: recognition runs on the computer; only the one-time speech model download (Hugging Face) and an optional daily GitHub version check
  platforms: ['mac', 'win'], // macOS 12+ on Apple silicon only, Windows 10/11 64-bit
  worksWith: ['Hugging Face'],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // download page: 8 GB RAM recommended; runs on the processor on Windows, GPU on Apple silicon
  stars: 9, // GitHub repo page, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'hollowbit.dev/captionshaper',
  storeLinks: {
    github: 'https://github.com/hollowbit-dev/captionshaper',
    web: 'https://hollowbit.dev/captionshaper/',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: download page v1.1.2 (11 November 2026) offers a Mac .dmg for Apple silicon and a Windows installer; not signed with a paid Apple or Microsoft certificate (right-click Open on macOS, SmartScreen More info then Run anyway on Windows); speech model (about 570 MB) downloads once in the app',
  tagline: {
    en: 'Free offline subtitle app for Mac (Apple silicon) and Windows with an editor and caption styles; installers are unsigned',
    de: 'Kostenlose Offline-Untertitel-App für Mac (Apple Silicon) und Windows mit Editor und Untertitel-Stilen; Installer unsigniert',
    fr: 'Appli gratuite de sous-titres hors ligne pour Mac (Apple silicon) et Windows, avec éditeur et styles ; installeurs non signés',
    ja: 'Mac（Apple silicon）とWindows向けの無料オフライン字幕アプリ。エディタとスタイル付き。インストーラーは署名なし',
    zh: '适用于 Mac（Apple silicon）和 Windows 的免费离线字幕应用，带编辑器和样式；安装包未签名',
    es: 'App gratuita de subtítulos sin conexión para Mac (Apple silicon) y Windows con editor y estilos; instaladores sin firmar',
    pt: 'App gratuito de legendas offline para Mac (Apple silicon) e Windows com editor e estilos; instaladores sem assinatura',
    ar: 'تطبيق ترجمات مجاني دون إنترنت لماك (Apple silicon) وويندوز مع محرّر وأنماط؛ المثبّتات غير موقّعة',
    ko: 'Mac(Apple silicon)과 Windows용 무료 오프라인 자막 앱. 편집기와 스타일 제공, 설치 파일은 서명 없음',
  },
  reviewSlug: 'captionshaper-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.1.2',
    versionSourceUrl: 'https://hollowbit.dev/captionshaper/changelog.html',
  },
  // Comparison attributes (speech-to-text segment) from the website read 2026-12-25 ("99 languages, detected automatically" is the maker's claim; runs on the processor on Windows); a missing key = not stated, never false.
  compare: { languages: 99, cpuUsable: true },
  verdict: 'Best for people who want free offline subtitles with an editor and caption styles on an Apple-silicon Mac or a Windows PC and can accept unsigned installers; limited by the missing Intel Mac build, a one-time model download, accuracy numbers that come only from the maker and a young project whose versions all date from 11 November 2026.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-11', // latest release v1.1.2 (GitHub releases and changelog, read 2026-12-25); later commits were not release changes
  lastUpstreamUpdateSource: 'https://github.com/hollowbit-dev/captionshaper/releases/tag/v1.1.2',
}
