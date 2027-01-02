// Local AI App Directory — eScriptorium (scripta). Added 2027-01-02. No maker outreach; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: GitLab README, release v26.10, Docker install wiki, escriptorium.eu/about.
// Last upstream update: 2026-12-28 (commit) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'escriptorium',
  name: 'eScriptorium',
  categories: ['ocr-document-parsing'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['linux', 'mac', 'win', 'selfhosted'],
  worksWith: ['Kraken'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 82,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'escriptorium.eu',
  storeLinks: { web: 'https://escriptorium.eu', github: 'https://gitlab.com/scripta/escriptorium' },
  installEffort: 'terminal-setup',
  installEvidence: 'git clone, edit variables.env, docker compose up (Docker install wiki); Windows via WSL (README); checked 2027-01-02 (not run)',
  tagline: {
    en: 'Open-source web platform for transcribing historical manuscripts and training Kraken models',
    de: 'Open-Source-Webplattform zum Transkribieren alter Handschriften und Trainieren von Kraken-Modellen',
    fr: 'Plateforme web open source pour transcrire des manuscrits anciens et entraîner des modèles Kraken',
    es: 'Plataforma web de código abierto para transcribir manuscritos y entrenar modelos Kraken',
    pt: 'Plataforma web de código aberto para transcrever manuscritos e treinar modelos Kraken',
    ja: '歴史的な手稿の翻刻とKrakenモデルの学習を行うオープンソースのWebツール',
    zh: '用于转写历史手稿并训练 Kraken 模型的开源网页平台',
    ar: 'منصة ويب مفتوحة المصدر لنسخ المخطوطات التاريخية وتدريب نماذج Kraken',
    ko: '역사 필사본 전사와 Kraken 모델 학습을 위한 오픈소스 웹 플랫폼',
  },
  reviewSlug: 'escriptorium-review',
  pqReview: { date: '2027-01-02', version: '26.10', versionSourceUrl: 'https://gitlab.com/scripta/escriptorium/-/releases/v26.10' },
  compare: { inputFormats: 'Images, documents, IIIF manifests', outputFormats: ['ALTO', 'PageXML'], ocr: true, boundingBoxes: true },
  verdict: 'Best for projects transcribing many pages of one hand or script; it is a multi-service server install, and PromptQuorum has not tested it.',
  menuLanguages: { codes: ['en', 'de', 'fr'], sourceUrl: 'https://gitlab.com/scripta/escriptorium/-/tree/develop/app/locale', readDate: '2027-01-02' },
  smallestLlm: { basis: 'not-applicable', sourceUrl: 'https://gitlab.com/scripta/escriptorium', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-28',
  lastUpstreamUpdateSource: 'https://gitlab.com/scripta/escriptorium/-/commits/develop',
  hqCountry: 'FR',
  hqCountrySource: 'https://escriptorium.eu/about/',
}
