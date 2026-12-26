// Local AI App Directory — Helix by HelixML (layer: self-hosted coding-agent fleet platform)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from helix.ml (home, pricing, privacy policy, docs), the helixml/helix README, LICENSE and source
// (api/pkg/version/ping.go) and the GitHub API. Release 2.12.84 (2026-12-24) -> NOT stale.
// Prices (maker, USD): developer licence from $199/year (Linux), Mac App $299/year, Cloud $499/user/month (€499 eurozone).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'helix',
  name: 'Helix',
  categories: ['multi-agent-orchestration', 'autonomous-agents'],
  interfaces: ['web', 'desktop', 'cli'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted; model calls go wherever the configured provider is (hosted or local)
  platforms: ['mac', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM'],
  engine: 'external', // provider guide: "Helix doesn't bundle its own models"
  license: 'Proprietary (source-available)', // Helix Subscription Service Agreement
  price: 'paid', // install docs: a licence is required on Linux/Kubernetes; Mac App licence too
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null }, // Mac App minimum
  stars: 833,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'docs'],
  url: 'helix.ml',
  storeLinks: {
    web: 'https://helix.ml',
    github: 'https://github.com/helixml/helix',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'helix.ml/docs/install-mac offers a "Download .dmg" button (Apple Silicon, macOS 14+); Linux uses install.sh, Kubernetes uses Helm; all need a licence; checked 2026-12-25 (file not downloaded)',
  tagline: {
    en: 'Self-hosted fleet of coding agents, each in its own desktop sandbox',
    de: 'Selbst gehostete Flotte von Coding-Agenten mit je eigener Desktop-Sandbox',
    fr: 'Flotte auto-hébergée d’agents de code, chacun dans son bureau isolé',
    es: 'Flota autoalojada de agentes de programación, cada uno en su escritorio aislado',
    pt: 'Frota auto-hospedada de agentes de código, cada um em seu desktop isolado',
    ja: '専用デスクトップを持つコーディングエージェントを自前で多数運用',
    zh: '自托管的编程智能体集群，每个都有独立桌面沙箱',
    ar: 'مجموعة وكلاء برمجة باستضافة ذاتية، لكل منهم سطح مكتب معزول',
    ko: '각자 데스크톱 샌드박스를 가진 자체 호스팅 코딩 에이전트 플릿',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://helix.ml/privacy-policy',
  reviewSlug: 'helix-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.12.84',
    versionSourceUrl: 'https://github.com/helixml/helix/releases/tag/2.12.84',
  },
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, sandbox: true, desktopApp: true, webUi: true, cliTool: true },
  verdict: 'Best for teams that want many coding agents on their own servers with a review step before merge; limited by a required licence, demanding hardware and an hourly version check to the maker that is on by default.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/helixml/helix/releases/tag/2.12.84',
}
