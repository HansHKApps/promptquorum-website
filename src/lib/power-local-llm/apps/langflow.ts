// Local AI App Directory — Langflow (layer: rag)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'langflow',
  name: 'Langflow',
  categories: ['workflow-node-builders', 'rag-frameworks'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['web', 'mac', 'win'], // Langflow Desktop: macOS 13 or later, Windows .msi (docs.langflow.org/get-started-installation, read 2026-12-26); Docker and uv routes work elsewhere but the docs name no Linux desktop app
  worksWith: ['Ollama', 'OpenAI API'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 2, vramGb: null, cpuOnly: true }, // per docs.langflow.org/deployment-caddyfile official deployment docs: "a dual-core CPU and at least 2GB of RAM" minimum for the flow-builder server itself (8GB+ only if processing local models/embeddings within a flow); no GPU required to run Langflow, verified 2026-09-13
  stars: 157245,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['build'],
  url: 'www.langflow.org', // corrected 2026-09-04: apex langflow.org does not resolve, www does
  tagline: {
    en: 'Visual AI orchestration with RAG components',
    de: 'Visuelle KI-Orchestrierung mit RAG-Komponenten',
    fr: 'Orchestration IA visuelle avec composants RAG',
    ja: 'RAGコンポーネント付きビジュアルAIオーケストレーション',
    zh: '带RAG组件的可视化AI编排工具',
    es: 'Orquestación visual de IA con componentes RAG',
    pt: 'Orquestração visual de IA com componentes RAG',
    ar: 'تنسيق ذكاء اصطناعي بصري مع مكونات RAG',
    ko: 'RAG 컴포넌트를 갖춘 시각적 AI 오케스트레이션',
  },
  reviewSlug: 'langflow-visual-ai-orchestration-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-25; a missing key = not stated there, never false.
  // localLlm confirmed via the dedicated Ollama bundle (component + embeddings): https://docs.langflow.org/bundles-ollama
  compare: { visualBuilder: true, localLlm: true, agents: true, multiVector: true, dockerDeploy: true, apiServer: true, mcp: true },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2026-12-13', // GitHub API (latest release or push, whichever is newer), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/langflow-ai/langflow',
}
