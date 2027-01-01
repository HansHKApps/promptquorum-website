// Local AI App Directory — Crush (charmbracelet/crush), terminal coding agent. Added 2026-12-25 at the owner's request.
// No maker outreach, no founder badge.
// Facts verified 2026-12-25 against: crush.charm.land (providers/local, advanced/metrics, configuration/permissions, installation),
// github.com/charmbracelet/crush (homepage field and README link crush.charm.land; LICENSE.md FSL-1.1-MIT; release v1.2.1; commits).
// Last upstream update: release v1.2.1 on 2026-12-24, commits on 2026-12-25 -> NOT stale.
// Price: the tool is free; Charm's Hyper model service is an optional paid provider.
// HQ: charm.land says the company is fully distributed across the United States, Germany, Brazil, Georgia and Egypt
// (multiple countries); charm.land/privacy is a 404 -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'crush',
  name: 'Crush',
  categories: ['terminal-coding-agents', 'code-assistants-ide-plugins'],
  interfaces: ['cli'],
  locality: 'hybrid', // runs on your machine; models can be local or hosted
  platforms: ['mac', 'win', 'linux'], // README also lists Android (terminal) and BSD
  worksWith: ['Ollama', 'llama.cpp', 'LM Studio', 'LiteLLM', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'FSL-1.1-MIT', // source-available; each version gets an MIT grant after two years
  price: 'free', // model usage billed by the chosen provider
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 29859, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'crush.charm.land',
  storeLinks: { web: 'https://crush.charm.land', github: 'https://github.com/charmbracelet/crush' },
  installEffort: 'one-command',
  installEvidence: 'README install section, checked 2026-12-25: `brew install charmbracelet/tap/crush`, `npm install -g @charmland/crush` or `winget install charmbracelet.crush`.',
  lastUpstreamUpdate: '2027-01-01', // commits on main, read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/charmbracelet/crush/commits/main',
  mcpSupport: true,
  pqReview: { date: '2027-01-01', version: '1.2.1', versionSourceUrl: 'https://github.com/charmbracelet/crush/releases/tag/v1.2.1' },
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true },
  tagline: {
    en: 'Terminal coding agent for local or cloud models; source-available (FSL-1.1-MIT), usage metrics on by default',
    de: 'Coding-Agent im Terminal für lokale oder Cloud-Modelle; FSL-1.1-MIT, Nutzungsmetriken ab Werk an',
    fr: 'Agent de code en terminal pour modèles locaux ou cloud ; licence FSL-1.1-MIT, métriques activées par défaut',
    es: 'Agente de programación en terminal para modelos locales o en la nube; FSL-1.1-MIT, métricas activas por defecto',
    pt: 'Agente de programação no terminal para modelos locais ou na nuvem; FSL-1.1-MIT, métricas ativas por padrão',
    ja: 'ローカルにもクラウドにも対応するターミナル型コーディングエージェント。FSL-1.1-MIT、利用統計は初期状態でオン',
    zh: '支持本地或云端模型的终端编程智能体；FSL-1.1-MIT 许可，使用统计默认开启',
    ar: 'وكيل برمجة في الطرفية لنماذج محلية أو سحابية؛ رخصة FSL-1.1-MIT والقياسات مفعّلة افتراضيًا',
    ko: '로컬·클라우드 모델용 터미널 코딩 에이전트. FSL-1.1-MIT 라이선스, 사용 통계 기본 켜짐',
  },
  reviewSlug: 'crush-review',
  verdict: 'Best for developers who want a terminal coding agent with broad provider choice and documented local setups; the license is FSL-1.1-MIT, metrics are on by default and PromptQuorum has not tested it.',
  lastVerifiedDate: '2027-01-01',
}
