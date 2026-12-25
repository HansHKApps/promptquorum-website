// Local AI App Directory — Aurora SRE by Arvo AI (layer: incident investigation agent)
// Added 2026-12-25 (batch 13). Independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: aurorasre.ai (home, privacy policy) and the Arvo-AI/aurora repository (README, .env.example,
// docker-compose.yaml, website/docs, cli/) and releases.
// Freshness: release v1.5.40 (2026-12-21); last substantive commit 2026-12-24 -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'aurora-sre',
  name: 'Aurora SRE',
  categories: ['autonomous-agents'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // self-hostable with Ollama; default LLM provider is cloud and the homepage CLI setup uses a hosted server
  platforms: ['mac', 'linux', 'selfhosted'],
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 497,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'aurorasre.ai',
  storeLinks: { web: 'https://www.aurorasre.ai', github: 'https://github.com/Arvo-AI/aurora' },
  installEffort: 'terminal-setup',
  installEvidence: 'repository README and website/docs quickstart: git clone, make init, edit .env, make prod-prebuilt (Docker 24.0+, Compose 2.20+); Helm chart for Kubernetes; checked 2026-12-25',
  installOn: ['mac', 'linux'],
  tagline: {
    en: 'Open-source AI agent that investigates cloud incidents and drafts root cause analyses, self-hostable with Ollama',
    de: 'Quelloffener KI-Agent, der Cloud-Störungen untersucht und Ursachenanalysen entwirft, selbst hostbar mit Ollama',
    fr: 'Agent d’IA open source qui enquête sur les incidents cloud et rédige des analyses de cause racine, auto-hébergeable avec Ollama',
    es: 'Agente de IA de código abierto que investiga incidentes en la nube y redacta análisis de causa raíz; autoalojable con Ollama',
    pt: 'Agente de IA de código aberto que investiga incidentes na nuvem e redige análises de causa raiz, auto-hospedável com Ollama',
    ja: 'クラウド障害を調査し原因分析を下書きするオープンソースのAIエージェント。Ollamaと組み合わせて自己ホスト可能',
    zh: '开源 AI 代理，调查云端故障并起草根因分析，可配合 Ollama 自行部署',
    ar: 'وكيل ذكاء اصطناعي مفتوح المصدر يحقق في أعطال السحابة ويصوغ تحليل السبب الجذري، ويمكن استضافته ذاتيًا مع Ollama',
    ko: '클라우드 장애를 조사하고 근본 원인 분석 초안을 만드는 오픈소스 AI 에이전트. Ollama로 자체 호스팅 가능',
  },
  reviewSlug: 'aurora-sre-review',
  pqReview: { date: '2026-12-25', version: '1.5.40', versionSourceUrl: 'https://github.com/Arvo-AI/aurora/releases/tag/v1.5.40' },
  mcpSupport: true,
  compare: { localLlm: true, ollama: true, codeExecution: true },
  verdict: 'Best for teams that can run Docker or Kubernetes and want incident investigation they can point at a local model; limited because the default model provider is cloud, the homepage CLI setup talks to a hosted server and Docker Compose installs have no separate sandbox pods.',
  hqCountry: 'CA',
  hqCountrySource: 'https://www.aurorasre.ai/privacy-policy', // Arvo AI Ltd., Montreal, Quebec
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/Arvo-AI/aurora/commits/main',
}
