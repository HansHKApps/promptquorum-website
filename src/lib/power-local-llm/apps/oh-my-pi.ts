// Local AI App Directory — Oh My Pi (`omp`) (layer: terminal coding agent, company Stencil Labs; repo can1357/oh-my-pi)
// A fork of Pi by Mario Zechner and a different product from Pi.
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: omp.sh and omp.sh/docs (approvals, privacy, providers, install), README,
// releases, repo homepage field (https://omp.sh), stencil.so/legal/terms and /legal/privacy. Not installed or tested.
// Last upstream update: commit on main 2026-12-25; latest release v19.8.14 on 2026-12-24 (GitHub API) -> NOT stale.
// HQ: Stencil terms name Stencil Labs, Inc., a Delaware corporation, with Delaware governing law -> US.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'oh-my-pi',
  name: 'Oh My Pi',
  categories: ['terminal-coding-agents'],
  interfaces: ['cli'],
  locality: 'hybrid', // runs locally; prompts go to whichever local or remote model the user selects
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp', 'LM Studio', 'OpenAI', 'Anthropic'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // no paid omp tier found; model providers bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 41962, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'omp.sh',
  storeLinks: { web: 'https://omp.sh', github: 'https://github.com/can1357/oh-my-pi' },
  installEffort: 'one-command',
  installOn: ['mac', 'linux', 'win'],
  installEvidence: 'omp.sh/docs/install, checked 2026-12-25: `curl -fsSL https://omp.sh/install | sh` (macOS/Linux), `irm https://omp.sh/install.ps1 | iex` (Windows); Homebrew, Bun, Nix, mise.',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/can1357/oh-my-pi/commits/main',
  mcpSupport: true, // README: reads project MCP server configuration; not tested
  pqReview: { date: '2026-12-25', version: '19.8.14', versionSourceUrl: 'https://github.com/can1357/oh-my-pi/releases/tag/v19.8.14' },
  tagline: {
    en: 'Free, open-source (MIT) terminal coding agent, a fork of Pi, that can use local models; runs tools without asking by default',
    de: 'Kostenloser Open-Source-Coding-Agent (MIT) fürs Terminal, ein Fork von Pi mit lokalen Modellen; Werkzeuge laufen ohne Rückfrage',
    fr: 'Agent de code open source (MIT) gratuit en terminal, fork de Pi, avec modèles locaux ; outils exécutés sans confirmation par défaut',
    ja: 'Piから派生した無料オープンソース（MIT）のターミナル型コーディングエージェント。ローカルモデル対応、初期設定は確認なしで実行',
    zh: '免费开源（MIT）的终端编程智能体，Pi 的分支项目，支持本地模型；默认无需确认即可运行工具',
    es: 'Agente de código abierto (MIT) gratuito para terminal, fork de Pi, con modelos locales; por defecto ejecuta herramientas sin preguntar',
    pt: 'Agente de código aberto (MIT) gratuito para terminal, fork do Pi, com modelos locais; por padrão executa ferramentas sem perguntar',
    ar: 'وكيل برمجة مجاني مفتوح المصدر (MIT) للطرفية، تفرّع من Pi يدعم النماذج المحلية؛ ينفّذ الأدوات دون سؤال افتراضياً',
    ko: 'Pi를 포크한 무료 오픈 소스(MIT) 터미널 코딩 에이전트. 로컬 모델을 지원하며 기본값은 확인 없이 도구를 실행',
  },
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true },
  reviewSlug: 'oh-my-pi-review',
  verdict: 'Best for terminal users who want a feature-rich agent on local or cloud models; set an approval mode first, because the documented default runs tools without asking. PromptQuorum has not tested it.',
  hqCountry: 'US',
  hqCountrySource: 'https://stencil.so/legal/terms',
  lastVerifiedDate: '2026-12-25',
}
