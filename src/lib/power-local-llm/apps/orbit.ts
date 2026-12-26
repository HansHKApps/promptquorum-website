// Local AI App Directory — ORBIT by Schmitech (layer: self-hosted AI gateway / RAG server)
// Added 2026-12-25 (owner batch b20). No maker outreach; no founder badge.
// Facts read 2026-12-25: GitHub README, docker/README.md, docs/tutorial/before-you-start.md, Releases v2.3.8 (published 2026-12-25), GitHub API.
// schmitech.ca and schmitech.ai were NOT fetched beyond robots.txt: both disallow ClaudeBot / anthropic-ai / Claude-Web (read 2026-12-25).
// No HQ flag: README only says "Maintained by Schmitech"; no privacy policy or impressum could be read.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'orbit',
  name: 'ORBIT',
  categories: ['routers-gateways', 'rag-frameworks'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // self-hosted server; Ollama flavor keeps inference local, cloud flavors send requests to the chosen provider
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI', 'Gemini', 'OpenRouter', 'Cohere', 'MCP', 'Docker'],
  engine: 'external', // uses Ollama (bundled in the Docker flavor) or a hosted provider
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 381,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'docs', 'agent'],
  url: 'schmitech.ca/orbit',
  storeLinks: {
    web: 'https://schmitech.ca/orbit',
    github: 'https://github.com/schmitech/orbit',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README quick start is docker pull + docker run of schmitech/orbit-ollama:latest (bundled Ollama and gemma4:e2b); alternative is the release tarball plus Python 3.12+ and a separate Ollama install; no desktop installer in the release assets named in the README',
  tagline: {
    en: 'Self-hosted AI gateway that exposes one OpenAI-compatible endpoint over your databases, documents and APIs, with a Docker image that bundles Ollama',
    de: 'Selbst gehostetes KI-Gateway mit einem OpenAI-kompatiblen Endpunkt für Datenbanken, Dokumente und APIs, mit Docker-Image samt Ollama',
    fr: 'Passerelle IA auto-hébergée avec un seul point d’accès compatible OpenAI pour vos bases de données, documents et API, avec une image Docker qui inclut Ollama',
    ja: 'データベース、文書、APIに対するOpenAI互換の単一エンドポイントを提供するセルフホスト型AIゲートウェイ。Ollama同梱のDockerイメージあり',
    zh: '自托管 AI 网关，用一个兼容 OpenAI 的端点连接数据库、文档和 API，并提供内置 Ollama 的 Docker 镜像',
    es: 'Pasarela de IA autoalojada con un único punto de acceso compatible con OpenAI para bases de datos, documentos y API, con imagen Docker que incluye Ollama',
    pt: 'Gateway de IA auto-hospedado com um único endpoint compatível com OpenAI para bancos de dados, documentos e APIs, com imagem Docker que inclui o Ollama',
    ar: 'بوابة ذكاء اصطناعي ذاتية الاستضافة بنقطة وصول واحدة متوافقة مع OpenAI لقواعد البيانات والمستندات وواجهات API، مع صورة Docker تضم Ollama',
    ko: '데이터베이스, 문서, API를 하나의 OpenAI 호환 엔드포인트로 연결하는 셀프호스팅 AI 게이트웨이로, Ollama가 포함된 Docker 이미지를 제공합니다',
  },
  reviewSlug: 'orbit-review',
  exposesApi: true,
  mcpSupport: true,
  pqReview: {
    date: '2026-12-25',
    version: '2.3.8',
    versionSourceUrl: 'https://github.com/schmitech/orbit/releases/tag/v2.3.8',
  },
  verdict: 'Best for developers and small teams that want one self-hosted OpenAI-compatible endpoint over their own data with a local Ollama model; limited by a server-style setup with no desktop installer and by default credentials in the tarball install that must be changed.',
  compare: { openaiApi: true, localModels: true, localLlm: true, agents: true, dockerDeploy: true, apiServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/schmitech/orbit/releases/tag/v2.3.8',
}
