// Local AI App Directory — Basic Memory (Markdown memory for AI assistants over MCP)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: basic-memory-review.
// Facts read 2026-12-25 from basicmemory.com (home, pricing, privacy, terms, about) and github.com/basicmachines-co/basic-memory.
// Locality 'hybrid': local Markdown and local embeddings; optional paid cloud; the assistant's model is whatever the MCP client uses.
// HQ US: privacy policy gives "Basic Memory LLC, Austin, Texas" (no impressum or legal page exists).
// No official iOS or Android app found (App Store search); the vendor says the cloud works on mobile.
// Last upstream update: 2026-12-23 (commits on main; latest release v1.1.0 of 2026-12-06) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'basic-memory',
  name: 'Basic Memory',
  categories: ['agent-memory', 'mcp-servers-skills', 'notes-integrations'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web'],
  worksWith: ['Claude Desktop', 'Claude Code', 'Codex', 'Cursor', 'VS Code', 'ChatGPT', 'Obsidian'],
  engine: 'external', // the chat model is the MCP client's; embeddings run locally through FastEmbed
  license: 'AGPL-3.0',
  price: 'freemium', // local free; Cloud $19, Pro $99, Business $249 per month
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no minimum published
  stars: 5089, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'build'],
  url: 'basicmemory.com',
  storeLinks: { web: 'https://basicmemory.com', github: 'https://github.com/basicmachines-co/basic-memory' },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Checked 2026-12-25: README "Get started": uv tool install basic-memory (Python via uv), then add the server to an MCP client.',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/basicmachines-co/basic-memory/commits/main',
  pqReview: { date: '2026-12-25', version: '1.1.0', versionSourceUrl: 'https://github.com/basicmachines-co/basic-memory/releases/tag/v1.1.0' },
  mcpSupport: true,
  // Verified 2026-12-25 against the README; a missing key = not stated, never false.
  compare: { noteApp: 'Obsidian (same Markdown files)', semanticSearch: true, mcp: true, webUi: true, cliTool: true },
  verdict: 'Best for people who want assistant memory in readable Markdown files they own; limited by auto-update and usage events being on unless switched off, and by open search and storage reports.',
  hqCountry: 'US',
  hqCountrySource: 'https://basicmemory.com/privacy',
  tagline: {
    en: 'Keeps an AI assistant’s memory as Markdown files on your computer and serves them over MCP; optional paid cloud sync',
    de: 'Speichert das Gedächtnis eines KI-Assistenten als Markdown-Dateien auf Ihrem Rechner und stellt sie per MCP bereit; Cloud-Sync optional',
    fr: 'Conserve la mémoire d’un assistant IA en fichiers Markdown sur votre ordinateur, servis via MCP ; synchronisation cloud payante facultative',
    es: 'Guarda la memoria de un asistente de IA como archivos Markdown en tu equipo y la sirve por MCP; sincronización en la nube opcional',
    pt: 'Guarda a memória de um assistente de IA em arquivos Markdown no seu computador e a serve via MCP; sincronização em nuvem opcional',
    ja: 'AIアシスタントの記憶を手元のMarkdownファイルに保存し、MCPで提供。有料のクラウド同期は任意',
    zh: '把 AI 助手的记忆保存为本机 Markdown 文件，通过 MCP 提供；付费云同步为可选项',
    ar: 'يحفظ ذاكرة مساعد الذكاء الاصطناعي ملفاتِ Markdown على جهازك ويقدمها عبر MCP، مع مزامنة سحابية مدفوعة اختيارية',
    ko: 'AI 어시스턴트의 기억을 내 컴퓨터의 Markdown 파일로 보관해 MCP로 제공. 유료 클라우드 동기화는 선택',
  },
  reviewSlug: 'basic-memory-review',
  lastVerifiedDate: '2026-12-25',
}
