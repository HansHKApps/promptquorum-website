// Local AI App Directory — fast-agent (layer: terminal coding agent and agent framework with MCP support)
// Added 2027-01-02 (owner's intake list). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-02 from fast-agent.ai (llama.cpp guide, about page), the evalstate/fast-agent README and docs,
// release v0.11.10 and PyPI fast-agent-mcp.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fast-agent',
  name: 'fast-agent',
  categories: ['terminal-coding-agents', 'agent-frameworks'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid', // hosted providers or local llama.cpp / OpenAI-compatible servers
  platforms: ['mac', 'linux', 'win'], // pyproject classifier: OS Independent
  worksWith: ['llama.cpp', 'Ollama', 'OpenAI', 'Anthropic', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4027, // GitHub API 2027-01-02
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['code', 'agent', 'build'],
  url: 'fast-agent.ai',
  mcpSupport: true,
  storeLinks: {
    web: 'https://fast-agent.ai',
    github: 'https://github.com/evalstate/fast-agent',
  },
  installEffort: 'one-command',
  installEvidence: 'README: `uv tool install -U fast-agent-mcp` (Python 3.12+ and uv); PyPI version 0.11.10; checked 2027-01-02 (not run).',
  tagline: {
    en: 'Open-source terminal agent and MCP client that connects to a running llama.cpp server with one command',
    de: 'Quelloffener Terminal-Agent und MCP-Client, der sich mit einem Befehl an einen laufenden llama.cpp-Server anbindet',
    fr: 'Agent de terminal et client MCP open source qui se connecte à un serveur llama.cpp en une commande',
    ja: '起動中のllama.cppサーバーにコマンド一つで接続できる、オープンソースのターミナルエージェント兼MCPクライアント',
    zh: '开源终端智能体兼 MCP 客户端，一条命令即可连接正在运行的 llama.cpp 服务器',
    es: 'Agente de terminal y cliente MCP de código abierto que se conecta a un servidor llama.cpp con un comando',
    pt: 'Agente de terminal e cliente MCP de código aberto que se conecta a um servidor llama.cpp com um comando',
    ar: 'وكيل طرفية وعميل MCP مفتوح المصدر يتصل بخادم llama.cpp قيد التشغيل بأمر واحد',
    ko: '실행 중인 llama.cpp 서버에 명령 하나로 연결되는 오픈소스 터미널 에이전트 겸 MCP 클라이언트',
  },
  reviewSlug: 'fast-agent-review',
  compare: {
    localLlm: true, // llama.cpp guide and generic provider for Ollama-style endpoints
    ollama: true,
    multiAgent: true, // per README, subagents and workflows
    mcp: true,
    toolCalling: true,
  },
  pqReview: { date: '2027-01-02', version: '0.11.10', versionSourceUrl: 'https://github.com/evalstate/fast-agent/releases/tag/v0.11.10' },
  verdict: 'Fits developers who want a scriptable terminal agent with strong MCP support and local llama.cpp use; it needs Python 3.12+ and uv, and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'not-stated', externalServers: ['llama.cpp', 'Ollama'], sourceUrl: 'https://fast-agent.ai/models/providers/llamacpp/', readDate: '2027-01-02' },
  hqCountry: 'GB',
  hqCountrySource: 'https://fast-agent.ai/ref/about/', // llmindset.co.uk, trading name of barrens consulting ltd, England
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-01', // commits on main, 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/evalstate/fast-agent/commits/main',
}
