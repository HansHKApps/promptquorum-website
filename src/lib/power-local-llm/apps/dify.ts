// Local AI App Directory — Dify (layer: rag)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dify',
  name: 'Dify',
  categories: ['workflow-node-builders', 'rag-frameworks', 'agent-frameworks'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['web', 'linux', 'mac', 'win'], // self-hosted via Docker Compose: the guide names Docker Desktop for Mac, Docker Desktop for Windows with WSL 2 and Docker Engine on Linux (docs.dify.ai/en/self-host/quick-start/docker-compose, read 2026-12-26)
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'OpenAI API'],
  engine: 'external',
  license: 'Modified Apache 2.0',
  price: 'freemium',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // docs.dify.ai self-host Docker Compose quick-start: stated minimum "CPU >= 2 Core" and "RAM >= 4 GiB" for the self-hosted stack itself; no GPU required unless the user's chosen model backend needs one, verified 2026-09-13
  stars: 160294,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['build', 'agent', 'docs'],
  url: 'dify.ai',
  tagline: {
    en: 'AI workflow builder with RAG and agent support',
    de: 'KI-Workflow-Builder mit RAG- und Agenten-Unterstützung',
    fr: 'Constructeur de workflows IA avec support RAG et agents',
    ja: 'RAGとエージェントサポート付きAIワークフロービルダー',
    zh: '支持RAG和智能体的AI工作流构建工具',
    es: 'Constructor de flujos de trabajo IA con soporte RAG y agentes',
    pt: 'Construtor de fluxos de trabalho IA com suporte RAG e agentes',
    ar: 'منشئ سير عمل ذكاء اصطناعي مع دعم RAG والعملاء الذكيين',
    ko: 'RAG 및 에이전트 지원을 갖춘 AI 워크플로 빌더',
  },
  reviewSlug: 'dify-ai-workflow-builder-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-10-30', version: 'v1.18.0', versionSourceUrl: 'https://github.com/langgenius/dify/releases/tag/1.18.0' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-25; a missing key = not stated there, never false.
  // multiVector confirmed via docker/docker-compose.yaml + docker/.env.example: separate service profiles for weaviate (default), qdrant, pgvector, pgvecto-rs, chroma, oceanbase, couchbase, and others.
  compare: { visualBuilder: true, localLlm: true, agents: true, multiVector: true, dockerDeploy: true, apiServer: true, mcp: true, toolCalling: true },
  lastVerifiedDate: '2026-12-12',
  lastUpstreamUpdate: '2026-12-12', // GitHub last push, read 2026-12-12
  lastUpstreamUpdateSource: 'https://github.com/langgenius/dify',
}
