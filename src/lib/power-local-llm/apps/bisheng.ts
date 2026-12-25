// Local AI App Directory — BISHENG by DataElem (layer: self-hosted enterprise agent / workflow / knowledge platform)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from: github.com/dataelement/bisheng (README_EN, LICENSE, releases, docker/.env.example on main and at v3.1.3,
// llm/domain/const.py, security advisories), dataelement/bisheng-desktop releases, bisheng.ai, dshdesktop.com/zh/enterprise.
// Last upstream update: stable release v3.1.3 (2026-12-23) -> NOT stale. No privacy policy or impressum found (bisheng.ai/privacy 404): no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bisheng',
  name: 'BISHENG',
  categories: ['workflow-node-builders', 'rag-frameworks', 'autonomous-agents'],
  interfaces: ['web', 'desktop'],
  locality: 'hybrid', // self-hosted platform; model calls go to a local server or a cloud provider, whichever is configured
  platforms: ['selfhosted', 'web', 'mac', 'win'], // server via Docker; BISHENG Desktop client installers for Mac and Windows
  worksWith: ['Ollama', 'vLLM', 'llama.cpp', 'Xinference'],
  engine: 'external',
  license: 'Apache-2.0 (commercial edition offered separately)',
  price: 'freemium', // README names commercial-edition-only dashboards; no price published
  hardware: { ramGb: 32, vramGb: null, cpuOnly: null }, // README: CPU >= 8 cores, RAM >= 32 GB (platform only)
  stars: 12725,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build', 'docs', 'chat'],
  url: 'bisheng.ai',
  storeLinks: {
    web: 'https://www.bisheng.ai',
    github: 'https://github.com/dataelement/bisheng',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README "Quick start": git clone, then bash docker/install.sh with Docker + Docker Compose (MySQL, Redis, MinIO, OpenFGA, ES, Milvus); read 2026-12-25',
  tagline: {
    en: 'Self-hosted agent, workflow and knowledge-base platform for teams; needs Docker, 8 CPU cores and 32 GB of RAM',
    de: 'Selbst gehostete Plattform für Agenten, Workflows und Wissensbasen im Team; braucht Docker, 8 CPU-Kerne und 32 GB RAM',
    fr: 'Plateforme auto-hébergée d’agents, de workflows et de connaissances pour équipes ; exige Docker, 8 cœurs et 32 Go de RAM',
    ja: 'チーム向けのセルフホスト型エージェント・ワークフロー・知識基盤。Docker、8コア、RAM 32GBが必要',
    zh: '面向团队的自部署智能体、工作流与知识库平台，需要 Docker、8 核 CPU 和 32GB 内存',
    es: 'Plataforma autoalojada de agentes, flujos y conocimiento para equipos; requiere Docker, 8 núcleos y 32 GB de RAM',
    pt: 'Plataforma auto-hospedada de agentes, fluxos e conhecimento para equipes; exige Docker, 8 núcleos e 32 GB de RAM',
    ar: 'منصة مستضافة ذاتياً للوكلاء وسير العمل والمعرفة للفرق؛ تتطلب Docker و8 أنوية و32GB من RAM',
    ko: '팀용 셀프 호스팅 에이전트·워크플로·지식 플랫폼. Docker, CPU 8코어, RAM 32GB 필요',
  },
  reviewSlug: 'bisheng-review',
  pqReview: {
    date: '2026-12-25',
    version: '3.1.3',
    versionSourceUrl: 'https://github.com/dataelement/bisheng/releases',
  },
  compare: { visualBuilder: true, localLlm: true, agents: true, dockerDeploy: true, apiServer: true },
  verdict: 'Best for teams that can run a multi-service Docker server and want agents, workflows and permissioned knowledge bases together; too heavy for one person or a small machine, and the image tags in a checkout should be checked before installing.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // release v3.1.3
  lastUpstreamUpdateSource: 'https://github.com/dataelement/bisheng/releases/tag/v3.1.3',
}
