// Local AI App Directory — OwnPilot (layer: self-hosted personal AI assistant and agent platform).
// Added 2026-12-25 from the owner's request (not hands-on tested). Review: ownpilot-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: github.com/ownpilot/OwnPilot (README, LICENSE MIT, CHANGELOG, SECURITY.md, .env.example, docker-compose.yml,
// docs/LOCAL_AUDIO.md, release v0.8.3, issue #122, main commit history) and ownpilot.dev.
// Notes:
// - Local/cloud: Ollama, LM Studio, LocalAI and vLLM are documented; cloud providers are optional. Label hybrid.
// - Storage: README says only Config Center credentials are encrypted; memories and conversations are plain text. SECURITY.md still describes encrypted memories.
// - HQ: no privacy policy or imprint found on ownpilot.dev; the GitHub organisation profile gives "Estonia". That profile is not a policy or imprint page -> flag left unset (owner decides).
// Last upstream update: 2026-12-25 (substantive commits on main; latest release v0.8.3 2026-06-23) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ownpilot',
  name: 'OwnPilot',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // local model servers are supported; cloud providers optional
  platforms: ['selfhosted', 'mac', 'win', 'linux'], // Docker, or from source with setup.sh (Linux/macOS) and setup.ps1 (Windows)
  installOn: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'LocalAI', 'vLLM', 'OpenAI API', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 444, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'ownpilot.dev',
  storeLinks: {
    web: 'https://ownpilot.dev',
    github: 'https://github.com/ownpilot/OwnPilot',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README Quick Start: git clone, then `docker compose --profile postgres up -d` (UI on port 8080), or from source with Node.js 22+, pnpm 10+ and PostgreSQL 16+. Checked 2026-12-25.',
  compare: { localLlm: true, voice: true, memory: true, toolUse: true }, // README + docs/LOCAL_AUDIO.md, 2026-12-25
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/ownpilot/OwnPilot/commits/main',
  pqReview: { date: '2026-12-25', version: '0.8.3', versionSourceUrl: 'https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3' },
  tagline: {
    en: 'MIT-licensed self-hosted AI assistant with agents, memory, workflows and tools, running on local model servers or cloud providers',
    de: 'Selbst gehosteter KI-Assistent unter MIT-Lizenz mit Agenten, Gedächtnis, Workflows und Werkzeugen, lokal oder mit Cloud-Anbietern',
    fr: 'Assistant IA auto-hébergé sous licence MIT avec agents, mémoire, workflows et outils, sur modèles locaux ou fournisseurs cloud',
    es: 'Asistente de IA autoalojado con licencia MIT, con agentes, memoria, flujos y herramientas, en modelos locales o en la nube',
    pt: 'Assistente de IA auto-hospedado sob licença MIT com agentes, memória, fluxos e ferramentas, em modelos locais ou na nuvem',
    ja: 'MITライセンスの自己ホスト型AIアシスタント。エージェント、記憶、ワークフロー、ツールを備え、ローカルモデルとクラウドに対応',
    zh: 'MIT 许可证的自托管 AI 助手，带智能体、记忆、工作流和工具，可接本地模型服务器或云服务商',
    ar: 'مساعد ذكاء اصطناعي مستضاف ذاتيًا برخصة MIT مع وكلاء وذاكرة وسير عمل وأدوات، على نماذج محلية أو مزودين سحابيين',
    ko: 'MIT 라이선스의 셀프 호스팅 AI 어시스턴트. 에이전트, 기억, 워크플로, 도구를 갖추고 로컬 모델과 클라우드를 지원',
  },
  reviewSlug: 'ownpilot-review',
  verdict: 'Best for people comfortable with Docker or Node.js who want an assistant with agents and memory on their own server; limited by database content stored as plain text, no authentication by default in the Compose file, an open report about first-run Docker setup and a large set of changes on main that are not yet in a release.',
  lastVerifiedDate: '2026-12-25',
}
