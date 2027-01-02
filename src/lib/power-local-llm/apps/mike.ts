// Local AI App Directory — Mike / MikeOSS (layer: self-hosted legal AI workspace)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from mikeoss.com (home, product, deploy, about, privacy, terms, v2.0.0 post, incident report of 2026-12-13)
// and github.com/open-legal-products/mike (README, LICENSE, docs/local-development.md, docs/deployment.md, release v2.3.0). No hands-on test.
// License: LICENSE file + README say MIT; mikeoss.com/product says AGPL-3.0 (noted in the review).
// HQ: terms of service are governed by New York State law (Open Legal Products, Inc.).
// 2027-01-01: release v2.4.0 (2026-12-29) read; last commit 2026-12-30 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mike',
  name: 'Mike',
  categories: ['contract-review', 'document-pdf-chat', 'legal-compliance'],
  interfaces: ['web', 'plugin'],
  locality: 'hybrid', // local with Ollama when self-hosted; cloud model providers and a hosted demo are also offered
  platforms: ['web', 'selfhosted'],
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4656,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'mikeoss.com',
  storeLinks: { web: 'https://mikeoss.com', github: 'https://github.com/open-legal-products/mike' },
  installEffort: 'terminal-setup',
  installEvidence: 'README and mikeoss.com/deploy: git clone, env files, generated secrets, docker compose pull/up (or Vercel with Supabase); no desktop installer listed; checked 2026-12-25',
  tagline: {
    en: 'Open-source legal AI workspace for document review and drafting, self-hostable with Ollama models',
    de: 'Quelloffener Legal-AI-Arbeitsplatz für Dokumentenprüfung und Entwürfe, selbst hostbar mit Ollama-Modellen',
    fr: 'Espace juridique open source pour la revue et la rédaction, auto-hébergeable avec des modèles Ollama',
    ja: '文書の確認と起案に使うオープンソースの法務AIワークスペース。Ollamaモデルで自社運用可能',
    zh: '用于文件审阅与起草的开源法律 AI 工作区，可配合 Ollama 模型自托管',
    es: 'Espacio legal de código abierto para revisar y redactar documentos, autoalojable con modelos de Ollama',
    pt: 'Espaço jurídico de código aberto para revisão e redação, auto-hospedável com modelos do Ollama',
    ar: 'مساحة عمل قانونية مفتوحة المصدر لمراجعة المستندات وصياغتها، قابلة للاستضافة الذاتية مع نماذج Ollama',
    ko: '문서 검토와 작성을 위한 오픈소스 법률 AI 작업 공간, Ollama 모델로 자체 호스팅 가능',
  },
  reviewSlug: 'mike-review',
  hqCountry: 'US',
  hqCountrySource: 'https://mikeoss.com/terms',
  pqReview: { date: '2027-01-01', version: '2.4.0', versionSourceUrl: 'https://github.com/open-legal-products/mike/releases/tag/v2.4.0' },
  compare: { localLlm: true, multiFormat: true, citations: true, dockerDeploy: true }, // README/product page: Ollama, Office + PDF, page-level citations, Docker Compose
  verdict: 'For legal teams that can run a Docker stack and want local models as a choice; use release 2.4.0, and keep confidential material out of the hosted demo.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/open-legal-products/mike/commits/main',
}
