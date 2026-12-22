// Local AI App Directory — Chroma (layer: vector database)
// Added 2026-09-18 per the queued Friday batch from the 2026-09-14 cross-check.
// Disambiguation: this is github.com/chroma-core/chroma, the open-source AI
// search/vector database (trychroma.com) — not a color/design tool of the
// same name — disambiguation read from the project README on 2026-09-18.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chroma',
  name: 'Chroma',
  categories: ['vector-databases'],
  interfaces: ['cli', 'library'],
  locality: 'local', // fully self-hostable OSS under Apache-2.0; Chroma's managed Chroma Cloud is being wound down per Chroma's notice (read 2026-12-22); the open-source project continues
  platforms: ['selfhosted'], // researched 2026-11-01 — docs.trychroma.com getting-started: `docker run chromadb/chroma` client-server mode; pip install lists no OSes
  worksWith: ['LangChain', 'LlamaIndex'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 29931, // github.com/chroma-core/chroma, read from GitHub's public API on 2026-12-22
  addedDate: '2026-09-18',
  status: 'listed',
  uses: ['build', 'docs'],
  url: 'trychroma.com',
  tagline: {
    en: 'Open-source embedding database and search infrastructure for building RAG and AI-memory applications',
    de: 'Open-Source-Embedding-Datenbank und Suchinfrastruktur für RAG- und KI-Gedächtnis-Anwendungen',
    fr: "Base de données d'embeddings et infrastructure de recherche open source pour construire des applications RAG et de mémoire IA",
    ja: 'RAGやAIメモリアプリケーション構築のためのオープンソース埋め込みデータベース／検索インフラ',
    zh: '开源嵌入数据库与搜索基础设施，用于构建RAG和AI记忆类应用',
    es: 'Base de datos de embeddings e infraestructura de búsqueda de código abierto para construir aplicaciones de RAG y memoria de IA',
    pt: 'Banco de dados de embeddings e infraestrutura de busca open source para construir aplicações de RAG e memória de IA',
    ar: 'قاعدة بيانات تضمينات وبنية بحث مفتوحة المصدر لبناء تطبيقات RAG وذاكرة الذكاء الاصطناعي',
    ko: 'RAG 및 AI 메모리 애플리케이션 구축을 위한 오픈소스 임베딩 데이터베이스 및 검색 인프라',
  },
  reviewSlug: 'chroma-review', // dedicated PromptQuorum review — added 2026-09-18
  // Comparison attributes: each value read from the project's official README/site on 2026-09-20; managedCloud removed after Chroma's Chroma Cloud wind-down notice (published 2026-10-23, reads disabled 2026-12-22, read on 2026-12-22); a missing key = not stated there, never false.
  compare: { metadataFilter: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-18', // GitHub newest activity (last push; release 1.5.9 2026-05-05), read 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/chroma-core/chroma',
}
