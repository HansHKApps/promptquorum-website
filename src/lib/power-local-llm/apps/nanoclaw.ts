// Local AI App Directory — NanoClaw by NanoCo AI Inc. (layer: self-hosted personal agent in containers)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against nanoclaw.dev (home, privacy policy, terms) and github.com/nanocoai/nanoclaw (README,
// docs/ollama.md, SECURITY.md, releases, commits, security advisories). Repo moved from qwibitai/nanoclaw (GitHub redirects);
// the README links nanoclaw.dev and the repo homepage field is nanoclaw.dev, so website and project match.
// HQ US: nanoclaw.dev/terms (NanoCo AI Inc.) chooses Delaware law and courts.
// Last upstream update: 2026-12-24 (commits on main; pre-release v2026.12.0-beta.1 on 2026-12-23, stable v2026.11.0) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nanoclaw',
  name: 'NanoClaw',
  categories: ['personal-assistants', 'autonomous-agents', 'chat-app-bots'],
  interfaces: ['cli'],
  locality: 'hybrid', // host and containers run on your machine; default model is Claude (cloud), Ollama / local OpenAI-compatible servers documented
  platforms: ['mac', 'linux', 'win', 'selfhosted'], // Windows via WSL2
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Ollama', 'Slack', 'WhatsApp', 'Telegram', 'Discord'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // software free; model usage billed by the provider you connect
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null }, // README: about 4 GB RAM (Ollama route: 16 GB+ per docs/ollama.md)
  stars: 31352, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'nanoclaw.dev',
  storeLinks: {
    web: 'https://nanoclaw.dev',
    github: 'https://github.com/nanocoai/nanoclaw',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README Quick Start: git clone, then "bash nanoclaw.sh" (installs Node, pnpm, Docker if missing); skills need a coding agent; checked 2026-12-25',
  tagline: {
    en: 'Self-hosted personal agent that runs each session in its own container and answers in chat apps; Claude by default, Ollama optional',
    de: 'Selbst gehosteter persönlicher Agent mit einem Container je Sitzung, der in Chat-Apps antwortet; ab Werk Claude, Ollama optional',
    fr: 'Agent personnel auto-hébergé, un conteneur par session, qui répond dans vos messageries ; Claude par défaut, Ollama en option',
    es: 'Agente personal autoalojado, un contenedor por sesión, que responde en apps de chat; Claude por defecto, Ollama opcional',
    pt: 'Agente pessoal auto-hospedado, um contêiner por sessão, que responde em apps de conversa; Claude por padrão, Ollama opcional',
    ja: 'セッションごとのコンテナで動き、チャットアプリで応答するセルフホスト型エージェント。標準はClaudeで、Ollamaも設定可能',
    zh: '自托管个人智能体，每个会话一个容器，在聊天应用中回复；默认用 Claude，可选 Ollama',
    ar: 'وكيل شخصي تستضيفه بنفسك، بحاوية لكل جلسة ويرد داخل تطبيقات المحادثة؛ يستخدم Claude افتراضيًا وOllama اختياريًا',
    ko: '세션마다 컨테이너에서 실행되고 채팅 앱에서 답하는 셀프 호스팅 개인 에이전트. 기본은 Claude, Ollama는 선택',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://nanoclaw.dev/terms',
  reviewSlug: 'nanoclaw-review',
  pqReview: { date: '2026-12-25', version: '2026.11.0', versionSourceUrl: 'https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, memory: true, toolUse: true, codeExecution: true, webBrowsing: true, sandbox: true, dockerDeploy: true },
  verdict: 'Best for people comfortable with a terminal who want a small, container-isolated agent in their chat apps and accept Claude or another cloud model as the default; a local Ollama setup is documented but takes manual steps.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/nanocoai/nanoclaw/commits/main',
}
