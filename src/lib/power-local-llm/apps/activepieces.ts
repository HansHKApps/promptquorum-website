// Local AI App Directory — Activepieces (layer: workflow automation with AI agents; self-hostable, MIT core + commercial enterprise features, by Activepieces Inc.).
// Added 2026-12-23 from the owner's request (not hands-on tested). Review: activepieces-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-23: activepieces.com (home, pricing, terms, privacy), github.com/activepieces/activepieces (README, LICENSE, GitHub API, Releases, commits, package.json),
// and the docs in the repo's docs/ folder (install/options/docker-compose, install/configure-operate/telemetry, install/configure-operate/enterprise-license,
// admin-guide/guides/setup-ai-providers, ai-capabilities, agents/overview, agents/knowledge, ai/chat, about/license) plus packages/pieces/community/localai.
// Notes:
// - Dedup 2026-12-23: no existing tile or review for Activepieces. Name is unambiguous (activepieces/activepieces; npm scope @activepieces); the other tool people compare it to is n8n (separate tile).
// - Locality 'hybrid': self-hosted (Docker Compose, Helm) or Activepieces Cloud (homepage: runs in Frankfurt). No model is bundled. Docs: the admin provider "Other (OpenAI Compatible)" works with self-hosted
//   models such as Ollama and LM Studio; the pricing page lists "bring your own AI keys" from the Plus plan, not Free. Whether the free self-hosted install can use that provider was NOT verified.
//   A community LocalAI piece (packages/pieces/community/localai) talks to a LocalAI server through a Server URL.
// - AI angle vs not-AI: agents, Chat that builds flows, AI-written steps, knowledge bases and an MCP server are the AI parts; triggers, branches, loops, retries and the integrations ("pieces") are ordinary automation.
// - License: LICENSE = MIT for everything except packages/ee and server/ee (commercial licence); GitHub API shows NOASSERTION because of that split. Docs: enterprise features on a self-hosted instance need a licence.
// - Install: docs recommend `curl -fsSL https://get.activepieces.com | sh` (Docker Compose v2, at least 2 vCPU and 4 GB RAM, Windows via WSL2) -> 'one-command'; a manual Compose route is documented too.
// - HQ flag: US, from the Terms of Service (Activepieces Inc., 95 Third Street, 2nd floor, San Francisco, CA 94103; governing law State of Delaware, section 15.8). Privacy policy names "Activepieces Inc." but no address.
// Last upstream update: 2026-12-23 (newest commit on main bd9daacd6; latest release 0.95.0 on 2026-12-14) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'activepieces',
  name: 'Activepieces',
  categories: ['workflow-node-builders', 'agent-frameworks'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['selfhosted', 'web'],
  worksWith: ['Ollama', 'LM Studio', 'LocalAI', 'OpenAI API', 'Anthropic API', 'MCP', 'Docker', 'PostgreSQL'],
  engine: 'external', // Activepieces bundles no model; admins connect provider keys, an OpenAI-compatible endpoint or the LocalAI piece
  license: 'MIT (core) + commercial enterprise features', // LICENSE: MIT except packages/ee and server/ee, which are under packages/ee/LICENSE
  price: 'freemium', // Community self-hosted is free; pricing page (2026-12-23): Free $0, Plus $20/month, Team $200/month, Ultimate custom
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // docs Docker Compose page: "At least 2 vCPU and 4 GB RAM", not counting any local model
  stars: 26259, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'activepieces.com',
  storeLinks: { web: 'https://www.activepieces.com', github: 'https://github.com/activepieces/activepieces' },
  installEffort: 'one-command',
  installEvidence: 'Docs "Self Host Activepieces" page (read 2026-12-23): one line `curl -fsSL https://get.activepieces.com | sh` writes the config, generates secrets and starts four containers (app, worker, postgres, redis); needs Docker Compose v2 and at least 2 vCPU / 4 GB RAM. A manual `git clone` + `sh tools/deploy.sh` + `docker compose up -d` route is documented as an alternative. The script itself (read 2026-12-23) writes AP_EDITION=ee (free plan until a licence key is activated), AP_EXECUTION_MODE=SANDBOX_CODE_ONLY and AP_TELEMETRY_ENABLED=true. GitHub Releases (0.95.0) carries no downloadable assets.',
  hqCountry: 'US',
  hqCountrySource: 'https://www.activepieces.com/terms',
  mcpSupport: true,
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, mcp: true },
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/activepieces/activepieces/commits/main',
  pqReview: { date: '2026-12-23', version: '0.95.0', versionSourceUrl: 'https://github.com/activepieces/activepieces/releases/tag/0.95.0' },
  tagline: {
    en: 'Open-source workflow automation with AI agents, chat-built flows and an MCP server; self-hostable, connects local models through an OpenAI-compatible endpoint',
    de: 'Open-Source-Workflow-Automatisierung mit KI-Agenten, per Chat erstellten Flows und MCP-Server; selbst hostbar, lokale Modelle über einen OpenAI-kompatiblen Endpunkt',
    fr: 'Automatisation de workflows open source avec agents IA, flux créés par chat et serveur MCP ; auto-hébergeable, modèles locaux via un point d’accès compatible OpenAI',
    ja: 'AIエージェント、チャットで作るフロー、MCPサーバーを備えたオープンソースのワークフロー自動化。セルフホスト可能で、OpenAI互換エンドポイント経由でローカルモデルに接続',
    zh: '开源工作流自动化平台，带 AI 智能体、聊天生成流程和 MCP 服务器；可自托管，通过兼容 OpenAI 的端点连接本地模型',
    es: 'Automatización de flujos de trabajo de código abierto con agentes de IA, flujos creados por chat y servidor MCP; autoalojable, modelos locales mediante un endpoint compatible con OpenAI',
    pt: 'Automação de fluxos de trabalho de código aberto com agentes de IA, fluxos criados por chat e servidor MCP; auto-hospedável, modelos locais por um endpoint compatível com OpenAI',
    ar: 'أتمتة سير عمل مفتوحة المصدر مع وكلاء ذكاء اصطناعي وتدفقات تُنشأ بالمحادثة وخادم MCP؛ قابلة للاستضافة الذاتية وتربط النماذج المحلية عبر نقطة متوافقة مع OpenAI',
    ko: 'AI 에이전트, 채팅으로 만드는 플로우, MCP 서버를 갖춘 오픈소스 워크플로 자동화. 직접 호스팅할 수 있고 OpenAI 호환 엔드포인트로 로컬 모델 연결',
  },
  reviewSlug: 'activepieces-review',
  lastVerifiedDate: '2026-12-23',
}
