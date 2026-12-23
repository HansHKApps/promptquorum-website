// Local AI App Directory — FastGPT (layer: self-hostable RAG and visual agent-workflow platform; AI angle = AI Proxy model channels incl. an Ollama guide for local models)
// Added 2026-12-23 from the owner's request (wave 5, chatbots group of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: fastgpt-review.
// Facts read 2026-12-23 from fastgpt.io (home, contact), doc.fastgpt.io (Docker deployment, model configuration, Ollama integration, Community vs Commercial comparison, open source license,
// cloud privacy policy and terms, self-hosted corpus incl. environment variables), the README (README_en.md), LICENSE and the GitHub repo and API
// (labring/FastGPT: Apache-2.0 plus additional conditions, release v4.18.3 published 2026-12-16, last push 2026-12-23).
// Honest AI angle: a platform that routes model traffic through its AI Proxy; the docs say AI Proxy connects OpenAI-compatible APIs, local inference engines and cloud providers, and a docs page
//   shows Ollama for local LLM and embedding models. At least one language model and one embedding model are required. locality 'hybrid', engine 'external'.
// HQ: NO flag. The Cloud privacy policy and terms (doc.fastgpt.io) give only an email contact and name no country, address or governing law; the licence names Sealos (copyright 2023) with no country. Left unset.
// Last upstream update: 2026-12-23 (last push; release v4.18.3 on 2026-12-16) -> NOT stale.
// License: Apache-2.0 with additional conditions (no multi-tenant SaaS without written authorization; do not remove the console logo or copyright). Source-available caveat stated in the review.
// compare: visualBuilder, localLlm, ollama (docs page), agents, multiVector (pgvector/Milvus/Zilliz/OceanBase/SeekDB/OpenGauss per Docker guide), dockerDeploy, apiServer (OpenAPI), mcp (bidirectional MCP, README).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fastgpt',
  name: 'FastGPT',
  categories: ['rag-frameworks', 'workflow-node-builders'],
  interfaces: ['web'], // browser console and shareable chat windows served by your own server
  locality: 'hybrid', // self-hosted knowledge bases and flows; model calls go to whichever channel (local engine or cloud provider) you configure
  platforms: ['selfhosted', 'linux', 'mac', 'win', 'web'], // Docker Compose on Linux, macOS and Windows per the Docker guide; hosted cloud also exists
  worksWith: ['Docker', 'MongoDB', 'PostgreSQL pgvector', 'Milvus', 'Ollama', 'OpenAI API', 'MCP'],
  engine: 'external', // no model bundled; models are connected through AI Proxy channels
  license: 'Apache-2.0 with additional conditions', // LICENSE: no multi-tenant SaaS without authorization, keep console logo/copyright
  price: 'freemium', // Community edition free to self-host; paid Commercial edition and Cloud
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // Docker guide historical sizing: testing 2 cores / 4 GB minimum, 2c8g recommended (without a local model)
  stars: 30222, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['build', 'agent', 'docs'],
  url: 'fastgpt.io',
  storeLinks: { web: 'https://fastgpt.io', github: 'https://github.com/labring/FastGPT' },
  installEffort: 'terminal-setup',
  installEvidence: 'README quick start and doc.fastgpt.io Docker guide: run the install script (`bash <(curl -fsSL https://doc.fastgpt.io/deploy/install.sh)`), then `docker compose up -d`; the stack has the web app, plugin runtime, AI Proxy, MongoDB, RustFS object storage and a vector database; models must be added as channels after first login; checked 2026-12-23',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/labring/FastGPT',
  pqReview: { date: '2026-12-23', version: '4.18.3', versionSourceUrl: 'https://github.com/labring/FastGPT/releases/tag/v4.18.3' },
  compare: { visualBuilder: true, localLlm: true, ollama: true, agents: true, multiVector: true, dockerDeploy: true, apiServer: true, mcp: true },
  tagline: {"en":"Self-hostable RAG and visual agent-workflow platform that routes models through an AI Proxy, with a documented Ollama setup for local models, run with Docker","de":"Selbst hostbare RAG- und visuelle Agenten-Workflow-Plattform, die Modelle über einen AI Proxy anbindet, mit dokumentierter Ollama-Einrichtung für lokale Modelle, per Docker","fr":"Plateforme RAG et de workflows d’agents visuels auto-hébergeable qui route les modèles via un AI Proxy, avec une configuration Ollama documentée pour les modèles locaux, via Docker","ja":"セルフホストできるRAGとビジュアルなエージェントワークフローの基盤。モデルはAI Proxy経由で接続し、ローカルモデル向けにOllamaの設定手順があります。Dockerで実行","zh":"可自托管的 RAG 与可视化智能体工作流平台，模型通过 AI Proxy 接入，文档提供用 Ollama 接入本地模型的步骤，用 Docker 运行","es":"Plataforma RAG y de flujos de agentes visuales autoalojable que enruta los modelos mediante un AI Proxy, con una guía de Ollama para modelos locales, con Docker","pt":"Plataforma RAG e de fluxos de agentes visuais auto-hospedável que roteia os modelos por um AI Proxy, com guia de Ollama para modelos locais, com Docker","ar":"منصة RAG وسير عمل وكلاء مرئية قابلة للاستضافة الذاتية توجّه النماذج عبر AI Proxy، مع دليل Ollama للنماذج المحلية، بتشغيل Docker","ko":"AI Proxy로 모델을 연결하고 로컬 모델용 Ollama 설정 안내가 있는 자체 호스팅 RAG·시각적 에이전트 워크플로 플랫폼. Docker로 실행"},
  reviewSlug: 'fastgpt-review',
  lastVerifiedDate: '2026-12-23',
}
