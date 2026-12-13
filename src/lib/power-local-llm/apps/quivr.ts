// Local AI App Directory — Quivr (layer: rag)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'quivr',
  name: 'Quivr',
  categories: ['document-pdf-chat'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['linux', 'mac', 'selfhosted'],
  worksWith: [],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  installEffort: 'terminal-setup',
  installEvidence: 'README and docs, read 2026-12-13: git clone + make dev with Docker Compose, or release Compose bundle with setup.py',
  hardware: { ramGb: 16, vramGb: null, cpuOnly: true }, // docs.quivr.thevibecompany.co/operate/install: single-machine bundle, start with 16 GiB RAM and four vCPUs; text embeddings run on CPU. Verified 2026-12-13
  stars: 39692,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['docs'],
  url: 'github.com/The-Vibe-Company/quivr',
  tagline: {
    en: 'Self-hosted search and alerts engine for documents',
    de: 'Selbst gehostete Engine für Dokumentsuche und Alerts',
    fr: 'Moteur auto-hébergé de recherche et d\'alertes documentaires',
    ja: '自前ホスト型の文書検索・アラートエンジン',
    zh: '自托管的文档搜索与提醒引擎',
    es: 'Motor autoalojado de búsqueda y alertas de documentos',
    pt: 'Motor auto-hospedado de busca e alertas de documentos',
    ar: 'محرك مستضاف ذاتياً للبحث في المستندات والتنبيهات',
    ko: '자체 호스팅 문서 검색·알림 엔진',
  },
  reviewSlug: 'quivr-self-hosted-knowledge-assistant-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: verified against the project's docs on 2026-12-13 (V2); a missing key = not stated there, never false.
  compare: { multiFormat: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-12', // GitHub API (latest commit; latest release v2.29.1 2026-12-10), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/The-Vibe-Company/quivr',
}
