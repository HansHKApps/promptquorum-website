// Local AI App Directory — Obot (layer: MCP and LLM gateway, self-hosted or hosted)
// Added 2026-12-25 (not hands-on tested). Facts read 2026-12-25 from obot.ai (home, pricing, privacy policy, terms of use),
// docs.obot.ai v0.30.0 (editions, model providers, network requirements, product analytics, server tester, Docker installation)
// and github.com/obot-platform/obot (README, MIT LICENSE, releases, commits; repo homepage = obot.ai).
// hybrid: commercial model providers and Obot Cloud are options; Ollama and vLLM work as providers on your own network.
// HQ: Obot AI, Inc.; the terms of use choose California law and Santa Clara County courts. No impressum page.
// Last upstream update 2026-12-18 (release v0.30.0; later commits are dependency bumps). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'obot',
  name: 'Obot',
  categories: ['routers-gateways', 'mcp-servers-skills'],
  interfaces: ['web', 'cli'],
  exposesApi: true,
  mcpSupport: true,
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'MIT', // LICENSE and GitHub API spdx_id; licence keys only change limits, sign-in providers and support
  price: 'freemium', // Community free to 100 users and devices; Cloud from $199 a month; Enterprise custom
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // Docker prerequisites in the docs; models run separately
  stars: 1308, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  hqCountry: 'US',
  hqCountrySource: 'https://obot.ai/terms-of-use/',
  url: 'obot.ai',
  storeLinks: { github: 'https://github.com/obot-platform/obot', web: 'https://obot.ai' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README quick start is a single docker run of ghcr.io/obot-platform/obot:latest; release v0.30.0. Production use is documented on Kubernetes, and a hosted cloud version exists.',
  tagline: {
    en: 'Open-source MCP and LLM gateway that controls which models and tools AI clients may use, with policies, budgets and audit logs',
    de: 'Quelloffenes MCP- und LLM-Gateway, das steuert, welche Modelle und Werkzeuge KI-Clients nutzen dürfen, mit Richtlinien, Budgets und Prüfprotokollen',
    fr: 'Passerelle MCP et LLM libre qui contrôle les modèles et outils accessibles aux clients IA, avec règles, budgets et journaux d’audit',
    ja: 'AIクライアントが使えるモデルとツールを管理するオープンソースのMCP・LLMゲートウェイ。ポリシー、予算、監査ログを備えます',
    zh: '开源的 MCP 与 LLM 网关，控制 AI 客户端可用的模型和工具，提供策略、预算和审计日志',
    es: 'Pasarela MCP y LLM de código abierto que controla qué modelos y herramientas usan los clientes de IA, con políticas, presupuestos y auditoría',
    pt: 'Gateway MCP e LLM de código aberto que controla quais modelos e ferramentas os clientes de IA usam, com políticas, orçamentos e auditoria',
    ar: 'بوابة MCP وLLM مفتوحة المصدر تتحكم في النماذج والأدوات المتاحة لعملاء الذكاء الاصطناعي، مع سياسات وميزانيات وسجلات تدقيق',
    ko: 'AI 클라이언트가 쓸 모델과 도구를 통제하는 오픈소스 MCP·LLM 게이트웨이. 정책, 예산, 감사 로그를 제공합니다',
  },
  reviewSlug: 'obot-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.30.0',
    versionSourceUrl: 'https://github.com/obot-platform/obot/releases/tag/v0.30.0',
  },
  // Comparison attributes read 2026-12-25 from docs.obot.ai v0.30.0 (LLM gateway, model providers, routing and fallbacks).
  compare: { openaiApi: true, localModels: true, fallback: true, ollama: true, webUi: true, cliTool: true, dockerDeploy: true },
  verdict: 'Best for teams that need to govern model and MCP tool access in one place and can run containers; limited by settings that must be checked for outbound connections, by user limits in the free edition, and by PromptQuorum not having tested it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/obot-platform/obot/releases/tag/v0.30.0',
}
