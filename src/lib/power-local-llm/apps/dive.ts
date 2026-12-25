// Local AI App Directory — Dive by Open Agent Platform (MCP host desktop app).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Sources read 2026-12-25: oaphub.ai (home, download, pricing, privacy, terms), github.com/OpenAgentPlatform/Dive (README, releases,
// commits, compare v0.14.3...main, security advisories). Not installed or tested.
// Last upstream update: 2026-12-17 (substantive commits on main). Latest release 0.14.3 (2026-07-30) does not contain them.
// HQ: OAPHub terms name the law of Taiwan and the Taipei District Court; the privacy policy (covers the Dive app) cites Taiwan's PDPA.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dive',
  name: 'Dive',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local with Ollama; cloud model APIs and the optional OAPHub service send data out
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI-compatible APIs'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // app free (MIT); OAPHub Base $0, Pro $20/month (oaphub.ai/pricing, 2026-12-25)
  hardware: null,
  stars: 1824,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'oaphub.ai',
  storeLinks: {
    web: 'https://oaphub.ai/download',
    github: 'https://github.com/OpenAgentPlatform/Dive',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.14.3 assets and oaphub.ai/download: Dive-electron-0.14.3 mac arm64/x64 .dmg, win x64 .exe (Tauri setup and Electron), Linux AppImage, .deb, .rpm; README says macOS/Linux users install Python and Node.js themselves; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free MIT-licensed MCP desktop app that lets local models through Ollama or cloud models use tools',
    de: 'Kostenlose MCP-Desktop-App unter MIT-Lizenz, mit der lokale Modelle über Ollama oder Cloud-Modelle Werkzeuge nutzen',
    fr: 'Application MCP gratuite sous licence MIT qui donne des outils aux modèles locaux via Ollama ou aux modèles cloud',
    es: 'App MCP de escritorio gratuita con licencia MIT que da herramientas a modelos locales vía Ollama o en la nube',
    pt: 'App MCP gratuito com licença MIT que dá ferramentas a modelos locais via Ollama ou na nuvem',
    ja: 'Ollama経由のローカルモデルやクラウドモデルにツールを使わせる、MITライセンスの無料MCPデスクトップアプリ',
    zh: '采用 MIT 许可证的免费 MCP 桌面应用，让 Ollama 本地模型或云端模型调用工具',
    ar: 'تطبيق MCP مجاني بترخيص MIT يتيح للنماذج المحلية عبر Ollama أو السحابية استخدام الأدوات',
    ko: 'Ollama 로컬 모델이나 클라우드 모델이 도구를 쓰게 해 주는 MIT 라이선스 무료 MCP 데스크톱 앱',
  },
  reviewSlug: 'dive-review',
  pqReview: { date: '2026-12-25', version: '0.14.3', versionSourceUrl: 'https://github.com/OpenAgentPlatform/Dive/releases' },
  // README on 2026-12-25; a missing key = not stated, never false.
  compare: { ollama: true, customEndpoint: true, mcp: true },
  verdict: 'Best for people who want an open-source MCP host with installers for Mac, Windows and Linux; because it can run commands and write files, check for a release newer than 0.14.3 before using it with sensitive data.',
  mcpSupport: true,
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-17',
  lastUpstreamUpdateSource: 'https://github.com/OpenAgentPlatform/Dive/commits/main',
  hqCountry: 'TW',
  hqCountrySource: 'https://oaphub.ai/terms',
}
