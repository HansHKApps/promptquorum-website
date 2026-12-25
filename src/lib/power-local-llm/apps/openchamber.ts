// Local AI App Directory — OpenChamber, open-source workspace for coding agents built on OpenCode.
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: openchamber.dev (home, privacy policy dated 2026-12-09), github.com/openchamber/openchamber (README, LICENSE MIT,
// SECURITY.md, docs/providers.mdx with Ollama as custom provider, security advisories, release v2.12.0 assets: DMG, EXE, DEB, RPM, AppImage, VSIX).
// No impressum (/impressum serves the home page); privacy policy names no country.
// Last upstream update: 2026-12-24 (release v2.12.0 and commits on main) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openchamber',
  name: 'OpenChamber',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['desktop', 'web', 'cli', 'plugin'],
  locality: 'hybrid', // app and data on your machine; prompts go to the providers you connect (local possible via custom provider)
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // iOS (TestFlight beta) and Android (Canary APK) are pre-release, not listed
  worksWith: null,
  engine: 'external', // uses OpenCode and the model providers connected to it
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 14023,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'openchamber.dev',
  storeLinks: {
    web: 'https://openchamber.dev',
    github: 'https://github.com/openchamber/openchamber',
  },
  installEffort: 'installer',
  installEvidence: 'Release v2.12.0 assets: mac arm64/x64 DMG, win x64/arm64 EXE, linux DEB/RPM/AppImage; README also lists brew cask and winget; checked 2026-12-25',
  tagline: {
    en: 'Open-source desktop and web workspace for coding agents built on OpenCode, with diff review, multi-model runs and remote access',
    de: 'Quelloffene Desktop- und Web-Umgebung für Coding-Agenten auf Basis von OpenCode, mit Diff-Prüfung, Multi-Modell-Läufen und Fernzugriff',
    fr: 'Espace de travail open source, bureau et web, pour agents de code basé sur OpenCode, avec relecture des diffs, exécutions multi-modèles et accès distant',
    ja: 'OpenCodeを基盤にしたコーディングエージェント向けのオープンソースのデスクトップ・Web環境。差分レビュー、複数モデル実行、遠隔操作に対応',
    zh: '基于 OpenCode 的开源编程代理工作台，支持桌面与网页、差异审查、多模型运行和远程访问',
    es: 'Espacio de trabajo de código abierto, de escritorio y web, para agentes de programación sobre OpenCode, con revisión de diffs, varios modelos y acceso remoto',
    pt: 'Ambiente de código aberto, desktop e web, para agentes de programação sobre o OpenCode, com revisão de diffs, vários modelos e acesso remoto',
    ar: 'بيئة عمل مفتوحة المصدر لسطح المكتب والويب لوكلاء البرمجة مبنية على OpenCode، مع مراجعة الفروقات وتشغيل عدة نماذج ووصول عن بُعد',
    ko: 'OpenCode 기반의 오픈소스 데스크톱·웹 코딩 에이전트 작업 환경. diff 검토, 다중 모델 실행, 원격 접속 지원',
  },
  reviewSlug: 'openchamber-review',
  pqReview: { date: '2026-12-25', version: '2.12.0', versionSourceUrl: 'https://github.com/openchamber/openchamber/releases/tag/v2.12.0' },
  mcpSupport: true,
  // Comparison attributes from README + docs, 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, vscode: true, agentMode: true, mcp: true },
  verdict: 'Best for developers who want a graphical, multi-device workspace around OpenCode and keep it updated; limited by a long security advisory history, wide machine access and pre-release phone apps.',
  hqCountry: 'UA',
  hqCountrySource: 'https://github.com/openchamber', // the project's own GitHub organisation profile (and the maintainer's) states Ukraine; privacy policy names no country, no impressum
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/openchamber/openchamber/releases/tag/v2.12.0',
}
