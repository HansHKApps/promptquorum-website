// Local AI App Directory — txtai (layer: rag)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'txtai',
  name: 'txtai',
  categories: ['rag-frameworks', 'embeddings-indexing'],
  interfaces: ['library'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['llama.cpp'],
  engine: 'library',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // per neuml.github.io/txtai/install/ — GPU is optional (default install includes GPU-enabled PyTorch, but a CPU-only PyTorch build is explicitly supported and CPU Docker images are recommended when no GPU is available); no fixed RAM/VRAM floor since it's model-dependent, verified 2026-09-13
  stars: 13843,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['build', 'docs'],
  url: 'github.com/neuml/txtai',
  tagline: {
    en: 'Embedded vector + LLM database in one library',
    de: 'Eingebettete Vektor- und LLM-Datenbank in einer Bibliothek',
    fr: 'Base de données vectorielle et LLM intégrée en une seule bibliothèque',
    ja: '1ライブラリに組み込まれたベクターDB + LLMデータベース',
    zh: '将向量数据库与LLM合为一体的嵌入式库',
    es: 'Base de datos vectorial + LLM integrada en una sola biblioteca',
    pt: 'Banco de dados vetorial + LLM integrado em uma única biblioteca',
    ar: 'قاعدة بيانات متجهات + نموذج لغوي مدمجان في مكتبة واحدة',
    ko: '단일 라이브러리에 통합된 벡터 데이터베이스 + LLM',
  },
  reviewSlug: 'txtai-embedded-vector-database-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/docs on 2026-09-25; a missing key = not stated there, never false.
  // visualBuilder false — README and docs describe only programmatic APIs/embeddings database concepts, no visual builder UI.
  // multiVector confirmed via 11 supported ANN/vector index backends (faiss, hnsw, annoy, ggml, milvus, numpy, torch, turbovec, zvec, pgvector, sqlite-vec) plus custom backends: https://neuml.github.io/txtai/embeddings/configuration/ann/
  compare: { visualBuilder: false, localLlm: true, agents: true, multiVector: true, dockerDeploy: true, apiServer: true },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2026-12-26', // GitHub API: latest release v9.16.0 2026-12-22, last push 2026-12-26, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/neuml/txtai',
}
