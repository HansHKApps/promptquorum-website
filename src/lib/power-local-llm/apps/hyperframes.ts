// Local AI App Directory — HyperFrames (layer: HTML-to-video framework with a Studio editor app)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against hyperframes.studio (download, pricing), heygen.com/terms and /privacy, and
// github.com/heygen-com/hyperframes (README, docs, release v0.10.71). Website ownership: repo homepage field names
// hyperframes.studio; the repo belongs to HeyGen's verified GitHub organisation.
// Last upstream update: release v0.10.71 and fix commits 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hyperframes',
  name: 'HyperFrames',
  categories: ['video-editing'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // rendering runs on the machine; the Studio agent and generation models are online
  platforms: ['mac', 'win', 'linux', 'web'],
  worksWith: ['MCP', 'Claude Code', 'Codex', 'OpenCode'],
  engine: 'external',
  license: 'Apache-2.0', // the framework; the Studio service falls under HeyGen's Terms
  price: 'freemium',
  hardware: null,
  stars: 113633, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'hyperframes.studio',
  storeLinks: {
    web: 'https://hyperframes.studio',
    github: 'https://github.com/heygen-com/hyperframes',
  },
  installEffort: 'installer',
  installEvidence: 'hyperframes.studio/download: macOS .dmg, Windows .exe (x64), Linux .AppImage/.deb; sign-in with a free HeyGen account required; checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'US', // HeyGen Terms and privacy policy: HeyGen Technology Inc., Los Angeles
  hqCountrySource: 'https://www.heygen.com/privacy',
  tagline: {
    en: 'HTML-to-video framework that renders on your computer, plus a Studio app; free-plan output is non-commercial per HeyGen’s Terms',
    de: 'HTML-zu-Video-Framework mit Rendern auf dem eigenen Rechner plus Studio-App; Gratis-Ausgaben laut HeyGen nicht-kommerziell',
    fr: 'Framework HTML vers vidéo avec rendu sur votre machine et application Studio ; sorties gratuites non commerciales selon HeyGen',
    es: 'Framework de HTML a vídeo que renderiza en tu equipo, con app Studio; las salidas gratuitas son no comerciales según HeyGen',
    pt: 'Framework de HTML para vídeo que renderiza no seu PC, com app Studio; saídas grátis são não comerciais segundo a HeyGen',
    ja: 'HTMLを手元で動画化するフレームワークとStudioアプリ。HeyGenの規約上、無料プランの出力は非商用です',
    zh: '在本机把 HTML 渲染成视频的框架，另有 Studio 应用；按 HeyGen 条款，免费版成品仅限非商用',
    ar: 'إطار يحوّل HTML إلى فيديو على حاسوبك مع تطبيق Studio؛ مخرجات الخطة المجانية غير تجارية وفق شروط HeyGen',
    ko: 'HTML을 내 컴퓨터에서 영상으로 렌더링하는 프레임워크와 Studio 앱. HeyGen 약관상 무료 결과물은 비상업용',
  },
  reviewSlug: 'hyperframes-review',
  pqReview: { date: '2027-01-01', version: '0.10.85', versionSourceUrl: 'https://github.com/heygen-com/hyperframes/releases/tag/v0.10.85' },
  // Topic comparison attributes from the project pages on 2026-12-25; a missing key = not stated, never false.
  compare: { timeline: true, captions: true, voiceover: true, mcp: true },
  verdict: 'Best for developers who want scripted video rendering on their own computer; per HeyGen’s Terms, output from the free Studio plan is for non-commercial use, and the Studio app needs an account and online models.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // last push, GitHub API 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/heygen-com/hyperframes/commits/main',
}
