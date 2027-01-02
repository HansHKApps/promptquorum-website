// Local AI App Directory — FAISS (layer: vector similarity search library)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against faiss.ai and facebookresearch/faiss (README, INSTALL.md, LICENSE, release v1.16.1, commits).
// Last upstream update: commit 2026-12-30 (read 2027-01-01) -> NOT stale.
// No HQ flag: no privacy policy or imprint found on faiss.ai. No compare keys: a library has none of the server attributes.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'faiss',
  name: 'FAISS',
  categories: ['embeddings-indexing'],
  interfaces: ['library'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: [],
  engine: 'library',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 42179, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'faiss.ai',
  storeLinks: {
    web: 'https://faiss.ai',
    github: 'https://github.com/facebookresearch/faiss',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'INSTALL.md: pip install faiss-cpu (Linux, macOS, Windows); checked 2026-12-25',
  pqReview: { date: '2026-12-25', version: '1.16.1', versionSourceUrl: 'https://github.com/facebookresearch/faiss/releases/tag/v1.16.1' },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/facebookresearch/faiss/commits/main',
  tagline: {
    en: 'Open-source library for similarity search and clustering of dense vectors',
    de: 'Open-Source-Bibliothek für Ähnlichkeitssuche und Clustering dichter Vektoren',
    es: 'Biblioteca de código abierto para búsqueda por similitud y agrupamiento de vectores',
    fr: 'Bibliothèque open source de recherche par similarité et de regroupement de vecteurs',
    ja: '密ベクトルの類似検索とクラスタリングのためのオープンソースライブラリ',
    pt: 'Biblioteca de código aberto para busca por similaridade e agrupamento de vetores',
    ar: 'مكتبة مفتوحة المصدر للبحث بالتشابه وتجميع المتجهات الكثيفة',
    zh: '用于稠密向量相似度搜索和聚类的开源库',
    ko: '밀집 벡터의 유사도 검색과 클러스터링을 위한 오픈소스 라이브러리',
  },
  compare: { apiServer: false, },
  reviewSlug: 'faiss-review',
  verdict: 'Suits developers who want vector search as a building block and keep documents and metadata themselves; not a vector database.',
}
