// Local AI App Directory — Agenta (layer: self-hostable agent workspace)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/Agenta-AI/agenta (README, LICENSE, docs, security advisories; release v0.133.9
// of 2026-12-24) and agenta.ai (docs, pricing, imprint). The project was formerly presented as an LLMOps platform (prompt
// management, evaluation, observability); same repository and company, now an agent workspace with those tools in developer mode.
// LICENSE: MIT Expat except ee/ directories (ee/LICENSE) and web/website/.
// HQ: agenta.ai/imprint — Agentatech UG (haftungsbeschränkt), Rudi-Dutschke-Straße 23, 10969 Berlin, Germany.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'agenta',
  name: 'Agenta',
  categories: ['autonomous-agents'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted with Ollama keeps inference local; hosted providers, Composio apps and a Daytona sandbox use the network
  platforms: ['web', 'selfhosted'],
  worksWith: null,
  engine: 'external', // bundles no model: provider keys, a subscription, an OpenAI-compatible endpoint or Ollama
  license: 'MIT (ee/ directories separately licensed)',
  price: 'freemium', // self-hosted open source free; cloud Hobby $0, Starter $29/month, Business $299/month (pricing page, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum RAM, disk or GPU stated in the self-host docs
  stars: 5013, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'agenta.ai',
  storeLinks: {
    web: 'https://agenta.ai',
    github: 'https://github.com/Agenta-AI/agenta',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Self-host quick start (agenta.ai/docs/self-host/quick-start): git sparse clone, env file with nine secret keys, store-keys.sh, run.sh with Docker Compose; checked 2027-01-01',
  hqCountry: 'DE',
  hqCountrySource: 'https://agenta.ai/imprint',
  tagline: {
    en: 'Open-source agent workspace for teams, self-hostable with Ollama; its docs say self-hosted runs are not sandboxed by default',
    de: 'Open-Source-Arbeitsbereich für Agenten im Team, selbst hostbar mit Ollama; laut Doku sind lokale Läufe ab Werk nicht isoliert',
    fr: 'Espace open source pour agents en équipe, auto-hébergeable avec Ollama ; selon sa doc, exécutions locales non isolées par défaut',
    es: 'Espacio abierto de agentes para equipos, autoalojable con Ollama; según su documentación, lo local no se aísla por defecto',
    pt: 'Espaço aberto de agentes para equipes, auto-hospedável com Ollama; a documentação diz que execuções locais não são isoladas',
    ja: 'チーム向けのオープンソース・エージェント基盤。Ollamaで自前運用可能、公式文書によると初期設定の実行は分離されません',
    zh: '面向团队的开源智能体工作区，可配合 Ollama 自建；其文档称默认的本地运行没有隔离',
    ar: 'مساحة وكلاء مفتوحة المصدر للفرق، تُستضاف ذاتياً مع Ollama، ويقول توثيقها إن التشغيل المحلي غير معزول',
    ko: '팀용 오픈 소스 에이전트 작업 공간. Ollama로 자체 호스팅 가능하며 문서상 기본 로컬 실행은 격리되지 않습니다',
  },
  reviewSlug: 'agenta-review',
  pqReview: { date: '2027-01-01', version: 'v0.133.10', versionSourceUrl: 'https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not set, never false.
  // sandbox is left out: self-hosted local runs (the default) are unsandboxed; isolation needs a third-party Daytona sandbox.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true },
  verdict: 'Best for teams that want shared, versioned agents on their own server with Docker; self-hosted defaults (open sign-ups, unsandboxed local runs) need configuration and versions before v0.133.6 should be upgraded.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-29', // release v0.133.10, read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/Agenta-AI/agenta/releases/tag/v0.133.10',
}
