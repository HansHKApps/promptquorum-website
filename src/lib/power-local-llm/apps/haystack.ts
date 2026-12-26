// Local AI App Directory — Haystack (layer: rag)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'haystack',
  name: 'Haystack',
  categories: ['rag-frameworks'],
  interfaces: ['library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp', 'OpenAI API'],
  engine: 'library',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // Python RAG/search framework, no inference engine of its own — hardware floor is entirely the connected model backend's, no fixed minimum at haystack.deepset.ai docs, checked 2026-09-13
  stars: 27215,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['build', 'docs'],
  url: 'haystack.deepset.ai',
  tagline: {
    en: 'Search and RAG framework by deepset',
    de: 'Such- und RAG-Framework von deepset',
    fr: 'Framework de recherche et RAG par deepset',
    ja: 'deepset製の検索・RAGフレームワーク',
    zh: 'deepset出品的搜索与RAG框架',
    es: 'Framework de búsqueda y RAG por deepset',
    pt: 'Framework de busca e RAG pela deepset',
    ar: 'إطار بحث وRAG من deepset',
    ko: 'deepset의 검색 및 RAG 프레임워크',
  },
  reviewSlug: 'haystack-deepset-rag-framework-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-12-13', version: '3.6.0', versionSourceUrl: 'https://github.com/deepset-ai/haystack/releases/tag/v3.6.0' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-25; a missing key = not stated there, never false.
  // visualBuilder false for the OSS framework itself — the drag-and-drop builder is deepset Studio, a separate deepset product, not the haystack repo.
  // multiVector confirmed via the Document Store integrations (Elasticsearch, OpenSearch, Qdrant, Weaviate, Milvus, Chroma, LanceDB, Pinecone, pgvector, MongoDB, Neo4j, ...): https://docs.haystack.deepset.ai/docs/choosing-a-document-store
  // apiServer confirmed via Hayhooks, deepset-ai's own tool for deploying Haystack pipelines as local REST APIs: https://github.com/deepset-ai/hayhooks
  compare: { visualBuilder: false, localLlm: true, agents: true, multiVector: true, dockerDeploy: true, apiServer: true },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2026-12-25', // GitHub API: latest release v3.6.0 2026-12-10, last push 2026-12-25, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/deepset-ai/haystack',
}
