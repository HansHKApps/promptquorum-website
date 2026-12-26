// Local AI App Directory — LlamaIndex (layer: rag)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llamaindex',
  name: 'LlamaIndex',
  categories: ['rag-frameworks'],
  interfaces: ['library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp', 'LM Studio', 'vLLM', 'LocalAI'],
  engine: 'library',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // LlamaIndex is a Python orchestration/RAG framework with no built-in inference engine of its own — per llamaindex.ai and its docs, it routes to whatever LLM backend (local or cloud API) the developer configures, so hardware floor is entirely backend-dependent; no fixed minimum published, checked 2026-09-13
  stars: 53243,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['build', 'docs'],
  url: 'llamaindex.ai',
  tagline: {
    en: 'RAG framework / Python library — foundation for custom builds',
    de: 'RAG-Framework / Python-Bibliothek — Grundlage für eigene Entwicklungen',
    fr: 'Framework RAG / bibliothèque Python — base pour les développements sur mesure',
    ja: 'RAGフレームワーク / Pythonライブラリ — カスタム開発の基盤',
    zh: 'RAG框架/Python库——自定义构建的基础',
    es: 'Framework RAG / biblioteca Python — base para desarrollos personalizados',
    pt: 'Framework RAG / biblioteca Python — base para desenvolvimentos personalizados',
    ar: 'إطار RAG / مكتبة Python — أساس للتطوير المخصص',
    ko: 'RAG 프레임워크 / Python 라이브러리 — 맞춤형 개발의 기반',
  },
  reviewSlug: 'llamaindex-rag-framework-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-25; a missing key = not stated there, never false.
  // visualBuilder is false for the OSS framework — the drag-and-drop "Agent Builder" belongs to LlamaCloud, a separate hosted product, not llama_index itself.
  // dockerDeploy/apiServer confirmed via the Full-Stack Web Application guide (apps "packaged into a Docker container", served via a Flask/FastAPI backend): https://developers.llamaindex.ai/python/framework/understanding/putting_it_all_together/apps/
  compare: { visualBuilder: false, localLlm: true, agents: true, multiVector: true, dockerDeploy: true, apiServer: true },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2026-12-22', // GitHub API: latest release v0.14.26 2026-11-13, last push 2026-12-22, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/run-llama/llama_index',
}
