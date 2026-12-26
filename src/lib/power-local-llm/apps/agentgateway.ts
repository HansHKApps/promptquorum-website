// Local AI App Directory — Agentgateway (layer: LLM / MCP / A2A gateway)
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts read 2026-12-25: agentgateway.dev (+ docs: Ollama provider, binary/Docker install, UI), README, releases v1.8.1 (2026-12-01) and
// v1.9.0-alpha.1, install script, security advisories, GitHub API. Last substantive commit on main 2026-12-24 -> NOT stale.
// No HQ flag: foundation project (site: Agentic AI Foundation, part of the Linux Foundation); no company address for the project.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agentgateway',
  name: 'Agentgateway',
  categories: ['routers-gateways', 'mcp-servers-skills'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'win', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'Gemini', 'Amazon Bedrock', 'Kubernetes'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 7046,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'agent'],
  url: 'agentgateway.dev',
  storeLinks: {
    web: 'https://agentgateway.dev',
    github: 'https://github.com/agentgateway/agentgateway',
  },
  installEffort: 'one-command',
  installEvidence: 'agentgateway.dev install script (curl | bash) and Windows command; docker run cr.agentgateway.dev/agentgateway; release v1.8.1 assets: darwin-arm64, linux amd64/arm64, windows-amd64 (no darwin-amd64); checked 2026-12-25',
  tagline: {
    en: 'Open source gateway that puts LLM providers, Ollama and MCP tools behind one endpoint, with access rules and guardrails',
    de: 'Open-Source-Gateway, das LLM-Anbieter, Ollama und MCP-Tools hinter einem Endpunkt bündelt, mit Zugriffsregeln und Guardrails',
    fr: 'Passerelle open source qui réunit fournisseurs LLM, Ollama et outils MCP derrière un seul point d’accès, avec règles d’accès et garde-fous',
    ja: 'LLMプロバイダー、Ollama、MCPツールを一つの接続先にまとめ、アクセス規則とガードレールを備えたオープンソースのゲートウェイ',
    zh: '把LLM服务商、Ollama和MCP工具统一到一个端点的开源网关，带访问规则和护栏',
    es: 'Pasarela de código abierto que reúne proveedores LLM, Ollama y herramientas MCP tras un solo punto de acceso, con reglas y barreras',
    pt: 'Gateway de código aberto que reúne provedores de LLM, Ollama e ferramentas MCP em um só ponto de acesso, com regras e guardrails',
    ar: 'بوابة مفتوحة المصدر تجمع مزوّدي LLM وOllama وأدوات MCP خلف نقطة وصول واحدة، مع قواعد وصول وحواجز أمان',
    ko: 'LLM 제공업체, Ollama, MCP 도구를 하나의 엔드포인트로 묶고 접근 규칙과 가드레일을 제공하는 오픈소스 게이트웨이',
  },
  reviewSlug: 'agentgateway-review',
  exposesApi: true,
  mcpSupport: true,
  pqReview: {
    date: '2026-12-25',
    version: '1.8.1',
    versionSourceUrl: 'https://github.com/agentgateway/agentgateway/releases/tag/v1.8.1',
  },
  compare: { openaiApi: true, localModels: true, fallback: true, ollama: true, webUi: true, cliTool: true, dockerDeploy: true },
  verdict: 'Best for teams that already run model servers or MCP tools and want one policy point; limited by a terminal-based setup, no prebuilt Intel Mac binary and authentication that has to be configured.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/agentgateway/agentgateway/commits/main',
}
