// Local AI App Directory — Windmill by Windmill Labs (layer: self-hosted workflows and AI agent steps)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against windmill.dev docs (self-hosting, AI providers, AI agents), pricing, terms and privacy pages and
// the windmill-labs/windmill repository (README, LICENSE, docker-compose.yml, instance settings, advisories, release v1.921.0).
// Last upstream update: release v1.921.0 published 2026-12-25 -> NOT stale. HQ unset: no page states a headquarters country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'windmill',
  name: 'Windmill',
  categories: ['workflow-node-builders'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // self-hosted; also sold as a cloud. Local models via Custom AI (docs: ai_generation)
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Docker Compose / Helm
  worksWith: ['Ollama', 'OpenAI API', 'MCP', 'Docker'],
  engine: 'external', // no model is bundled
  license: 'AGPL-3.0 and Apache-2.0; enterprise features and official images include proprietary code',
  price: 'freemium',
  hardware: null, // self-host docs give a sizing rule of thumb only
  stars: 19249, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'windmill.dev',
  storeLinks: {
    web: 'https://www.windmill.dev/',
    github: 'https://github.com/windmill-labs/windmill',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: download docker-compose.yml, Caddyfile and .env, then docker compose up -d; checked 2026-12-25',
  tagline: {
    en: "Self-hosted platform that turns scripts into workflows, internal apps and AI agent steps",
    de: "Selbst gehostete Plattform, die Skripte zu Workflows, internen Apps und KI-Agentenschritten macht",
    fr: "Plateforme auto-hébergée qui transforme des scripts en workflows, applications internes et étapes d’agents IA",
    es: "Plataforma autoalojada que convierte scripts en flujos, aplicaciones internas y pasos de agentes de IA",
    pt: "Plataforma auto-hospedada que transforma scripts em fluxos, apps internos e etapas de agentes de IA",
    ja: "スクリプトをワークフロー、社内アプリ、AIエージェントのステップにするセルフホスト基盤",
    zh: "将脚本变成工作流、内部应用和 AI 智能体步骤的自托管平台",
    ar: "منصة ذاتية الاستضافة تحوّل البرامج النصية إلى سير عمل وتطبيقات داخلية وخطوات وكلاء ذكاء اصطناعي",
    ko: "스크립트를 워크플로, 내부 앱, AI 에이전트 단계로 만드는 셀프 호스팅 플랫폼",
  },
  reviewSlug: 'windmill-review',
  pqReview: { date: '2026-12-25', version: '1.921.0', versionSourceUrl: 'https://github.com/windmill-labs/windmill/releases/tag/v1.921.0' },
  // Comparison attributes from the Windmill docs and README on 2026-12-25; a missing key = not stated, never false.
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, apiServer: true, mcp: true },
  verdict: 'Best for developers who want workflows written as real code on their own server; local model addresses must be allowed first and the free edition has limits.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/windmill-labs/windmill/releases/tag/v1.921.0',
}
