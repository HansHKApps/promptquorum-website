// Local AI App Directory — EverOS by EverMind (layer: agent memory server)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/EverMind-AI/EverOS (README, QUICKSTART.md, SECURITY.md, default config,
// release v1.8.0 of 2026-11-25, default-branch feature commits of 2026-12-24) and evermind.ai privacy policy and terms.
// HQ: EverMind, Inc. — terms name the laws and courts of Singapore; the privacy policy says services are provided from Singapore.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'everos',
  name: 'EverOS',
  categories: ['agent-memory', 'sdks-libraries', 'mcp-servers-skills'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid', // Markdown and index are local; extraction and embeddings go to the configured endpoints (hosted by default)
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: null,
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // self-hosted is open source; EverOS Cloud has free and paid plans
  hardware: null,
  stars: 14190, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'build'],
  url: 'evermind.ai/everos',
  storeLinks: {
    web: 'https://evermind.ai/everos',
    github: 'https://github.com/EverMind-AI/EverOS',
  },
  installEffort: 'one-command',
  installEvidence: 'README / QUICKSTART: pip install everos && everos init, then everos server start (Python 3.12+); checked 2026-12-25',
  tagline: {
    en: 'Local-first memory server for AI agents that keeps memories as Markdown files and uses the model providers you configure',
    de: 'Lokal betriebener Gedächtnisserver für KI-Agenten, der Erinnerungen als Markdown ablegt und Ihre Modellanbieter nutzt',
    fr: 'Serveur de mémoire local pour agents IA qui conserve les souvenirs en Markdown et utilise les modèles que vous configurez',
    es: 'Servidor de memoria local para agentes de IA que guarda recuerdos en Markdown y usa los proveedores que configures',
    pt: 'Servidor de memória local para agentes de IA que guarda lembranças em Markdown e usa os provedores que você configurar',
    ja: '記憶をMarkdownで保存し、指定したモデル提供元を使うAIエージェント向けのローカル記憶サーバー',
    zh: '以 Markdown 保存记忆、使用你所配置模型提供方的本地 AI 代理记忆服务器',
    ar: 'خادم ذاكرة محلي لوكلاء الذكاء الاصطناعي يحفظ الذكريات بصيغة Markdown ويستخدم المزوّدين الذين تضبطهم',
    ko: '기억을 Markdown으로 저장하고 설정한 모델 공급자를 사용하는 AI 에이전트용 로컬 메모리 서버',
  },
  reviewSlug: 'everos-review',
  pqReview: { date: '2026-12-25', version: '1.8.0', versionSourceUrl: 'https://github.com/EverMind-AI/EverOS/releases' },
  compare: { localLlm: true, ollama: true, memory: true, mcp: true, cliTool: true, dockerDeploy: true }, // README: any OpenAI-compatible provider or Ollama; everos-mcp
  verdict: 'Best for developers who want file-based memory shared across agents; limited by hosted default providers, keyword-only search with a single LLM key, no built-in authentication and benchmarks PromptQuorum did not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/EverMind-AI/EverOS/commits/main',
  hqCountry: 'SG',
  hqCountrySource: 'https://evermind.ai/terms-of-service',
}
