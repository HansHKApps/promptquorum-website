// Local AI App Directory — DeerFlow (bytedance/deer-flow), self-hosted agent harness. Added 2026-12-25 at the owner's request.
// No maker outreach, no founder badge.
// Facts verified 2026-12-25 against: deerflow.tech (links the repo; the repo homepage and README link deerflow.tech),
// github.com/bytedance/deer-flow (README, docs/guide security/skills-and-tools/deployment/configuration, config.example.yaml, release v2.2.0, commits).
// Last upstream update: code commits on 2026-12-25; release v2.2.0 on 2026-11-04 -> NOT stale.
// HQ: deerflow.tech has no privacy policy or impressum (/privacy, /terms 404) and the repo states no address -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'deerflow',
  name: 'DeerFlow',
  categories: ['autonomous-agents', 'search-deep-research', 'multi-agent-orchestration'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // runs on your machine/server; models and search can be local or hosted
  platforms: ['linux', 'mac', 'win', 'selfhosted'], // deployment guide: Linux+Docker recommended; macOS/Windows for development (Git Bash)
  worksWith: ['Ollama', 'vLLM', 'OpenAI API'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // hosted models and some services bill separately
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // deployment guide: 4 vCPU / 8 GB RAM starting point, local model sized separately
  stars: 86777, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'docs'],
  url: 'deerflow.tech',
  storeLinks: { web: 'https://deerflow.tech', github: 'https://github.com/bytedance/deer-flow' },
  installEffort: 'terminal-setup',
  installEvidence: 'README Quick Start, checked 2026-12-25: git clone, `make setup`, then `make docker-start` (or `make install` + `make dev`); no desktop installer found.',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/bytedance/deer-flow/commits/main',
  mcpSupport: true,
  pqReview: { date: '2026-12-25', version: '2.2.0', versionSourceUrl: 'https://github.com/bytedance/deer-flow/releases/tag/v2.2.0' },
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, mcp: true, webUi: true, cliTool: true },
  tagline: {
    en: 'Open-source (MIT) self-hosted agent harness with sub-agents and sandboxes; tool approval is off by default',
    de: 'Selbst gehostetes Open-Source-Agentensystem (MIT) mit Sub-Agenten und Sandboxes; Werkzeugfreigabe ab Werk aus',
    fr: 'Système d’agents open source (MIT) auto-hébergé avec sous-agents et bacs à sable ; validation des outils désactivée par défaut',
    es: 'Sistema de agentes de código abierto (MIT) autoalojado con subagentes y entornos aislados; aprobación de herramientas desactivada',
    pt: 'Sistema de agentes de código aberto (MIT) auto-hospedado com subagentes e sandboxes; aprovação de ferramentas desativada',
    ja: 'サブエージェントとサンドボックスを備えた自己ホスト型のオープンソース（MIT）エージェント基盤。ツール承認は初期状態で無効',
    zh: '带子智能体和沙箱的开源（MIT）自托管智能体框架；工具审批默认关闭',
    ar: 'منظومة وكلاء مفتوحة المصدر (MIT) ذاتية الاستضافة بوكلاء فرعيين وبيئات معزولة؛ الموافقة على الأدوات معطلة افتراضيًا',
    ko: '서브 에이전트와 샌드박스를 갖춘 자체 호스팅 오픈 소스(MIT) 에이전트. 도구 승인은 기본적으로 꺼짐',
  },
  reviewSlug: 'deerflow-review',
  verdict: 'Best for people who can run Docker services and want a long-task agent with sub-agents on their own infrastructure; tool approval is off by default and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
}
