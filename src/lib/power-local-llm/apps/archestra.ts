// Local AI App Directory — Archestra (archestra-ai/archestra), self-hosted AI platform: chat, LLM gateway, MCP registry, agents.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: README, LICENSE.md, releases, archestra.ai docs (quickstart, pricing, providers), about, privacy.
// HQ: no primary source names one country (about page: London, Montreal, Warsaw, Yerevan) -> no flag.
// Last upstream update: platform-v1.5.13 (2027-01-01), commits 2027-01-02 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'archestra',
  name: 'Archestra',
  categories: ['routers-gateways', 'mcp-servers-skills', 'general-chat-clients', 'enterprise-compliance'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['selfhosted', 'web'],
  worksWith: ['Ollama', 'vLLM', 'OpenAI-compatible APIs', 'MCP'],
  engine: 'external',
  license: 'AGPL-3.0 / Enterprise',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4516,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['chat', 'agent', 'build'],
  url: 'archestra.ai',
  storeLinks: {
    web: 'https://archestra.ai',
    github: 'https://github.com/archestra-ai/archestra',
  },
  installEffort: 'one-command',
  installEvidence: 'README/quickstart: docker run ... archestra/platform; checked 2027-01-02 (not run)',
  exposesApi: true,
  tagline: {
    en: 'Self-hosted platform with chat, LLM gateway, MCP registry and agents under shared controls',
    de: 'Selbst gehostete Plattform mit Chat, LLM-Gateway, MCP-Verzeichnis und Agenten unter gemeinsamen Regeln',
    fr: 'Plateforme auto-hébergée : chat, passerelle LLM, registre MCP et agents sous contrôle commun',
    es: 'Plataforma autoalojada con chat, pasarela LLM, registro MCP y agentes con controles comunes',
    pt: 'Plataforma auto-hospedada com chat, gateway de LLM, registro MCP e agentes com controles comuns',
    ja: 'チャット、LLMゲートウェイ、MCP登録、エージェントを備えたセルフホスト基盤',
    zh: '自托管平台：聊天、LLM 网关、MCP 注册表与智能体统一管控',
    ar: 'منصة ذاتية الاستضافة للمحادثة وبوابة النماذج وسجل MCP والوكلاء بضوابط موحّدة',
    ko: '채팅, LLM 게이트웨이, MCP 레지스트리, 에이전트를 갖춘 셀프 호스팅 플랫폼',
  },
  reviewSlug: 'archestra-review',
  pqReview: { date: '2027-01-02', version: '1.5.13', versionSourceUrl: 'https://github.com/archestra-ai/archestra/releases/tag/platform-v1.5.13' },
  compare: { openaiApi: true, localModels: true, mcpGateway: true, webUi: true, dockerDeploy: true, ollama: true, mcp: true, multiUser: true, customEndpoint: true },
  verdict: 'Best for teams that want governed chat, MCP tools and agents on their own servers; pin a version and check the licence for your team size.',
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama', 'vLLM'], sourceUrl: 'https://github.com/archestra-ai/archestra', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-02',
  lastUpstreamUpdateSource: 'https://github.com/archestra-ai/archestra/commits/main',
}
