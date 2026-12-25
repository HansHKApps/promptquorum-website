// Local AI App Directory — HolmesGPT (CNCF Sandbox SRE agent). Added 2026-12-25 (batch intake). Independent entry, no maker outreach, not tested.
// Sources: holmesgpt.dev docs, GitHub HolmesGPT/holmesgpt (README, docs, releases, commits), read 2026-12-25. CNCF project, no single company HQ stated -> no flag.
// compare: localLlm/ollama left out because Ollama support is labeled experimental.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'holmesgpt',
  name: 'HolmesGPT',
  categories: ['kubernetes-cloud-native', 'autonomous-agents'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'win'],
  worksWith: ['Ollama', 'LiteLLM', 'Kubernetes', 'Prometheus', 'Grafana'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 4224,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'holmesgpt.dev',
  storeLinks: {
    web: 'https://holmesgpt.dev',
    github: 'https://github.com/HolmesGPT/holmesgpt',
  },
  installEffort: 'one-command',
  installEvidence: 'holmesgpt.dev CLI installation page: brew tap robusta-dev/homebrew-holmesgpt + brew install holmesgpt, or pipx install holmesgpt; release 0.50.0 has macOS arm64, Linux amd64 and Windows amd64 zips; checked 2026-12-25',
  installOn: ['mac', 'linux'],
  tagline: {
    en: 'Free CNCF Sandbox agent that investigates production incidents; Ollama support is documented as experimental',
    de: 'Kostenloser CNCF-Sandbox-Agent, der Produktionsstörungen untersucht; die Ollama-Unterstützung gilt laut Doku als experimentell',
    fr: 'Agent CNCF Sandbox gratuit qui enquête sur les incidents de production ; le support d’Ollama est documenté comme expérimental',
    ja: '本番障害を調査する無料のCNCF Sandboxエージェント。Ollama対応はドキュメント上、実験的とされています',
    zh: '排查生产故障的免费 CNCF Sandbox 智能体；文档称 Ollama 支持为实验性',
    es: 'Agente gratuito del CNCF Sandbox que investiga incidentes en producción; el soporte de Ollama figura como experimental',
    pt: 'Agente gratuito do CNCF Sandbox que investiga incidentes em produção; o suporte ao Ollama é documentado como experimental',
    ar: 'وكيل مجاني ضمن CNCF Sandbox يحقق في أعطال الإنتاج؛ ودعم Ollama موثق بأنه تجريبي',
    ko: '운영 장애를 조사하는 무료 CNCF Sandbox 에이전트. Ollama 지원은 문서상 실험 단계',
  },
  mcpSupport: true,
  reviewSlug: 'holmesgpt-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.50.0',
    versionSourceUrl: 'https://github.com/HolmesGPT/holmesgpt/releases/tag/0.50.0',
  },
  compare: {
    codeExecution: true,
  },
  verdict: 'Best for SRE teams that want an open incident investigator across many data sources; test local models carefully, since the project calls Ollama support experimental.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/HolmesGPT/holmesgpt/commits/master',
}
