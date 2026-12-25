// Local AI App Directory — Concat (layer: free open-source video editor with local captions and voice tools)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against concatapp.com (home, guides, privacy, terms) and github.com/jub0t/Concat (README, LICENSING.md,
// CODE_SIGNING.md, release v0.2.14). Website ownership: repo homepage field and README name concatapp.com as the official site.
// Last upstream update: release v0.2.14 (2026-12-09), commits on main 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'concat',
  name: 'Concat',
  categories: ['video-editing'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local', // README: everything runs on the machine; models download once. The website hub with accounts is separate
  platforms: ['mac', 'win', 'linux', 'android'], // iOS builds stopped after 0.2.12
  worksWith: ['MCP'],
  engine: 'builtin',
  license: 'AGPL-3.0-or-later', // the code is also offered under a free and a commercial licence (LICENSING.md)
  price: 'free',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // concatapp.com/guides/system-requirements
  stars: 29660, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'concatapp.com',
  storeLinks: {
    web: 'https://concatapp.com',
    github: 'https://github.com/jub0t/Concat',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.2.14 assets: Windows setup.exe/msi, macOS dmg (arm64, x86_64), Linux AppImage/deb/rpm, Android APK; unsigned on Windows and macOS per concatapp.com/guides/install; checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'US', // privacy policy: "Concat is based in the United States"
  hqCountrySource: 'https://concatapp.com/privacy',
  tagline: {
    en: 'Free open-source video editor with on-device captions and voices; Windows and Mac builds are unsigned',
    de: 'Kostenloser Open-Source-Videoeditor mit Untertiteln und Stimmen auf dem Gerät; Windows- und Mac-Builds sind unsigniert',
    fr: 'Éditeur vidéo open source gratuit, sous-titres et voix sur l’appareil ; versions Windows et Mac non signées',
    es: 'Editor de vídeo gratuito de código abierto con subtítulos y voces en el dispositivo; versiones de Windows y Mac sin firmar',
    pt: 'Editor de vídeo grátis e de código aberto com legendas e vozes no aparelho; versões Windows e Mac sem assinatura',
    ja: '端末上で字幕と音声を処理する無料のオープンソース動画編集ソフト。WindowsとMac版は未署名です',
    zh: '免费开源视频剪辑软件，字幕与语音在设备本地处理；Windows 与 Mac 安装包未签名',
    ar: 'محرر فيديو مجاني مفتوح المصدر بترجمة وأصوات على الجهاز؛ نسخ Windows وMac غير موقّعة',
    ko: '기기에서 자막과 음성을 처리하는 무료 오픈소스 영상 편집기. Windows·Mac 빌드는 서명이 없습니다',
  },
  reviewSlug: 'concat-review',
  pqReview: { date: '2026-12-25', version: '0.2.14', versionSourceUrl: 'https://github.com/jub0t/Concat/releases/tag/v0.2.14' },
  // Topic comparison attributes from the README on 2026-12-25; a missing key = not stated, never false.
  compare: { timeline: true, captions: true, voiceover: true, mcp: true },
  verdict: 'Best for creators who want a free timeline editor with captions and voice tools on their own device; the Windows and macOS builds are unsigned, the project calls itself beta and iPhone builds stopped after 0.2.12.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commit on main; latest release v0.2.14 on 2026-12-09
  lastUpstreamUpdateSource: 'https://github.com/jub0t/Concat/commits/main',
}
