// Local AI App Directory — Dossier (layer: self-hosted job search and resume app)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25: dossier.aien.me, GitHub README/releases/PRIVACY.md/SECURITY.md/wiki, issue 196.
// Version 1.16.0 (2026-12-13, also the latest main commit) -> not stale. No company or country in PRIVACY.md and no impressum: no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dossier',
  name: 'Dossier',
  categories: ['writing-email'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['win', 'linux', 'selfhosted'], // desktop app is Windows and Linux only (dossier.aien.me: "there's no version for macOS yet", read 2026-12-26); Mac users run it with Docker, covered by selfhosted
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 6342,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'agent'],
  mcpSupport: true,
  url: 'dossier.aien.me',
  storeLinks: {
    web: 'https://dossier.aien.me',
    github: 'https://github.com/AienTech/dossier',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.16.0 ships Dossier-1.16.0-win-x64.exe (unsigned), -linux-amd64.deb and -linux-x86_64.AppImage; no macOS app (Docker or Node.js instead); checked 2026-12-25',
  tagline: {
    en: 'AGPL job search app that drafts tailored resumes and cover letters and tracks applications; works with Ollama or LM Studio',
    de: 'Bewerbungs-App unter AGPL für angepasste Lebensläufe, Anschreiben und Nachverfolgung; läuft mit Ollama oder LM Studio',
    es: 'App AGPL de búsqueda de empleo que redacta CV y cartas a medida y sigue candidaturas; funciona con Ollama o LM Studio',
    fr: 'Application AGPL de recherche d’emploi : CV et lettres ciblés, suivi des candidatures ; compatible Ollama et LM Studio',
    ja: '求人に合わせた履歴書とカバーレターを下書きし応募を管理するAGPLアプリ。OllamaとLM Studioに対応',
    pt: 'App AGPL de busca de emprego que redige currículos e cartas sob medida e acompanha candidaturas; funciona com Ollama ou LM Studio',
    ar: 'تطبيق AGPL للبحث عن عمل يصوغ سيرًا ورسائل مخصصة ويتتبّع الطلبات، ويعمل مع Ollama أو LM Studio',
    zh: 'AGPL 求职应用：起草定制简历和求职信并跟踪申请，支持 Ollama 和 LM Studio',
    ko: '맞춤 이력서와 자기소개서를 작성하고 지원을 관리하는 AGPL 구직 앱. Ollama와 LM Studio 지원',
  },
  reviewSlug: 'dossier-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.16.0',
    versionSourceUrl: 'https://github.com/AienTech/dossier/releases/tag/v1.16.0',
  },
  compare: { resumeBuilder: true, emailTools: true, ollama: true, customEndpoint: true, mcp: true, },
  verdict: 'Best for a single job seeker who wants tailored resumes and application tracking on their own hardware; with a hosted model, resume import sends the whole file text to the provider.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/AienTech/dossier/releases',
}
