// Local AI App Directory — Sim (layer: open-source AI agent workflow builder, self-hostable with Docker/Kubernetes; AI angle = Agent blocks can use provider keys or a model server you run: Ollama, vLLM, LM Studio, LiteLLM)
// Added 2026-12-23 from the owner's request (wave 5, devtools group of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: sim-review.
// Facts read 2026-12-23 from sim.ai (pricing, privacy policy, terms), docs.sim.ai sources in the repo (self-hosting index.mdx, chat.mdx "Local models", scaling.mdx telemetry section, environment-variables.mdx),
// the README and the GitHub API (simstudioai/sim: Apache-2.0 except apps/sim/ee under the Sim Enterprise License; release v0.9.90 published 2026-12-23; last commit 2026-12-23).
// Name/site check: the project is simstudioai/sim, site sim.ai (docs.sim.ai); unrelated to other tools named Sim.
// Honest AI angle: a workflow/agent builder first. Local models are reached through a server the user runs (OLLAMA_URL, VLLM_BASE_URL for vLLM or LM Studio, LITELLM_BASE_URL);
//   Chat/Inbox/Assistant run on a separate "Mothership" service that a self-hosted Sim reaches on Sim Cloud with COPILOT_API_KEY (docs: chat content goes to Sim's model providers).
//   -> locality 'hybrid', engine 'external'.
// HQ: US. Privacy policy (https://www.sim.ai/privacy): "Sim Studio, Inc. is a Delaware corporation with its principal place of business at 80 Langton Street, San Francisco"; terms: California governing law.
// Last upstream update: 2026-12-23 (last commit and release v0.9.90) -> NOT stale (3-month rule).
// Price: Sim Cloud Free/Pro/Max/Enterprise (pricing page); self-hosting free; enterprise features need a license. Review states no dollar amounts.
// compare (workflow-builders segment): visualBuilder, localLlm, ollama (docs "Local models"), dockerDeploy (docs Docker Compose), mcp (README MCP section). apiServer omitted: not confirmed as a local API server.
// Hardware: docs requirements table, evaluation tier: 2 CPU cores, 12 GiB RAM, 20 GiB SSD (before any local model).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sim',
  name: 'Sim',
  categories: ['workflow-node-builders'],
  interfaces: ['web', 'desktop', 'cli'], // web editor served by your own deployment; macOS desktop app; Sim CLI
  locality: 'hybrid', // editor and execution run on your infrastructure; Agent blocks use the provider or local server you set; Chat uses a Sim Cloud service
  platforms: ['selfhosted', 'web', 'mac', 'linux'], // Docker Compose / Helm; hosted Sim Cloud; macOS desktop app
  worksWith: ['Docker', 'PostgreSQL', 'Redis', 'Ollama', 'vLLM', 'LM Studio', 'LiteLLM', 'MCP'],
  engine: 'external', // no model bundled; Agent blocks use provider keys or a model server
  license: 'Apache-2.0 (enterprise features under a separate license)', // GitHub LICENSE + README License section
  price: 'freemium', // Sim Cloud has a free plan and paid plans; self-hosting is free
  hardware: { ramGb: 12, vramGb: null, cpuOnly: true, variesByModel: true }, // docs: evaluation 2 cores / 12 GiB RAM, before a local model
  stars: 30354, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'sim.ai',
  storeLinks: { web: 'https://sim.ai', github: 'https://github.com/simstudioai/sim' },
  installEffort: 'one-command',
  installEvidence: 'README quickstart, checked 2026-12-23: "npx sim-setup" (needs Node.js 20+ and Docker) writes a Compose file and .env and starts Sim on localhost:3000; Docker Compose and Helm guides in docs.sim.ai/platform/self-hosting. Sim Cloud (hosted) and a macOS desktop app also exist; the one-command tier is for the self-hosted server.',
  hqCountry: 'US',
  hqCountrySource: 'https://www.sim.ai/privacy',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/simstudioai/sim',
  mcpSupport: true, // README MCP section: Sim MCP endpoint, and docs "Using MCP tools"
  pqReview: { date: '2026-12-23', version: '0.9.90', versionSourceUrl: 'https://github.com/simstudioai/sim/releases/tag/v0.9.90' },
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, mcp: true },
  tagline: {
    en: 'Open-source AI agent workflow builder you can self-host with Docker; Agent blocks can use a local Ollama, vLLM, LM Studio or LiteLLM server, while the Chat assistant uses Sim Cloud',
    de: 'Open-Source-Builder für KI-Agenten-Workflows zum Selbsthosten mit Docker; Agent-Blöcke können einen lokalen Ollama-, vLLM-, LM-Studio- oder LiteLLM-Server nutzen, der Chat-Assistent läuft über Sim Cloud',
    fr: 'Créateur open source de workflows d’agents IA auto-hébergeable avec Docker ; les blocs Agent peuvent utiliser un serveur local Ollama, vLLM, LM Studio ou LiteLLM, l’assistant de chat passe par Sim Cloud',
    ja: 'DockerでセルフホストできるオープンソースのAIエージェントワークフロービルダー。AgentブロックはローカルのOllama、vLLM、LM Studio、LiteLLMサーバーを利用でき、ChatアシスタントはSim Cloudを使う',
    zh: '可用 Docker 自托管的开源 AI 智能体工作流构建器；Agent 模块可使用本地 Ollama、vLLM、LM Studio 或 LiteLLM 服务器，Chat 助手则使用 Sim Cloud',
    es: 'Creador de flujos de agentes de IA de código abierto, autoalojable con Docker; los bloques Agent pueden usar un servidor local Ollama, vLLM, LM Studio o LiteLLM, y el asistente de chat usa Sim Cloud',
    pt: 'Construtor de fluxos de agentes de IA de código aberto, auto-hospedável com Docker; os blocos Agent podem usar um servidor local Ollama, vLLM, LM Studio ou LiteLLM, e o assistente de chat usa o Sim Cloud',
    ar: 'منشئ مفتوح المصدر لمسارات عمل وكلاء الذكاء الاصطناعي قابل للاستضافة الذاتية بـ Docker؛ تستطيع كتل Agent استخدام خادم Ollama أو vLLM أو LM Studio أو LiteLLM محلي، بينما يستخدم مساعد الدردشة Sim Cloud',
    ko: 'Docker로 직접 호스팅할 수 있는 오픈소스 AI 에이전트 워크플로 빌더. Agent 블록은 로컬 Ollama, vLLM, LM Studio, LiteLLM 서버를 쓸 수 있고 Chat 어시스턴트는 Sim Cloud를 사용함',
  },
  reviewSlug: 'sim-review',
  lastVerifiedDate: '2026-12-23',
}
