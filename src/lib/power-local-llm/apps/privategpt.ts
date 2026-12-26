// Local AI App Directory — PrivateGPT (layer: rag)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'privategpt',
  name: 'PrivateGPT',
  categories: ['document-pdf-chat'],
  interfaces: ['web', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp'],
  engine: 'external',
  license: 'Apache 2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per github.com/zylon-ai/private-gpt README + docs.privategpt.dev: PrivateGPT does not run models itself, it connects to an external OpenAI-compatible inference server (Ollama/vLLM/llama.cpp/etc.); no hardware floor stated for the app layer itself beyond Python 3.11-3.13. Verified 2026-09-13
  stars: 57680,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['docs'],
  url: 'github.com/zylon-ai/private-gpt',
  tagline: {
    en: 'Private RAG API layer on top of local model servers',
    de: 'Private RAG-API-Schicht über lokalen Modellservern',
    fr: 'Couche API RAG privée sur serveurs de modèles locaux',
    ja: 'ローカルモデルサーバー上のプライベートRAG API層',
    zh: '构建在本地模型服务器之上的私有RAG API层',
    es: 'Capa de API RAG privada sobre servidores de modelos locales',
    pt: 'Camada de API RAG privada sobre servidores de modelos locais',
    ar: 'طبقة API خاصة لـRAG فوق خوادم النماذج المحلية',
    ko: '로컬 모델 서버 위의 프라이빗 RAG API 계층',
  },
  reviewSlug: 'privategpt-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { localLlm: true, dockerDeploy: true, apiServer: true, multiFormat: true, citations: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-23', // GitHub API: latest release v1.0.1 2026-06-18, last push 2026-12-23, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/zylon-ai/private-gpt',
}
