// Helicone — open-source LLM observability (Helicone/helicone, Apache-2.0).
// Read 2026-12-25 (no hands-on test): helicone.ai, GitHub (README; latest code commit 2026-12-11; last tagged release
// v2025.08.21-1), docs.helicone.ai self-host page (all-in-one image no longer proxies LLM traffic). The website says
// Helicone is now part of Experiential Labs. HQ: terms of service (Helicone, Inc., California law).
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'helicone',
  name: 'Helicone',
  categories: ['observability'],
  interfaces: ['web', 'library'],
  locality: 'local',
  platforms: ['selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'LangChain'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 6334,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'helicone.ai',
  storeLinks: { web: 'https://www.helicone.ai', github: 'https://github.com/Helicone/helicone' },
  installEffort: 'terminal-setup',
  installEvidence: 'https://docs.helicone.ai/getting-started/self-host/docker',
  hqCountry: 'US',
  hqCountrySource: 'https://www.helicone.ai/terms',
  compare: { tracing: true, evaluations: true, promptManagement: true, dockerDeploy: true, localLlm: true },
  verdict: 'A self-hosted log of model calls; proxying needs a separate gateway, and the project now belongs to Experiential Labs.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-11',
  lastUpstreamUpdateSource: 'https://github.com/Helicone/helicone/commits/main',
  tagline: {
    en: 'Open-source logging and analytics for requests your app sends to LLMs',
    de: 'Quelloffene Protokolle und Auswertungen für die LLM-Anfragen Ihrer App',
    fr: 'Journaux et analyses open source des requêtes LLM de votre application',
    es: 'Registro y análisis de código abierto de las peticiones LLM de tu app',
    pt: 'Registros e análises de código aberto dos pedidos do seu app a LLMs',
    ja: 'アプリがLLMに送る要求を記録・分析するオープンソース基盤',
    zh: '记录并分析应用大模型请求的开源工具',
    ar: 'تسجيل وتحليل مفتوح المصدر لطلبات تطبيقك إلى النماذج اللغوية',
    ko: '앱이 LLM에 보내는 요청을 기록·분석하는 오픈소스 도구',
  },
  reviewSlug: 'helicone-review',
}
