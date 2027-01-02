// Local AI App Directory — OKF Agent Memory (layer: Git-native project memory for coding agents, CLI + MCP server)
// Added 2027-01-02 (owner's intake list). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-02 from okf-memory.dev, the okf-memory/okf-agent-memory README, install.sh and release v0.9.2.
// It calls no AI model itself. Speed and token figures are the maker's claims. Hosted OKF Cloud is in private beta.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'okf-agent-memory',
  name: 'OKF Agent Memory',
  categories: ['agent-memory'],
  interfaces: ['cli'],
  locality: 'local', // files in the repository; optional registry pull and hub sync use the network
  platforms: ['mac', 'linux', 'win'], // release v0.9.2 ships darwin, linux and windows binaries
  worksWith: ['Claude Code', 'Cursor', 'Codex', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 913, // GitHub API 2027-01-02
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'okf-memory.dev',
  mcpSupport: true,
  storeLinks: {
    web: 'https://okf-memory.dev',
    github: 'https://github.com/okf-memory/okf-agent-memory',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README and site: Homebrew tap or install.sh (macOS/Linux); release v0.9.2 has darwin, linux and windows binaries; checked 2027-01-02 (not run).',
  tagline: {
    en: 'Project memory for coding agents kept as Markdown files in your Git repository, with a built-in MCP server',
    de: 'Projektgedächtnis für Coding-Agenten als Markdown-Dateien im Git-Repository, mit eingebautem MCP-Server',
    fr: 'Mémoire de projet pour agents de code en fichiers Markdown dans votre dépôt Git, avec serveur MCP intégré',
    ja: 'コーディングエージェント用のプロジェクト記憶をGit内のMarkdownで管理。MCPサーバー内蔵',
    zh: '以 Markdown 文件存放在 Git 仓库中的编程智能体项目记忆，内置 MCP 服务器',
    es: 'Memoria de proyecto para agentes de código en archivos Markdown dentro de tu repositorio Git, con servidor MCP',
    pt: 'Memória de projeto para agentes de código em arquivos Markdown no seu repositório Git, com servidor MCP embutido',
    ar: 'ذاكرة مشروع لوكلاء البرمجة في ملفات Markdown داخل مستودع Git، مع خادم MCP مدمج',
    ko: 'Git 저장소의 Markdown 파일로 관리하는 코딩 에이전트용 프로젝트 메모리, MCP 서버 내장',
  },
  reviewSlug: 'okf-agent-memory-review',
  compare: {
    mcp: true, // `okf mcp` stdio server
    ollama: false, // calls no model itself
    vectorSearch: false, // lexical BM25 search
    teamSharing: true, // files shared through Git
  },
  pqReview: { date: '2027-01-02', version: '0.9.2', versionSourceUrl: 'https://github.com/okf-memory/okf-agent-memory/releases/tag/v0.9.2' },
  verdict: 'Fits developers who want agent memory they can read and review in Git; search is keyword-based, the version is below 1.0, and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'not-applicable', sourceUrl: 'https://github.com/okf-memory/okf-agent-memory', readDate: '2027-01-02' },
  hqCountry: 'DE',
  hqCountrySource: 'https://github.com/okf-memory', // organization profile location: Germany
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-10', // release v0.9.2 and last commit
  lastUpstreamUpdateSource: 'https://github.com/okf-memory/okf-agent-memory/releases/tag/v0.9.2',
}
