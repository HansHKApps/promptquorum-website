// Local AI App Directory — chatz by Ciprian Mandache (layer: self-hosted web chat)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/psyb0t/chatz (README, LICENSE, CHANGELOG, commits, docs/) and the maker's post at
// ciprian.51k.eu/chatz-generative-ui-ai-chat. Version 0.8.0 (CHANGELOG + commit b1da55ed, 2026-11-16; the newest GitHub "release" entry is v0.7.13).
// No privacy policy or impressum page found (/privacy-policy, /impressum, /about on the maker's host return 404) -> no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chatz',
  name: 'chatz',
  categories: ['general-chat-clients'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted app and database; prompts go to the configured endpoint (Ollama/OpenAI-compatible, Anthropic, Z.ai)
  platforms: ['linux', 'web', 'selfhosted'], // Docker image for linux/amd64 and linux/arm64
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'Z.ai', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'ciprian.51k.eu/chatz-generative-ui-ai-chat',
  storeLinks: {
    web: 'https://ciprian.51k.eu/chatz-generative-ui-ai-chat',
    github: 'https://github.com/psyb0t/chatz',
  },
  installEffort: 'one-command',
  installEvidence: 'docs/getting-started.md and README: a documented `docker run ... psyb0t/chatz:latest run` with SQLite (after creating a volume and log file); Docker Compose as the alternative; checked 2026-12-25',
  tagline: {
    en: 'Self-hosted AI chat in one Docker image, with MCP tools and replies that draw charts and tables',
    de: 'Selbst gehosteter KI-Chat in einem Docker-Image, mit MCP-Tools und Antworten mit Diagrammen und Tabellen',
    fr: 'Chat IA auto-hébergé en une image Docker, avec outils MCP et réponses affichant graphiques et tableaux',
    ja: 'Dockerイメージ一つで動くセルフホスト型AIチャット。MCPツールと、グラフや表を描く返答に対応',
    zh: '单个Docker镜像的自托管AI聊天，支持MCP工具，回复中可渲染图表和表格',
    es: 'Chat de IA autoalojado en una imagen de Docker, con herramientas MCP y respuestas con gráficos y tablas',
    pt: 'Chat com IA auto-hospedado em uma imagem Docker, com ferramentas MCP e respostas com gráficos e tabelas',
    ar: 'دردشة ذكاء اصطناعي ذاتية الاستضافة في صورة Docker واحدة، مع أدوات MCP وردود ترسم المخططات والجداول',
    ko: 'Docker 이미지 하나로 실행하는 셀프호스팅 AI 채팅. MCP 도구와 차트·표를 그리는 답변 지원',
  },
  reviewSlug: 'chatz-review',
  pqReview: { date: '2026-12-25', version: '0.8.0', versionSourceUrl: 'https://github.com/psyb0t/chatz/blob/main/CHANGELOG.md' },
  // Comparison attributes from README + docs on 2026-12-25; a missing key = not stated there, never false.
  compare: { dockerDeploy: true, multiUser: true, ollama: true, customEndpoint: true, mcp: true },
  verdict: 'Best for Docker users who want a small self-hosted chat with MCP tools for one person or a trusted group; limited by having no login rate limit, plain HTTP without a reverse proxy, no built-in backups and a single maintainer.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-16', // v0.8.0 commit on main, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/psyb0t/chatz',
}
