// Local AI App Directory — OpenBitFun (layer: local agent workspace for code and everyday tasks)
// Added 2026-12-25 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: openbitfun.com, github.com/openBitFun/OpenBitFun (GCWing/OpenBitFun redirects there;
// README, LICENSE, SECURITY.md, relay FAQ, verify-downloads, permission code and help page at tag v2.0.0-preview,
// release v2.0.0-preview assets, commits, open issues 3733/3971). Nothing installed or run.
// Local-model support: "Custom endpoint" setting with base URL; no named Ollama preset or setup guide found.
// HQ: no privacy policy or imprint found -> no flag.
// Last upstream update: 2026-12-25 (commits; latest release v2.0.0-preview 2026-12-17) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openbitfun',
  name: 'OpenBitFun',
  categories: ['autonomous-agents', 'terminal-coding-agents'],
  interfaces: ['desktop', 'cli', 'web'],
  locality: 'hybrid', // runs on your machine; model providers and the optional account relay are online services
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'external', // ships no model; you connect a provider or a custom endpoint
  license: 'MIT',
  price: 'free',
  hardware: null, // no requirement published
  stars: 5026, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  url: 'openbitfun.com',
  storeLinks: {
    web: 'https://openbitfun.com',
    github: 'https://github.com/openBitFun/OpenBitFun',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Release v2.0.0-preview assets: arm64 and x64 .dmg, x64 .exe and .zip, Linux .AppImage/.deb/.rpm/.tar.gz (x64 and arm64), CLI archives; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free, MIT-licensed agent workspace in Rust for desktop and command line: agents edit files, run commands and use a browser on your computer',
    de: 'Kostenloser Agenten-Arbeitsplatz in Rust (MIT) für Desktop und Kommandozeile: Agenten bearbeiten Dateien, führen Befehle aus und nutzen einen Browser',
    fr: 'Espace de travail gratuit en Rust (MIT) pour bureau et terminal : des agents modifient des fichiers, lancent des commandes et pilotent un navigateur',
    ja: 'Rust製でMITライセンスの無料エージェント環境。デスクトップとCLIで、エージェントがファイル編集、コマンド実行、ブラウザ操作を行う',
    zh: '免费的 MIT 许可 Rust 智能体工作台，提供桌面端和命令行：智能体在你的电脑上编辑文件、执行命令、操作浏览器',
    es: 'Espacio de trabajo gratuito en Rust (MIT) para escritorio y terminal: agentes que editan archivos, ejecutan comandos y usan un navegador',
    pt: 'Ambiente de agentes gratuito em Rust (MIT) para desktop e terminal: agentes editam arquivos, executam comandos e usam um navegador',
    ar: 'بيئة عمل مجانية للوكلاء بلغة Rust وبرخصة MIT لسطح المكتب وسطر الأوامر: الوكلاء يعدّلون الملفات وينفذون الأوامر ويستخدمون المتصفح',
    ko: 'Rust로 만든 MIT 라이선스 무료 에이전트 작업 공간: 데스크톱과 CLI에서 파일 편집, 명령 실행, 브라우저 사용',
  },
  reviewSlug: 'openbitfun-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.0.0-preview',
    versionSourceUrl: 'https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview',
  },
  // Autonomous-agents segment. codeExecution: terminal tool (SECURITY.md); webBrowsing: built-in browser and browser control (help pages);
  // memory: long-term memory settings (help page). Sandbox and a named Ollama preset are not stated, so they are left unset.
  compare: { codeExecution: true, webBrowsing: true, memory: true },
  verdict: 'Best for people who want one open-source agent app for desktop and terminal and will set permissions first; limited by a source-code default of Full access and by no local-model setup guide that we found.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/openBitFun/OpenBitFun/commits/main',
}
