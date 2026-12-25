// Local AI App Directory — Erudi by ERUDI SAS (desktop app for local models and document chat, MIT). Added 2026-12-25.
// Facts read 2026-12-25 from erudi.app (/open-source/desktop, docs/privacy, docs/guides/hardware, /legal, /privacy) and
// github.com/erudi-app/erudi (README, releases, issue #708). No hands-on testing.
// Release v1.4.2 2026-12-08, latest commit 2026-12-24 -> NOT stale.
// HQ FR: erudi.app/legal (ERUDI SAS, Fleurieu-sur-Saône).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'erudi',
  name: 'Erudi',
  categories: ['general-chat-clients', 'document-pdf-chat'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: [],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 16, vramGb: null, cpuOnly: true },
  stars: 5,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'www.erudi.app/open-source/desktop',
  storeLinks: { web: 'https://www.erudi.app/open-source/desktop', github: 'https://github.com/erudi-app/erudi' },
  installEffort: 'installer',
  installEvidence: 'README and download page: notarized .dmg (macOS 14+, Apple Silicon), Setup.exe (Windows), .AppImage (Linux); Windows/Linux unsigned; checked 2026-12-25',
  tagline: {
    en: 'Free desktop app that downloads open models, runs them on your computer and chats with your documents, no server needed',
    de: 'Kostenlose Desktop-App, die offene Modelle lädt, auf Ihrem Rechner ausführt und mit Ihren Dokumenten chattet, ohne Server',
    fr: 'Application gratuite qui télécharge des modèles ouverts, les exécute sur votre ordinateur et discute avec vos documents, sans serveur',
    ja: 'オープンモデルを取得して手元で実行し、文書と会話できる無料デスクトップアプリ。サーバー不要',
    zh: '免费桌面应用，下载开放模型并在本机运行，可与文档对话，无需服务器',
    es: 'Aplicación gratuita que descarga modelos abiertos, los ejecuta en tu equipo y conversa con tus documentos, sin servidor',
    pt: 'Aplicativo gratuito que baixa modelos abertos, executa-os no seu computador e conversa com seus documentos, sem servidor',
    ar: 'تطبيق مكتبي مجاني ينزّل النماذج المفتوحة ويشغّلها على حاسوبك ويحادث مستنداتك دون خادم',
    ko: '오픈 모델을 내려받아 내 컴퓨터에서 실행하고 문서와 대화하는 무료 데스크톱 앱. 서버 불필요',
  },
  hqCountry: 'FR',
  hqCountrySource: 'https://www.erudi.app/legal',
  reviewSlug: 'erudi-review',
  pqReview: { date: '2026-12-25', version: '1.4.2', versionSourceUrl: 'https://github.com/erudi-app/erudi/releases' },
  compare: { builtInEngine: true, fileChat: true, localLlm: true, multiFormat: true, citations: true, desktopApp: true },
  verdict: 'Best for people who want local models and document chat in one installer without setting up a server; limited by unsigned Windows and Linux installers, Linux builds not yet tested by hand on real hardware and no Intel Mac support.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/erudi-app/erudi',
}
