// Local AI App Directory — LangChain (layer: agent)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'langchain',
  name: 'LangChain',
  categories: ['agent-frameworks', 'sdks-libraries'],
  interfaces: ['library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp', 'vLLM', 'LM Studio'],
  engine: 'library',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // pure orchestration library (langchain.com); no local inference or fixed hardware floor of its own — entirely dependent on the backend (Ollama, llama.cpp, vLLM, LM Studio) the developer wires it to, checked 2026-09-13
  stars: 151065, // github.com/langchain-ai/langchain, GitHub API 2026-12-22
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'langchain.com',
  tagline: {
    en: 'General-purpose LLM application framework',
    de: 'Universelles LLM-Anwendungsframework',
    fr: 'Framework d\'application LLM généraliste',
    ja: '汎用LLMアプリケーションフレームワーク',
    zh: '通用LLM应用框架',
    es: 'Framework de aplicaciones LLM de propósito general',
    pt: 'Framework de aplicações LLM de propósito geral',
    ar: 'إطار تطبيقات نماذج لغوية للأغراض العامة',
    ko: '범용 LLM 애플리케이션 프레임워크',
  },
  compare: { localLlm: true, ollama: true, multiAgent: true, memory: true, toolCalling: true, },
  reviewSlug: 'langchain-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-21', // GitHub API (latest releases langchain==1.7.1 and langchain-core==1.9.6 on 2026-12-21, last push 2026-12-21), read 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/langchain-ai/langchain',
}
