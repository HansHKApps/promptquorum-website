// Local AI App Directory — Codewhale (layer: open-source coding agent, desktop + terminal; formerly deepseek-tui)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against codewhale.net (home, install, FAQ, privacy, terms) and github.com/codewhale-hq/Codewhale
// (README, docs/SANDBOX.md, PROVIDERS.md, TELEMETRY.md, releases, advisories). Website ownership: repo homepage and org blog point to codewhale.net.
// Last upstream update: release v0.10.5 (2026-12-09), commits on main 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'codewhale',
  name: 'Codewhale',
  categories: ['terminal-coding-agents', 'autonomous-agents'],
  interfaces: ['cli', 'desktop', 'web'],
  locality: 'hybrid', // local runtimes (Ollama, vLLM, SGLang) work without a key; the default provider is DeepSeek (hosted)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'vLLM', 'SGLang', 'OpenAI API', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 41319, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'codewhale.net',
  storeLinks: {
    web: 'https://codewhale.net',
    github: 'https://github.com/codewhale-hq/Codewhale',
  },
  installEffort: 'installer',
  installOn: ['mac', 'linux'],
  installEvidence: 'codewhale.net/en/install: signed, notarized DMG (macOS 13+) and apt/AppImage (Linux x64); Windows has terminal installs only (winget, npm); checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'US', // terms: Shannon Labs, Inc., a Delaware corporation; California law
  hqCountrySource: 'https://codewhale.net/en/legal/terms',
  tagline: {
    en: 'Open-source coding agent for desktop and terminal that works with hosted or local models; no OS sandbox on Windows',
    de: 'Quelloffener Coding-Agent für Desktop und Terminal mit gehosteten oder lokalen Modellen; unter Windows ohne OS-Sandbox',
    fr: 'Agent de code open source pour bureau et terminal, modèles hébergés ou locaux ; pas de bac à sable sous Windows',
    es: 'Agente de programación de código abierto para escritorio y terminal, con modelos alojados o locales; sin sandbox en Windows',
    pt: 'Agente de programação de código aberto para desktop e terminal, com modelos hospedados ou locais; sem sandbox no Windows',
    ja: 'クラウドやローカルのモデルで使えるオープンソースのコーディングエージェント。WindowsにはOSサンドボックスがありません',
    zh: '支持云端与本地模型的开源编程智能体（桌面与终端）；Windows 上没有系统沙箱',
    ar: 'وكيل برمجة مفتوح المصدر لسطح المكتب والطرفية يعمل مع نماذج سحابية أو محلية، دون عزل نظام على Windows',
    ko: '클라우드·로컬 모델을 쓰는 데스크톱·터미널용 오픈소스 코딩 에이전트. Windows에는 OS 샌드박스가 없습니다',
  },
  reviewSlug: 'codewhale-review',
  pqReview: { date: '2026-12-25', version: '0.10.5', versionSourceUrl: 'https://github.com/codewhale-hq/Codewhale/releases/tag/v0.10.5' },
  // Comparison attributes from the README and docs/PROVIDERS.md on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true },
  verdict: 'Best for macOS and Linux developers who want an open-source coding agent with a free choice of model; on Windows there is no OS sandbox, the default provider is hosted and usage counting is on until switched off.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // latest substantive commit on main; latest release v0.10.5 on 2026-12-09
  lastUpstreamUpdateSource: 'https://github.com/codewhale-hq/Codewhale/commits/main',
}
