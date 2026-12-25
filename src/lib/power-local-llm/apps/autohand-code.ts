// Local AI App Directory — Autohand Code CLI (autohandai/code-cli), terminal coding agent.
// Added 2026-12-25. Facts read 2026-12-25 from the GitHub repository (README, COMMERCIAL.md, docs, release v0.9.16). autohand.ai not read: robots.txt bars ClaudeBot.
// HQ: unset. COMMERCIAL.md names Autohand AI LLC without a country; website not readable.
// Last upstream update: release v0.9.16, 2026-12-22.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'autohand-code',
  name: 'Autohand Code CLI',
  categories: ['terminal-coding-agents'],
  interfaces: ['cli', 'plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp', 'MLX', 'OpenAI-compatible APIs'],
  engine: 'external',
  license: 'Apache-2.0 plus commercial-use condition above 5M USD annual recurring revenue (COMMERCIAL.md)',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 227,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'autohand.ai/code',
  storeLinks: { web: 'https://www.autohand.ai/code/', github: 'https://github.com/autohandai/code-cli' },
  installEffort: 'one-command',
  installEvidence: 'README install section, checked 2026-12-25: install script, `brew install autohandai/code/autohand-code` or `npm install -g autohand-cli`.',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/autohandai/code-cli/releases/tag/v0.9.16',
  mcpSupport: true,
  pqReview: { date: '2026-12-25', version: '0.9.16', versionSourceUrl: 'https://github.com/autohandai/code-cli/releases/tag/v0.9.16' },
  compare: { localLlm: true, ollama: true, vscode: true, agentMode: true, mcp: true },
  tagline: {
    en: 'Terminal coding agent for local or cloud models; Autohand sign-in required even for local ones',
    de: 'Coding-Agent im Terminal für lokale oder Cloud-Modelle; Autohand-Anmeldung auch für lokale Pflicht',
    fr: 'Agent de code en terminal pour modèles locaux ou cloud ; connexion Autohand requise même en local',
    es: 'Agente de programación en terminal para modelos locales o en la nube; exige cuenta Autohand también en local',
    pt: 'Agente de programação no terminal para modelos locais ou na nuvem; exige login Autohand até no local',
    ja: 'ローカルとクラウドのモデルに対応するターミナル型コーディングエージェント。ローカルでもログイン必須',
    zh: '支持本地或云端模型的终端编程智能体；本地模型也需登录 Autohand',
    ar: 'وكيل برمجة في الطرفية لنماذج محلية أو سحابية؛ يتطلب دخول Autohand حتى محليًا',
    ko: '로컬·클라우드 모델용 터미널 코딩 에이전트. 로컬 모델도 Autohand 로그인 필요',
  },
  reviewSlug: 'autohand-code-review',
  verdict: 'Best for developers who want a broad terminal coding agent with local model options; requires an Autohand sign-in even for local models, installers replace any agent command, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
}
