// Local AI App Directory — Mastra (layer: TypeScript framework for agents, workflows and memory)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from mastra.ai (docs, pricing, terms, privacy, about) and the GitHub repository mastra-ai/mastra
// (README, LICENSE.md, ee/LICENSE, release @mastra/core@1.91.0, security advisories). No hands-on test.
// HQ: the terms name Kepler Software Inc., a Delaware corporation; the about page says they are based in San Francisco.
// Last upstream update: 2027-01-01 (commits feed read 2027-01-01; release @mastra/core@1.91.0 of 2026-12-18) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mastra',
  name: 'Mastra',
  categories: ['agent-frameworks', 'multi-agent-orchestration'],
  interfaces: ['library'],
  locality: 'hybrid', // framework runs locally; the model is user-chosen (local or cloud); hosted platform optional
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['LM Studio', 'Ollama', 'OpenAI-compatible APIs', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0 (ee parts: Mastra EE)',
  price: 'freemium', // framework free; hosted platform and EE license paid
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // depends on the model; none published
  stars: 30374,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  mcpSupport: true,
  url: 'mastra.ai',
  storeLinks: {
    web: 'https://mastra.ai',
    github: 'https://github.com/mastra-ai/mastra',
  },
  installEffort: 'one-command',
  installEvidence: 'README: npm create mastra@latest (Node.js 22.13+), checked 2026-12-25',
  tagline: {
    en: 'TypeScript framework for agents and workflows; Studio and API are open until you add authentication',
    de: 'TypeScript-Framework für Agenten und Workflows; Studio und API sind ohne Authentifizierung offen',
    fr: 'Framework TypeScript pour agents et workflows ; Studio et API restent ouverts sans authentification',
    ja: 'エージェントとワークフロー用のTypeScriptフレームワーク。認証を追加するまでStudioとAPIは公開状態',
    zh: '用于智能体和工作流的 TypeScript 框架；未配置身份验证时 Studio 和 API 对外开放',
    es: 'Framework TypeScript para agentes y flujos; Studio y API quedan abiertos sin autenticación',
    pt: 'Framework TypeScript para agentes e workflows; Studio e API ficam abertos sem autenticação',
    ar: 'إطار TypeScript للوكلاء وسير العمل؛ ويبقى Studio وAPI مفتوحين دون مصادقة',
    ko: '에이전트와 워크플로용 TypeScript 프레임워크. 인증을 추가하기 전까지 Studio와 API가 열려 있음',
  },
  reviewSlug: 'mastra-review',
  hqCountry: 'US',
  hqCountrySource: 'https://mastra.ai/terms-of-service',
  pqReview: { date: '2026-12-25', version: '1.91.0', versionSourceUrl: 'https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.91.0' },
  // Comparison attributes from the official docs, 2026-12-25 (Ollama via an AI SDK provider package).
  compare: { localLlm: true, ollama: true, multiAgent: true, memory: true, mcp: true, toolCalling: true },
  verdict: 'For TypeScript developers who want agents, workflows and memory in one framework; add authentication before exposing it, telemetry is on by default and some production features need an enterprise license.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/mastra-ai/mastra/commits/main',
}
