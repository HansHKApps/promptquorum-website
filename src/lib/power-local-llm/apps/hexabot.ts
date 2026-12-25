// Local AI App Directory — Hexabot by Hexastack (layer: self-hosted AI workflow / chatbot platform)
// Added 2026-12-25 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from: hexabot.ai (home, pricing, privacy, terms), docs.hexabot.ai, github.com/hexabot-ai/Hexabot (README, LICENSE.md,
// code), npm @hexabot-ai/cli, hexastack.com. Source-available (FCL-1.0-ALv2), not open source. No impressum page on hexabot.ai;
// the privacy policy names no country; hexastack.com (the company behind Hexabot) lists an address in Tunis.
// Last upstream update: 2026-11-18 = v3.7.0 release commit on main and npm publish (GitHub Releases page is stuck at v2.2.2) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hexabot',
  name: 'Hexabot',
  categories: ['workflow-node-builders', 'agent-frameworks', 'chat-app-bots'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // self-hosted platform; model binding defaults to a cloud provider, OpenAI-compatible endpoint for self-hosted models
  platforms: ['selfhosted', 'web'],
  worksWith: ['OpenAI-compatible API', 'OpenAI API', 'Anthropic API', 'Google Gemini', 'Mistral API', 'Groq'],
  engine: 'external',
  license: 'FCL-1.0-ALv2 (source-available)',
  price: 'freemium', // Community $0 (1 user, 10 workflows); Starter $19, Pro $59, Unlimited $149 per month; hexabot.ai/pricing 2026-12-25
  hardware: null, // no RAM/GPU figure published
  stars: 1168, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent', 'chat'],
  url: 'hexabot.ai',
  storeLinks: {
    web: 'https://hexabot.ai',
    github: 'https://github.com/hexabot-ai/Hexabot',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and docs.hexabot.ai/quickstart/installation: Node.js ^24.22.1, then `npm install -g @hexabot-ai/cli`, `hexabot create my-project`, `hexabot dev`; no installer offered; checked 2026-12-25',
  hqCountry: 'TN',
  hqCountrySource: 'https://hexastack.com',
  mcpSupport: true,
  tagline: {
    en: 'Source-available, self-hosted AI workflow and chatbot platform; free plan for one user and ten workflows',
    de: 'Selbst gehostete, source-available Plattform für KI-Workflows und Chatbots; Gratisplan für 1 Nutzer und 10 Workflows',
    fr: 'Plateforme auto-hébergée à code disponible pour flux IA et chatbots ; offre gratuite pour 1 utilisateur et 10 flux',
    ja: 'AIワークフローとチャットボットのソース公開型セルフホスト基盤。無料プランは1ユーザー・10ワークフロー',
    zh: '源码可见的自托管 AI 工作流与聊天机器人平台；免费版限 1 个用户、10 个工作流',
    es: 'Plataforma autoalojada de código disponible para flujos de IA y chatbots; plan gratis para 1 usuario y 10 flujos',
    pt: 'Plataforma auto-hospedada de código disponível para fluxos de IA e chatbots; plano grátis para 1 usuário e 10 fluxos',
    ar: 'منصة ذاتية الاستضافة ومتاحة المصدر لمسارات الذكاء الاصطناعي وروبوتات المحادثة؛ خطة مجانية لمستخدم و10 مسارات',
    ko: '소스 공개형 자체 호스팅 AI 워크플로·챗봇 플랫폼. 무료 플랜은 사용자 1명, 워크플로 10개',
  },
  reviewSlug: 'hexabot-review',
  pqReview: { date: '2026-12-25', version: 'v3.7.0', versionSourceUrl: 'https://www.npmjs.com/package/@hexabot-ai/cli' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not stated there, never false.
  // `ollama` not set: the v3 provider list has no Ollama entry (local models go through the OpenAI-compatible provider).
  compare: { visualBuilder: true, localLlm: true, dockerDeploy: true, apiServer: true, mcp: true, toolCalling: true, memory: true },
  verdict: 'Best for developers who want to self-host conversation and automation workflows under a source-available licence; limited by a free plan of one user and ten workflows and by a model setup that defaults to a cloud provider.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-18',
  lastUpstreamUpdateSource: 'https://github.com/hexabot-ai/Hexabot',
}
