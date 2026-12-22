// Local AI App Directory — Pinokio (layer: one-click installers; desktop launcher that installs and runs other open-source apps from Git repositories).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: pinokio-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/pinokiocomputer/pinokio (README, LICENSE, package.json, GitHub API, Releases v8.4.1), pinokio.co (home, /privacy, /terms, /docs).
// Notes:
// - Pinokio itself runs no model: it installs and starts other open-source apps by running scripts (README: "Scripts can run anything"), hence engine 'external'.
// - Scripts installed from third-party repositories are not PromptQuorum-reviewed; the README describes an admin vetting process for the "Discover" page (attributed in the review, not repeated as a guarantee).
// - Privacy: the repo's release notes say the program does not transfer information to other networked systems unless the user or installer asks it to. The pinokio.co policy covers the
//   Registry website (accounts, analytics, desktop check-in data such as GPU/RAM/VRAM/system fingerprint), not the desktop app; no traffic was inspected.
// - HQ: the Registry terms are governed by Delaware law with Delaware courts and the privacy policy mentions processing in the United States; the operators are not named. Flag US from the terms.
// - Latest release v8.4.1 (2026-11-24); last push 2026-11-25 ("Linux fix deployment"). Last upstream update 2026-11-25 -> NOT stale (27 days, 3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pinokio',
  name: 'Pinokio',
  categories: ['one-click-installers'],
  interfaces: ['desktop'],
  locality: 'local', // the launcher installs and runs apps on your own machine; individual apps may call cloud services
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Open-source apps from Git repositories'],
  engine: 'external', // runs other apps; no inference engine of its own
  license: 'MIT', // LICENSE file ("Copyright 2023 Pinokio"), GitHub API spdx MIT, 2026-12-22
  price: 'free', // MIT desktop app; Registry terms: "The current Registry code does not include payments, subscriptions, or paid plans" (pinokio.co/terms, 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 8507, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['build'],
  url: 'pinokio.co',
  hqCountry: 'US',
  hqCountrySource: 'https://pinokio.co/terms',
  storeLinks: {
    web: 'https://pinokio.co',
    github: 'https://github.com/pinokiocomputer/pinokio',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v8.4.1 (2026-11-24) assets: Pinokio.exe (Windows), Pinokio-8.4.1.dmg and Pinokio-8.4.1-arm64.dmg (macOS), Pinokio-8.4.1.AppImage, .deb and .rpm (Linux, x64 and arm64). Checked 2026-12-22.',
  compare: { desktopApp: true }, // Electron desktop app (package.json "main": "main.js", electron-builder), v8.4.1, 2026-12-22
  lastUpstreamUpdate: '2026-11-25',
  lastUpstreamUpdateSource: 'https://github.com/pinokiocomputer/pinokio/commits/main',
  pqReview: { date: '2026-12-22', version: '8.4.1', versionSourceUrl: 'https://github.com/pinokiocomputer/pinokio/releases/tag/v8.4.1' },
  tagline: {
    en: 'Free, open-source desktop launcher that installs and runs other open-source AI apps from Git repositories with one click',
    de: 'Kostenloser, quelloffener Desktop-Launcher, der andere Open-Source-KI-Apps aus Git-Repositories mit einem Klick installiert und startet',
    fr: 'Lanceur de bureau gratuit et open source qui installe et lance en un clic d’autres applications d’IA open source issues de dépôts Git',
    ja: 'Gitリポジトリ上の他のオープンソースAIアプリをワンクリックでインストール・起動する、無料のオープンソース製デスクトップランチャー',
    zh: '免费开源的桌面启动器，可一键安装并运行来自 Git 仓库的其他开源 AI 应用',
    es: 'Lanzador de escritorio gratuito y de código abierto que instala y ejecuta con un clic otras apps de IA de código abierto desde repositorios Git',
    pt: 'Lançador de desktop gratuito e de código aberto que instala e executa com um clique outros apps de IA de código aberto de repositórios Git',
    ar: 'مُشغِّل مجاني ومفتوح المصدر لسطح المكتب يثبّت ويشغّل تطبيقات ذكاء اصطناعي مفتوحة المصدر أخرى من مستودعات Git بنقرة واحدة',
    ko: 'Git 저장소의 다른 오픈소스 AI 앱을 클릭 한 번으로 설치하고 실행하는 무료 오픈소스 데스크톱 런처',
  },
  reviewSlug: 'pinokio-review',
  lastVerifiedDate: '2026-12-22',
}
