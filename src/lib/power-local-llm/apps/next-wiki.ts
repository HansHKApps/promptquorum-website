// Local AI App Directory — next-wiki: self-hosted Markdown wiki with optional AI chat and agent memory (layer: notes / knowledge base)
// Added 2026-12-25. Facts read 2026-12-25 against agentcontext.link, the GitHub repo hugogu/next-wiki (README, docker-compose.yml, .env.example,
// docs/deployment.md, packages/mcp-server/README.md, AI provider source, LICENSE Apache-2.0) and the GitHub API. No hands-on testing.
// Latest release v0.9.4 published 2026-11-06 = newest default-branch commit date. No company or country stated -> hqCountry unset.
// Local models: the README names "custom OpenAI-compatible endpoints" but no local runtime, so compare.localLlm is left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'next-wiki',
  name: 'next-wiki',
  categories: ['notes-integrations', 'agent-memory'],
  interfaces: ['web'],
  locality: 'hybrid', // wiki and PostgreSQL run on your server; AI goes to whichever provider the admin configures (or none)
  platforms: ['selfhosted'],
  worksWith: ['OpenAI-compatible API', 'OpenRouter', 'Anthropic API', 'MCP', 'PostgreSQL'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no requirement stated
  stars: 6, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  mcpSupport: true,
  uses: ['docs', 'agent'],
  url: 'agentcontext.link',
  storeLinks: {
    github: 'https://github.com/hugogu/next-wiki',
    web: 'https://agentcontext.link',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README "Quick start with Docker": git clone, cp .env.example .env, docker compose up -d --build (builds the web image; PostgreSQL 16 with pgvector); no installer; checked 2026-12-25 (not run)',
  tagline: {
    en: 'Self-hosted Markdown wiki with revisions, optional AI chat with citations and MCP access for agents, under Apache-2.0',
    de: 'Selbst gehostetes Markdown-Wiki mit Versionsverlauf, optionalem KI-Chat mit Quellenangaben und MCP-Zugriff für Agenten (Apache-2.0)',
    fr: 'Wiki Markdown auto-hébergé avec historique, chat IA facultatif avec citations et accès MCP pour les agents, sous Apache-2.0',
    ja: '版管理、出典付きの任意のAIチャット、エージェント向けMCPを備えた、Apache-2.0のセルフホスト型Markdownウィキ',
    zh: '自托管 Markdown 维基：版本历史、可选的带引用 AI 聊天、面向智能体的 MCP 访问，Apache-2.0 许可',
    es: 'Wiki Markdown autoalojado con revisiones, chat de IA opcional con citas y acceso MCP para agentes, bajo Apache-2.0',
    pt: 'Wiki Markdown auto-hospedada com revisões, chat de IA opcional com citações e acesso MCP para agentes, sob Apache-2.0',
    ar: 'ويكي Markdown مستضاف ذاتيًا بسجل مراجعات ودردشة ذكاء اصطناعي اختيارية مع الاستشهادات ووصول MCP للوكلاء، برخصة Apache-2.0',
    ko: '개정 이력, 출처가 표시되는 선택형 AI 채팅, 에이전트용 MCP를 갖춘 Apache-2.0 셀프호스팅 Markdown 위키',
  },
  reviewSlug: 'next-wiki-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.9.4',
    versionSourceUrl: 'https://github.com/hugogu/next-wiki/releases/tag/v0.9.4',
  },
  compare: { noteApp: 'next-wiki (its own wiki)', semanticSearch: true, chatNotes: true, mcp: true }, // README: hybrid keyword + semantic retrieval, Wiki AI chat
  verdict: 'Best for people who want to run their own wiki that also serves as agent memory and are comfortable with Docker; limited by an early 0.x release, default keys and passwords in the Compose file that must be changed, local model use only through a custom OpenAI-compatible endpoint, and a single maintainer.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-06', // release v0.9.4 and newest default-branch commit (GitHub API, read 2026-12-25)
  lastUpstreamUpdateSource: 'https://github.com/hugogu/next-wiki/releases',
}
