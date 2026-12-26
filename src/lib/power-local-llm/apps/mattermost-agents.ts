// Local AI App Directory — Mattermost Agents by Mattermost, Inc. (layer: AI agent plugin for a self-hosted team chat server)
// Added 2026-12-25 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: github.com/mattermost/mattermost-plugin-agents (README, plugin.json, releases, docs/),
// mattermost.com/platform/sovereign-ai/ (mattermost.com/copilot redirects there), /pricing/, /privacy-policy/, /terms-of-use/.
// Notes:
// - HQ country US: the terms of use name California law.
// - No compare block: no comparison segment covers chat-app bots (compare-schema.ts).
// - Latest release 2.16.0 (2026-12-17) -> NOT stale on 2026-12-25 (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mattermost-agents',
  name: 'Mattermost Agents',
  categories: ['chat-app-bots'],
  interfaces: ['plugin'],
  locality: 'hybrid', // self-hosted server plugin; the model can be a self-hosted OpenAI-compatible server or a cloud provider
  platforms: ['selfhosted', 'linux'],
  worksWith: ['Ollama', 'vLLM', 'OpenAI API', 'Claude', 'Gemini', 'Mistral', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0 (enterprise/ directory: Mattermost Source Available License)',
  price: 'freemium', // usable without a license with limits; paid Mattermost licenses unlock more (docs/admin_guide.md)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no figure stated; a local model needs its own hardware
  stars: 259, // GitHub API stargazers_count, read 2026-12-25
  mcpSupport: true, // built-in Mattermost MCP server and remote MCP servers (README; license-gated per admin guide)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'mattermost.com/platform/sovereign-ai',
  storeLinks: {
    github: 'https://github.com/mattermost/mattermost-plugin-agents',
    web: 'https://mattermost.com/platform/sovereign-ai/',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and admin guide on 2026-12-25: needs an existing Mattermost Server 12.0.0 or later with PostgreSQL; the plugin .tar.gz is uploaded in the System Console and a model service is configured by hand (the admin guide says Mattermost Server can ship with it pre-installed).',
  tagline: {
    en: 'Plugin that adds AI agents to a self-hosted Mattermost server, with your own or a cloud model; many features need a paid license.',
    de: 'Plugin für KI-Agenten auf einem selbst gehosteten Mattermost-Server, mit eigenem oder Cloud-Modell; vieles braucht eine Bezahllizenz.',
    fr: 'Plugin qui ajoute des agents IA à un serveur Mattermost auto-hébergé, avec votre modèle ou le cloud ; beaucoup exige une licence payante.',
    ja: '自社運用のMattermostにAIエージェントを追加するプラグイン。自前モデルもクラウドも使えますが、多くの機能は有料ライセンスが必要です。',
    zh: '为自托管 Mattermost 服务器添加 AI 代理的插件，可用自有或云端模型；许多功能需要付费许可证。',
    es: 'Plugin que añade agentes de IA a un servidor Mattermost autoalojado, con tu modelo o en la nube; muchas funciones exigen licencia de pago.',
    pt: 'Plugin que adiciona agentes de IA a um servidor Mattermost auto-hospedado, com modelo próprio ou na nuvem; muito exige licença paga.',
    ar: 'إضافة تضم وكلاء ذكاء اصطناعي إلى خادم Mattermost ذاتي الاستضافة، بنموذجك أو بالسحابة؛ وتتطلب ميزات كثيرة ترخيصًا مدفوعًا.',
    ko: '자체 호스팅 Mattermost 서버에 AI 에이전트를 더하는 플러그인입니다. 자체 또는 클라우드 모델을 쓰며 많은 기능에 유료 라이선스가 필요합니다.',
  },
  reviewSlug: 'mattermost-agents-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.16.0',
    versionSourceUrl: 'https://github.com/mattermost/mattermost-plugin-agents/releases/tag/v2.16.0',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://mattermost.com/terms-of-use/',
  verdict: 'Best for organizations already running Mattermost; without a paid license it is a single assistant in direct messages.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, dockerDeploy: true, localLlm: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18', // latest commit on the default branch; release 2.16.0 on 2026-12-17
  lastUpstreamUpdateSource: 'https://github.com/mattermost/mattermost-plugin-agents/commits/master',
}
