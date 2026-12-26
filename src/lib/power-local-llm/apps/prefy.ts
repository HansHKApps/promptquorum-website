// Local AI App Directory — Prefy (layer: desktop + web agent workspace, operator Dear Innovations OÜ, Estonia)
// Added 2026-12-25 after a maker email (the Prefy team proposed it for review; no link exchange, no paid placement). No founder badge.
// Facts read 2026-12-25 from prefy.com (home, /download/*, /changelog, /pricing, /about, /privacy, /terms, /guides/local-llms-with-ollama)
// and the GitHub org Prefy-ai (README, AGENTS.md, LICENSE, repo list via GitHub API). Not installed or tested.
// hybrid: replies come from the AI provider the user picks (own Claude/Codex/Gemini/Grok plans, or a local Ollama / OpenAI-compatible server);
// the workspace (account, memory, connectors, approvals) syncs through Prefy's own service. Local models are one option, not the default.
// The MIT-licensed repo Prefy-ai/prefy is a reference / agent-knowledge repo (README, AGENTS.md, data); it is NOT the app's source code,
// so the app license is 'Proprietary' (no app license text found) and no GitHub link is set in storeLinks.
// Last upstream update: changelog entry dated 2026-12-13 (newest entry) -> NOT stale (gate: within 3 months of 2026-12-25).
// HQ: privacy policy (controller Dear Innovations OÜ, Estonia; complaints to the Estonian Data Protection Inspectorate) and terms
// (governed by the laws of Estonia) -> EE. The GitHub org profile says "United Kingdom"; policy and terms win (owner rule 2026-11-15).
// Closed invite-only beta: public prices are not published yet; Prefy Starter = 100 starter messages.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'prefy',
  name: 'Prefy',
  categories: ['personal-assistants', 'multi-agent-orchestration'],
  interfaces: ['desktop', 'web', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'android', 'web'],
  worksWith: ['Ollama', 'Claude', 'OpenAI', 'Gemini'],
  engine: 'external',
  license: 'Proprietary',
  price: 'freemium', // closed beta: 100 starter messages free; "public prices ... will appear when beta ends" (prefy.com/pricing)
  hardware: null, // macOS app needs Apple Silicon and macOS 12+; no memory floor published
  stars: null, // app source is not public
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'phone'],
  url: 'prefy.com',
  storeLinks: { web: 'https://prefy.com' },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'prefy.com/download/macos (.pkg, Apple Silicon, macOS 12+), /download/windows (Prefy-Setup-x64.exe), /download/linux (AppImage / .deb), checked 2026-12-25.',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://prefy.com/changelog',
  mcpSupport: true, // prefy.com: "40+ direct MCP & OAuth 2.1 connectors"; not tested
  tagline: {
    en: 'Closed-beta agent workspace for Mac, Windows, Linux and Android that uses your own AI plans or a local Ollama server',
    de: 'Agenten-Arbeitsbereich in der Closed Beta für Mac, Windows, Linux und Android mit Ihren KI-Abos oder einem lokalen Ollama-Server',
    fr: 'Espace de travail d’agents en bêta fermée pour Mac, Windows, Linux et Android, avec vos abonnements IA ou un serveur Ollama local',
    ja: 'Mac・Windows・Linux・Android向けのクローズドベータのエージェント作業環境。手持ちのAI契約やローカルのOllamaサーバーを使えます',
    zh: '面向Mac、Windows、Linux和Android的封闭测试版智能体工作区，可使用自己的AI订阅或本地Ollama服务器',
    es: 'Espacio de agentes en beta cerrada para Mac, Windows, Linux y Android, con tus planes de IA o un servidor Ollama local',
    pt: 'Espaço de agentes em beta fechado para Mac, Windows, Linux e Android, com seus planos de IA ou um servidor Ollama local',
    ar: 'مساحة عمل وكلاء في نسخة تجريبية مغلقة لأنظمة Mac وWindows وLinux وAndroid، تعمل باشتراكات الذكاء الاصطناعي لديك أو بخادم Ollama محلي',
    ko: 'Mac·Windows·Linux·Android용 비공개 베타 에이전트 작업 공간. 보유한 AI 요금제나 로컬 Ollama 서버를 사용합니다',
  },
  compare: { localLlm: true, memory: true, toolUse: true, mcp: true, ollama: true, desktopApp: true, webUi: true, approvals: true }, // prefy.com home + /guides/local-llms-with-ollama + /download/linux, 2026-12-25; voice not stated for the app (Telegram voice notes only)
  reviewSlug: 'prefy-review',
  verdict: 'Best for people who already pay for AI plans and want one agent workspace with approval gates, and who accept a closed beta and a hosted account. Local Ollama models are optional; PromptQuorum has not tested it.',
  hqCountry: 'EE',
  hqCountrySource: 'https://prefy.com/privacy',
  lastVerifiedDate: '2026-12-25',
}
