// Local AI App Directory — Tiledesk by Tiledesk S.r.l. (layer: self-hosted AI agent and live chat platform)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. Not installed or tested.
// Facts verified 2026-12-25 against: tiledesk.com (home, install, pricing, privacy, terms of service), github.com/Tiledesk/tiledesk
// (README, LICENSE, docker-compose/README.md, docker-compose.yml), Tiledesk/tiledesk-dashboard (integration list, Ollama form),
// Tiledesk/tiledesk-llm README, developer.tiledesk.com (installation, hardware), npm @tiledesk/tiledesk-server (3.9.0, package.json AGPL-3.0 but LICENSE file MIT,
// published 2026-12-18; the GitHub repository it names returned 404).
// Last upstream update: 2026-12-24 (substantive commits in tiledesk-dashboard: tests and bug fixes) -> NOT stale.
// HQ: Italy — privacy policy and Terms of Service state Tiledesk S.r.l., Soleto (LE), Italian law (no separate impressum page; footer
// carries the same registered office).

// 2027-01-01: all github.com/Tiledesk repositories return 404 (org shows no public repositories); GitHub link removed. npm 3.9.1
// (2026-12-28) still downloadable.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tiledesk',
  name: 'Tiledesk',
  categories: ['workflow-node-builders', 'chat-app-bots'],
  interfaces: ['web'], // browser dashboard, Design Studio and chat widget served by your own server
  locality: 'hybrid', // self-hostable; models can be an Ollama/vLLM server or a cloud provider, and the Compose file defaults the OpenAI endpoint
  platforms: ['selfhosted', 'linux', 'web'], // Docker Compose / Helm on a server; hosted cloud also exists
  worksWith: ['Docker', 'Ollama', 'vLLM', 'OpenAI API', 'Anthropic API', 'Google Gemini', 'Groq', 'WhatsApp', 'Telegram', 'MCP'],
  engine: 'external', // no model bundled; the Ollama form asks for the URL of an external Ollama server
  license: 'Server npm package: AGPL-3.0 in package.json, MIT LICENSE file; deployment, dashboard, Design Studio: MIT as read 2026-12-25',
  price: 'freemium', // self-hosting without a licence fee per npm package; cloud Pro and Business plans are paid; enterprise images need credentials
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs give server suggestions; model needs depend on the model
  stars: null, // repository not reachable on 2027-01-01, star count no longer verifiable
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'build', 'serve'],
  url: 'tiledesk.com',
  storeLinks: {
    web: 'https://tiledesk.com',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'github.com/Tiledesk/tiledesk docker-compose/README.md (read 2026-12-25; repository returned 404 on 2027-01-01): download docker-compose.yml with curl, run docker-compose up, then add models in Settings > Integrations; labelled beta; Helm chart for Kubernetes; no desktop installer; checked 2026-12-25',
  tagline: {
    en: 'AI agent and live chat platform with a visual flow builder; self-host it with Docker and connect your own Ollama server',
    de: 'Plattform für KI-Agenten und Live-Chat mit visuellem Flow-Builder; per Docker selbst hosten und eigenen Ollama-Server anbinden',
    fr: "Plateforme d'agents IA et de chat en direct avec éditeur visuel de flux ; auto-hébergement Docker et votre propre serveur Ollama",
    ja: 'ビジュアルなフロービルダーを備えたAIエージェント兼ライブチャット基盤。Dockerで自前運用し、Ollamaサーバーを接続可能',
    zh: '带可视化流程编辑器的 AI 智能体与在线客服平台，可用 Docker 自行托管并连接自己的 Ollama 服务器',
    es: 'Plataforma de agentes de IA y chat en vivo con editor visual de flujos; autoalójala con Docker y conecta tu servidor Ollama',
    pt: 'Plataforma de agentes de IA e chat ao vivo com editor visual de fluxos; hospede com Docker e conecte seu servidor Ollama',
    ar: 'منصة لوكلاء الذكاء الاصطناعي والدردشة المباشرة مع محرر مرئي للتدفقات؛ استضفها عبر Docker واربط خادم Ollama الخاص بك',
    ko: '시각적 플로 빌더를 갖춘 AI 에이전트·라이브 채팅 플랫폼. Docker로 직접 호스팅하고 자체 Ollama 서버를 연결',
  },
  reviewSlug: 'tiledesk-review',
  pqReview: { date: '2027-01-01', version: '3.9.1', versionSourceUrl: 'https://www.npmjs.com/package/@tiledesk/tiledesk-server' },
  // Comparison attributes (workflow-node-builders segment), verified 2026-12-25; missing key = not stated, never false.
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, mcp: true, sharedInbox: true },
  verdict: 'Best for teams that want customer-chat agents with human handoff on their own server and can run a multi-container Docker stack; the Community Compose setup is labelled beta, ships a documented default admin login and is not a local-only setup until you configure your own models. The public GitHub repositories were not reachable on 2027-01-01.',
  hqCountry: 'IT',
  hqCountrySource: 'https://tiledesk.com/privacy-html/',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-28',
  lastUpstreamUpdateSource: 'https://www.npmjs.com/package/@tiledesk/tiledesk-server',
}
