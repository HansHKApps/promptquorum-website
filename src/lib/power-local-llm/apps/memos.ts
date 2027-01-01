// Local AI App Directory — MemOS by MemTensor (layer: memory layer for LLMs and AI agents; not the "Memos" note app)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from: memos.openmem.net (redirects to memos.memtensor.com/en/), github.com/MemTensor/MemOS (README, LICENSE, releases,
// docker compose and env examples, src/memos/api/server_api.py, routers, middleware/auth.py, local plugin telemetry README, issue 2553).
// Last upstream update: memos-local-plugin 2.0.22 (2026-12-19); server release v2.0.36 (2026-11-09) -> NOT stale.
// No privacy policy or impressum found on the MemOS site paths checked: no HQ flag set.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'memos',
  name: 'MemOS',
  categories: ['agent-memory'],
  interfaces: ['library', 'plugin', 'web'],
  locality: 'hybrid', // self-hosted server and local plugin store memory on your hardware; a hosted cloud service also exists
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // plugin install scripts for Mac/Linux/Windows; server via Docker
  worksWith: ['OpenClaw', 'Hermes Agent', 'DeepSeek Harness', 'Ollama'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // open-source code; hosted cloud plans on the pricing page
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 12706,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'memos.memtensor.com',
  storeLinks: {
    web: 'https://memos.memtensor.com/en/',
    github: 'https://github.com/MemTensor/MemOS',
  },
  installEffort: 'one-command',
  installEvidence: 'README: local plugin installs with one curl | bash line (Mac/Linux) or a PowerShell script (Windows) into OpenClaw, Hermes or DeepSeek Harness; server route uses docker compose; read 2026-12-25',
  tagline: {
    en: 'Apache-2.0 memory layer for AI agents: a local plugin, a self-hosted server or a hosted cloud service',
    de: 'Gedächtnisschicht für KI-Agenten unter Apache-2.0: lokales Plugin, eigener Server oder gehosteter Cloud-Dienst',
    fr: 'Couche de mémoire Apache-2.0 pour agents IA : plugin local, serveur auto-hébergé ou service cloud',
    ja: 'AIエージェント向けのApache-2.0記憶レイヤー。ローカルプラグイン、自前サーバー、クラウドの3形態',
    zh: 'Apache-2.0 的 AI 智能体记忆层：本地插件、自部署服务器或托管云服务',
    es: 'Capa de memoria Apache-2.0 para agentes de IA: plugin local, servidor propio o servicio en la nube',
    pt: 'Camada de memória Apache-2.0 para agentes de IA: plugin local, servidor próprio ou serviço em nuvem',
    ar: 'طبقة ذاكرة لوكلاء الذكاء الاصطناعي برخصة Apache-2.0: إضافة محلية أو خادم خاص أو خدمة سحابية',
    ko: 'AI 에이전트용 Apache-2.0 메모리 계층: 로컬 플러그인, 자체 서버, 호스팅 클라우드',
  },
  reviewSlug: 'memos-review',
  pqReview: { date: '2026-12-25', version: '2.0.36', versionSourceUrl: 'https://github.com/MemTensor/MemOS/releases' },
  // No compare block: compare-schema.ts has no agent-memory segment.
  verdict: 'Best for developers and agent users who want memory they can host and inspect; restrict access, change the default database password and check model addresses before running the server.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, vectorSearch: true, memoryViewer: true, teamSharing: true, managedCloud: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31', // last push 2026-12-31 (release memos-local-plugin-v2.0.22 2026-12-19)
  lastUpstreamUpdateSource: 'https://github.com/MemTensor/MemOS/releases',
}
