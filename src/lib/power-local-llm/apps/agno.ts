// Local AI App Directory — Agno (layer: Python agent framework + self-hosted runtime AgentOS)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from docs.agno.com (SDK setup, Ollama, control plane), agno.com/pricing, the GitHub repository agno-agi/agno
// (README, release v3.3.6 of 2026-12-23, security advisories), and os.agno.com/legal (privacy policy + terms). No hands-on test.
// HQ: privacy policy and terms give Agno Inc., 169 Madison Ave, New York, NY 10016, United States. No impressum page found.
// Last upstream update: 2026-12-23 (release v3.3.6) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agno',
  name: 'Agno',
  categories: ['agent-frameworks', 'multi-agent-orchestration'],
  interfaces: ['library'],
  locality: 'hybrid', // local or cloud models; the starter templates default to an OpenAI key
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'OpenAI API'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'freemium', // pricing page: Free $0, Pro $150/month, Enterprise custom
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no hardware minimum published; depends on the model backend
  stars: 43623,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  mcpSupport: true,
  url: 'docs.agno.com',
  storeLinks: {
    web: 'https://docs.agno.com',
    github: 'https://github.com/agno-agi/agno',
  },
  installEffort: 'one-command',
  installEvidence: 'docs.agno.com/sdk/setup: pip install -U agno (Python 3.9+); no desktop installer; checked 2026-12-25',
  tagline: {
    en: 'Open-source Python agent framework and self-hosted runtime; live control-plane connection is a paid plan',
    de: 'Quelloffenes Python-Agenten-Framework mit eigener Laufzeit; die Live-Anbindung der Konsole kostet Geld',
    fr: 'Framework d’agents Python open source auto-hébergé ; relier la console à la production est payant',
    ja: '自己ホストできるオープンソースのPythonエージェント基盤。管理画面の本番接続は有料',
    zh: '开源 Python 智能体框架与自托管运行时；控制台连接线上部署需付费',
    es: 'Framework de agentes en Python de código abierto y autoalojado; conectar la consola a producción se paga',
    pt: 'Framework de agentes em Python de código aberto e auto-hospedado; ligar o console à produção é pago',
    ar: 'إطار وكلاء Python مفتوح المصدر وذاتي الاستضافة؛ وربط لوحة التحكم بالنشر المباشر مدفوع',
    ko: '자체 호스팅하는 오픈소스 Python 에이전트 프레임워크. 운영 배포 콘솔 연결은 유료',
  },
  reviewSlug: 'agno-review',
  hqCountry: 'US',
  hqCountrySource: 'https://os.agno.com/legal/privacy',
  pqReview: { date: '2026-12-25', version: '3.3.6', versionSourceUrl: 'https://github.com/agno-agi/agno/releases/tag/v3.3.6' },
  // Comparison attributes from the official README, docs and pricing page, 2026-12-25.
  compare: { localLlm: true, ollama: true, multiAgent: true, memory: true, mcp: true, toolCalling: true },
  verdict: 'For Python developers who want agents and a self-hosted runtime in one toolkit; a live control-plane connection is paid, telemetry is on by default and older versions had published security flaws.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/agno-agi/agno/releases/tag/v3.3.6',
}
