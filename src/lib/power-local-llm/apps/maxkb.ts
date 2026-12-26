// Local AI App Directory — MaxKB (layer: rag)
// Added from apps-to-add.md Section A (approved 2026-09-05).
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'maxkb',
  name: 'MaxKB',
  categories: ['rag-frameworks'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['web', 'linux'],
  worksWith: ['DeepSeek', 'Qwen', 'Ollama', 'OpenAI API'],
  engine: 'external',
  license: 'GPL-3.0',
  price: 'freemium', // Community edition free; Professional paid: ¥48,000 perpetual on maxkb.cn/pricing.html, quote on maxkb.pro/pricing.html (read 2026-12-13)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // docs.maxkb.pro/quick_start: 4 cores, 8 GiB RAM, 100 GiB disk (read 2026-12-13); chat models run in a separate model server
  stars: 23303, // github.com/1Panel-dev/MaxKB, verified via GitHub API 2026-09-05
  addedDate: '2026-09-05',
  status: 'listed',
  uses: ['docs', 'chat', 'agent'],
  url: 'maxkb.pro',
  tagline: {
    en: 'Self-hosted enterprise RAG and agent platform connecting to local DeepSeek and Qwen models',
    de: 'Selbstgehostete Enterprise-RAG- und Agentenplattform mit Anbindung an lokale DeepSeek- und Qwen-Modelle',
    fr: 'Plateforme RAG et d\'agents d\'entreprise auto-hébergée se connectant à des modèles locaux DeepSeek et Qwen',
    ja: 'ローカルのDeepSeekおよびQwenモデルに接続するセルフホスト型エンタープライズRAG・エージェントプラットフォーム',
    zh: '自托管的企业级RAG与代理平台，可连接本地DeepSeek和Qwen模型',
    es: 'Plataforma empresarial de RAG y agentes autoalojada que se conecta a modelos locales DeepSeek y Qwen',
    pt: 'Plataforma empresarial de RAG e agentes auto-hospedada que se conecta a modelos locais DeepSeek e Qwen',
    ar: 'منصة RAG ووكلاء مؤسسية ذاتية الاستضافة تتصل بنماذج DeepSeek وQwen المحلية',
    ko: '로컬 DeepSeek 및 Qwen 모델에 연결되는 자체 호스팅 엔터프라이즈 RAG 및 에이전트 플랫폼',
  },
  pqReview: { date: '2026-12-13', version: 'v3.0.0', versionSourceUrl: 'https://github.com/1Panel-dev/MaxKB/releases/tag/v3.0.0' },
  // Comparison attributes: verified against the official README/docs and the v3.0.0 source on 2026-12-13; a missing key = not stated there, never false.
  // multiVector true — v3.0.0 adds a configurable external vector database (release notes; Milvus backend in apps/knowledge/vector) next to PostgreSQL + pgvector.
  // apiServer confirmed via the OpenAI-compatible per-application API key docs: https://docs.maxkb.pro/dev_manual/APIKey_chat/
  compare: { visualBuilder: true, localLlm: true, agents: true, multiVector: true, dockerDeploy: true, apiServer: true },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2026-12-25', // GitHub API: latest release v3.0.0 2026-12-11, last push 2026-12-25 (default branch v3), read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/1Panel-dev/MaxKB',
  reviewSlug: 'maxkb-review', // dedicated PromptQuorum review — pinned to #1 in the article index
}
