// Local AI App Directory — Wren AI (layer: open-source semantic layer + AI context layer for the user's own AI agents; CLI, MCP server and Python SDKs; open core).
// Added 2026-12-23 from the owner's pasted 50-app list (wave 4). No maker outreach; no founder-review badge; not hands-on tested. Review: wren-ai-review.
// Facts read 2026-12-23 from github.com/Canner/WrenAI (README; GitHub API: 18,610 stars, last push 2026-12-23, license field NOASSERTION; release wren-v0.19.0 of 2026-12-18) and PyPI (wrenai 0.19.0, Apache-2.0, Development Status Beta, Python >=3.11.5, only Python 3 classifiers, no OS classifiers).
// README: "Wren is a layer, not another chat UI"; engine/CLI/SDK/skills Apache-2.0 ("free forever, self-hostable"); commercial = Wren AI Cloud / self-hosted Enterprise Plus (row/column-level security, GenBI UI and dashboards, scenario AI harnesses, audit/SLA/VPC/air-gapped).
// Install: README "pip install wrenai" then "npx skills add Canner/WrenAI"; the language model is the user's own agent (Claude Code, Cursor, MCP clients, LangChain); no built-in model found in the README.
// NAME NOTE: the earlier chat-first Docker BI app is now "Wren GenBI Classic" on branch legacy/v1 (tag v1-final), no new features or security fixes; Wren Engine merged into this repo on 2026-05-07.
// HQ: US. Wren Cloud privacy policy (https://www.getwren.ai/privacy-policy, last modified 2026-07-17): "Canner, Inc., 16192 Coastal Highway, Lewes, Delaware 19958, United States".
// Telemetry: that policy says it does not govern a self-hosted deployment except for information sent to the company for licensing, telemetry, support, security or other services; whether the open-source CLI sends telemetry was NOT checked (the review says so).
// Last upstream update: 2026-12-31 (last commit on the default branch, checked 2027-01-01; release wren-v0.19.0 on 2026-12-18) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'wren-ai',
  name: 'Wren AI',
  categories: ['chat-with-data', 'sdks-libraries'],
  interfaces: ['cli', 'library'], // `wren` CLI, MCP server and Python SDKs (wren-langchain, wren-pydantic); no chat UI in the OSS part
  locality: 'hybrid', // engine/CLI run on the user's machine; the language model is whatever the user's own agent uses (local or cloud)
  platforms: ['selfhosted'], // pip package; operating-system support is not stated (PyPI lists only Python 3 classifiers)
  worksWith: ['Claude Code', 'Cursor', 'LangChain', 'MCP', 'PostgreSQL', 'BigQuery', 'Snowflake', 'DuckDB'],
  engine: 'external', // no built-in language model; the user's agent brings the model
  license: 'Apache-2.0', // README / PyPI: engine, CLI, SDKs and skills; open core: Cloud and Enterprise Plus features are commercial
  price: 'freemium', // open-source core free; Wren AI Cloud and Enterprise Plus are commercial (README); prices not checked
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // no requirement stated
  stars: 18610, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'getwren.ai',
  storeLinks: { web: 'https://getwren.ai', github: 'https://github.com/Canner/WrenAI' },
  hqCountry: 'US',
  hqCountrySource: 'https://www.getwren.ai/privacy-policy',
  installEffort: 'one-command',
  installEvidence: 'README Quickstart: "pip install wrenai" (PyPI 0.19.0, Python >=3.11.5, Beta) then "npx skills add Canner/WrenAI"; the agent then runs the onboarding skill. No GitHub Releases installers. checked 2026-12-23',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/Canner/WrenAI',
  pqReview: { date: '2026-12-23', version: '0.19.0', versionSourceUrl: 'https://github.com/Canner/WrenAI/releases/tag/wren-v0.19.0' },
  mcpSupport: true, // README: MCP server included in the Apache-2.0 engine
  // compare (agent-frameworks segment): memory true <- README "local LanceDB memory index with hybrid retrieval"; mcp true <- README "MCP server".
  // localLlm, ollama, multiAgent, toolCalling omitted: Wren has no built-in model and these were not assessed ("—", never "no").
  compare: { memory: true, mcp: true },
  tagline: {"en":"Open-source semantic layer and context layer for your own AI agents, with a CLI, an MCP server and Python SDKs; open core with commercial Cloud and Enterprise Plus","de":"Quelloffene Semantik- und Kontextebene für Ihre eigenen KI-Agenten, mit CLI, MCP-Server und Python-SDKs; Open Core mit kommerziellem Cloud- und Enterprise-Plus-Angebot","fr":"Couche sémantique et de contexte open source pour vos propres agents IA, avec CLI, serveur MCP et SDK Python ; open core avec offres commerciales Cloud et Enterprise Plus","ja":"自分のAIエージェント向けのオープンソースのセマンティック層・コンテキスト層。CLI、MCPサーバー、Python SDKを備え、CloudとEnterprise Plusが商用のオープンコア型","zh":"面向你自己的 AI 智能体的开源语义层和上下文层，提供 CLI、MCP 服务器和 Python SDK；开放核心，Cloud 和 Enterprise Plus 为商业版","es":"Capa semántica y de contexto de código abierto para tus propios agentes de IA, con CLI, servidor MCP y SDK de Python; open core con Cloud y Enterprise Plus comerciales","pt":"Camada semântica e de contexto de código aberto para seus próprios agentes de IA, com CLI, servidor MCP e SDKs Python; open core com Cloud e Enterprise Plus comerciais","ar":"طبقة دلالية وطبقة سياق مفتوحة المصدر لوكلاء الذكاء الاصطناعي لديك، مع CLI وخادم MCP وحزم Python SDK؛ نواة مفتوحة مع Cloud وEnterprise Plus التجاريين","ko":"내 AI 에이전트를 위한 오픈소스 시맨틱 레이어이자 컨텍스트 레이어로, CLI, MCP 서버, Python SDK를 제공하며 Cloud와 Enterprise Plus는 상용인 오픈 코어"},
  verdict: 'Best for data teams and agent builders who want their own AI agents to query company databases through shared, version-controlled metric definitions and are comfortable with Python and the command line; limited by a Beta package with no chat interface, a model and data handling that belong to your own agent, commercial features behind Wren AI Cloud and Enterprise Plus, a frozen legacy Docker app, unchecked telemetry of the open-source CLI, and no hands-on test by PromptQuorum.',
  reviewSlug: 'wren-ai-review',
  lastVerifiedDate: '2026-12-23',
}
