// Local AI App Directory — jcode by 1jehuang (layer: terminal coding agent with multi-session server)
// Added 2026-12-25 (owner batch). No maker outreach, no founder badge, no hands-on testing.
// Read 2026-12-25: GitHub repository only (README, TELEMETRY.md, docs, source files, release v1.11.7, issues). jcode.sh is the official
// website, but its robots.txt disallows Anthropic agents, so its pages (including privacy/terms) are not used as a source: no HQ flag.
// Locality 'hybrid': local Ollama/LM Studio or hosted providers.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'jcode',
  name: 'jcode',
  categories: ['terminal-coding-agents', 'multi-agent-orchestration'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // release assets also include FreeBSD x86_64
  worksWith: ['Ollama', 'LM Studio', 'Claude', 'Codex', 'OpenRouter', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium', // client free (MIT); a paid Jcode subscription is referenced in docs/MEMORY_ARCHITECTURE.md
  hardware: null, // no requirement stated
  stars: 24054, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'jcode.sh',
  storeLinks: {
    web: 'https://jcode.sh',
    github: 'https://github.com/1jehuang/jcode',
  },
  mcpSupport: true, // docs/MCP_REMOTE.md
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'README: curl install script (macOS/Linux), install.ps1 (Windows PowerShell); release v1.11.7 binaries for macOS, Linux, Windows, FreeBSD; checked 2026-12-25',
  tagline: {
    en: 'Free open-source terminal coding agent that runs many sessions through one server, with local or hosted models',
    de: 'Kostenloser Open-Source-Coding-Agent fürs Terminal mit vielen Sitzungen über einen Server, lokal oder gehostet',
    fr: 'Agent de code open source gratuit en terminal, plusieurs sessions via un serveur, modèles locaux ou hébergés',
    es: 'Agente de código gratuito y abierto en terminal, varias sesiones en un servidor, con modelos locales o alojados',
    pt: 'Agente de código gratuito e aberto no terminal, várias sessões em um servidor, com modelos locais ou hospedados',
    ja: '1つのサーバーで複数セッションを動かす無料のオープンソース端末型コーディングエージェント。ローカルとホスト型に対応',
    zh: '免费开源终端编程代理，一个服务器运行多个会话，支持本地或托管模型',
    ar: 'وكيل برمجة مجاني مفتوح المصدر في الطرفية يشغّل جلسات عديدة عبر خادم واحد بنماذج محلية أو مستضافة',
    ko: '하나의 서버로 여러 세션을 실행하는 무료 오픈 소스 터미널 코딩 에이전트, 로컬·호스팅 모델 지원',
  },
  reviewSlug: 'jcode-review',
  // coding-assistants segment, verified against repository source and docs on 2026-12-25; no VS Code/JetBrains/autocomplete stated.
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true, cliTool: true },
  pqReview: {
    date: '2026-12-25',
    version: '1.11.7',
    versionSourceUrl: 'https://github.com/1jehuang/jcode/releases/tag/v1.11.7',
  },
  verdict: 'Best for terminal users who run several coding-agent sessions with hosted or local models; limited by telemetry that is on until disabled, memory recall that needs a hosted service and a command check that is not a sandbox.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // substantive commits on master, read 2026-12-25 (latest release v1.11.7, 2026-12-19)
  lastUpstreamUpdateSource: 'https://github.com/1jehuang/jcode/commits/master',
}
