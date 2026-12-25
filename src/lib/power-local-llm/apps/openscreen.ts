// Local AI App Directory — OpenScreen (layer: free open-source screen recorder and demo editor with on-device captions)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against getopenscreen.com (home, docs, privacy, terms) and github.com/getopenscreen/openscreen.
// Same project: the archived original README (github.com/siddharthvaddem/openscreen, 40k stars) points to this continuation;
// openscreen.io is a different product. HQ FR: getopenscreen.com/terms ("maintained by Etienne Lescot, in France").
// Last upstream update: commits on main 2026-12-25; stable release v2.5.0 (2026-12-11) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openscreen',
  name: 'OpenScreen',
  categories: ['video-editing'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['MCP'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null },
  stars: 9984,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'getopenscreen.com',
  storeLinks: { web: 'https://getopenscreen.com', github: 'https://github.com/getopenscreen/openscreen' },
  installEffort: 'installer',
  installEvidence: 'Release v2.5.0 assets: Windows setup exe (x64, arm64), macOS dmg, Linux AppImage/deb/rpm/pacman; Microsoft Store listing linked from README; checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'FR',
  hqCountrySource: 'https://getopenscreen.com/terms/',
  tagline: {
    en: 'Free open-source screen recorder and demo editor with on-device captions',
    de: 'Kostenloser Open-Source-Bildschirmrekorder und Demo-Editor mit Untertiteln auf dem Gerät',
    fr: 'Enregistreur d’écran et éditeur de démos open source gratuit, sous-titres sur l’appareil',
    es: 'Grabador de pantalla y editor de demos gratuito de código abierto con subtítulos en el dispositivo',
    pt: 'Gravador de tela e editor de demos grátis e de código aberto com legendas no aparelho',
    ja: '端末上で字幕を作れる無料のオープンソース画面録画・デモ編集ソフト',
    zh: '免费开源的录屏与演示剪辑软件，字幕在本机生成',
    ar: 'مسجّل شاشة ومحرر عروض مجاني مفتوح المصدر بترجمة على الجهاز',
    ko: '기기에서 자막을 만드는 무료 오픈소스 화면 녹화·데모 편집기',
  },
  reviewSlug: 'openscreen-review',
  pqReview: { date: '2026-12-25', version: '2.5.0', versionSourceUrl: 'https://github.com/getopenscreen/openscreen/releases/tag/v2.5.0' },
  compare: { timeline: true, captions: true, mcp: true },
  verdict: 'Best for people who want quick product demos without a subscription or watermark; download it from the getopenscreen continuation because the original repository is archived, and note the daily anonymous usage count is on until switched off.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/getopenscreen/openscreen/commits/main',
}
