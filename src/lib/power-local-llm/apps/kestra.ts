// Local AI App Directory — Kestra (layer: self-hosted workflow orchestration with AI agents)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against kestra.io (home, pricing, docs: AI Copilot, AI agents, installation, usage reporting, security
// hardening, privacy policy, about) and github.com/kestra-io/kestra (README, LICENSE Apache-2.0, releases, commits, advisories).
// HQ FR: kestra.io/privacy-policy names Kestra Technologies, La Madeleine, France, as data controller (about page: US and France).
// No impressum or terms page found (kestra.io/legal, /terms = 404). No Enterprise price published.
// Last upstream update: 2026-12-24 (commits on develop; release v2.1.2 on 2026-12-22) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kestra',
  name: 'Kestra',
  categories: ['workflow-node-builders'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // self-hosted; AI steps use Ollama or hosted providers; Copilot uses a Kestra-hosted free tier until a provider is set
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'Gemini API', 'MCP', 'Docker', 'Kubernetes'],
  engine: 'external',
  license: 'Apache 2.0', // open-source edition; Enterprise/Cloud features are commercial
  price: 'freemium',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null }, // docs: at least 2 vCPUs and 4 GiB
  stars: 30602, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'kestra.io',
  storeLinks: {
    web: 'https://kestra.io',
    github: 'https://github.com/kestra-io/kestra',
  },
  installEffort: 'one-command',
  installEvidence: 'README and kestra.io/docs/quickstart: one "docker run ... kestra/kestra:latest-slim server local" command; standalone JAR needs Java 25+; checked 2026-12-25',
  tagline: {
    en: 'Self-hosted workflow orchestrator: YAML flows with a web UI, AI agents and an MCP server; AI steps can use Ollama',
    de: 'Selbst gehosteter Workflow-Orchestrator: YAML-Flows mit Web-Oberfläche, KI-Agenten und MCP-Server; KI-Schritte mit Ollama möglich',
    fr: 'Orchestrateur de workflows auto-hébergé : flux YAML avec interface web, agents d’IA et serveur MCP ; étapes d’IA possibles avec Ollama',
    es: 'Orquestador de flujos autoalojado: YAML con interfaz web, agentes de IA y servidor MCP; los pasos de IA pueden usar Ollama',
    pt: 'Orquestrador de fluxos auto-hospedado: YAML com interface web, agentes de IA e servidor MCP; etapas de IA podem usar Ollama',
    ja: 'セルフホスト型ワークフロー基盤。YAMLのフローにWeb UI、AIエージェント、MCPサーバーを備え、AI手順はOllamaに対応',
    zh: '可自托管的工作流编排器：YAML 流程配 Web 界面、AI 智能体和 MCP 服务器，AI 步骤可用 Ollama',
    ar: 'منسّق سير عمل مستضاف ذاتيًا: ملفات YAML بواجهة ويب ووكلاء ذكاء اصطناعي وخادم MCP، وخطوات الذكاء الاصطناعي تعمل مع Ollama',
    ko: '셀프 호스팅 워크플로 오케스트레이터. 웹 UI, AI 에이전트, MCP 서버를 갖춘 YAML 플로이며 AI 단계에 Ollama 사용 가능',
  },
  hqCountry: 'FR',
  hqCountrySource: 'https://kestra.io/privacy-policy',
  reviewSlug: 'kestra-review',
  pqReview: { date: '2026-12-25', version: '2.1.2', versionSourceUrl: 'https://github.com/kestra-io/kestra/releases/tag/v2.1.2' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not stated, never false.
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, apiServer: true, mcp: true }, // no-code editor; Ollama provider; REST API; MCP server
  verdict: 'Best for people who want recurring jobs as versioned YAML with optional AI steps and can run a server; SSO, roles and audit logs are paid, and Copilot uses a hosted free tier until a model provider is configured.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/kestra-io/kestra/commits/develop',
}
