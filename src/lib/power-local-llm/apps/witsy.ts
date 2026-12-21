// Local AI App Directory — Witsy (layer: desktop AI chat assistant and MCP client)
// Added 2026-12-21 (not hands-on tested). Facts read 2026-12-21 from github.com/Kochava-Studios/witsy (README, CHANGELOG, LICENSE,
// releases, commits, source: autoupdate.ts, rag/embedder.ts, voice/), the GitHub API, github.com/nbonamy/witsy and formulae.brew.sh.
// hybrid: Ollama / LM Studio and in-app Whisper can run locally; most other providers and features are online services.
// url: witsyai.com answers with a 301 to the GitHub repository (checked 2026-12-21); there is no separate website, privacy policy or imprint.
// Original repo: nbonamy/witsy now holds only a banner for another product (Korus, "from the creator of Witsy"); the Kochava-Studios org
// describes itself as the R&D arm of Kochava, Inc. No statement about the project's future found.
// HQ flag unset: the project has no privacy policy, terms or imprint naming a country.
// Last upstream update 2026-04-23 (GitHub pushed_at; latest release v3.5.2 2026-03-04; latest main commit 2026-04-09). Stale warning ON.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'witsy',
  name: 'Witsy',
  categories: ['general-chat-clients', 'document-pdf-chat'],
  interfaces: ['desktop', 'cli'], // README: desktop app plus a command-line client that talks to the running app
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // v3.5.2 release assets
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Anthropic API', 'OpenRouter'],
  engine: 'external', // chat models come from Ollama, LM Studio or cloud providers
  license: 'AGPL 3.0', // LICENSE file and GitHub API
  price: 'free', // cloud providers bill your own API key
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 2050, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['chat', 'docs', 'agent'],
  url: 'witsyai.com',
  storeLinks: { github: 'https://github.com/Kochava-Studios/witsy' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-21: GitHub release v3.5.2 (2026-03-04) has Witsy-3.5.2-darwin-arm64.dmg, -x64.dmg, win32-x64.Setup.exe, .deb, .rpm and linux-x64.zip; Homebrew cask witsy 3.5.2.',
  tagline: {
    en: 'Open-source desktop AI assistant and MCP client that works with Ollama, LM Studio and cloud providers, with system-wide writing shortcuts and document chat',
    de: 'Quelloffener Desktop-KI-Assistent und MCP-Client für Ollama, LM Studio und Cloud-Anbieter, mit systemweiten Schreibkürzeln und Dokumentenchat',
    fr: 'Assistant IA de bureau libre et client MCP compatible avec Ollama, LM Studio et des fournisseurs cloud, avec raccourcis d\'écriture globaux et chat documentaire',
    ja: 'Ollama、LM Studio、クラウド提供元に対応するオープンソースのデスクトップAIアシスタント兼MCPクライアント。全体で使える文章ショートカットと文書チャット付き',
    zh: '开源桌面 AI 助手和 MCP 客户端，支持 Ollama、LM Studio 和云端服务，提供系统级写作快捷键和文档对话',
    es: 'Asistente de IA de escritorio de código abierto y cliente MCP para Ollama, LM Studio y proveedores en la nube, con atajos de escritura globales y chat con documentos',
    pt: 'Assistente de IA para desktop de código aberto e cliente MCP para Ollama, LM Studio e provedores na nuvem, com atalhos globais de escrita e chat com documentos',
    ar: 'مساعد ذكاء اصطناعي مفتوح المصدر لسطح المكتب وعميل MCP يعمل مع Ollama وLM Studio ومزوّدي السحابة، مع اختصارات كتابة على مستوى النظام ودردشة المستندات',
    ko: 'Ollama, LM Studio, 클라우드 제공처를 지원하는 오픈소스 데스크톱 AI 어시스턴트 겸 MCP 클라이언트. 시스템 전역 글쓰기 단축키와 문서 채팅 제공',
  },
  reviewSlug: 'witsy-review',
  pqReview: {
    date: '2026-12-21',
    version: '3.5.2',
    versionSourceUrl: 'https://github.com/Kochava-Studios/witsy/releases/tag/v3.5.2',
  },
  // Comparison (desktop chat + document chat), verified 2026-12-21 against README, CHANGELOG and source.
  compare: {
    builtInEngine: false, // chat needs Ollama, LM Studio or a cloud provider
    ollama: true,
    customEndpoint: true, // any provider with the OpenAI API standard (README)
    mcp: true,
    fileChat: true,
    voice: true,
    localLlm: true,
    multiFormat: true, // TXT, PDF, DOCX, PPTX, XLSX
    desktopApp: true,
    apiServer: true, // local HTTP API
  },
  verdict: 'Best for people who want one desktop app for local and cloud models with MCP and system-wide writing shortcuts; limited by no upstream update since April 2026, by needing Ollama, LM Studio or a cloud provider to chat, and by PromptQuorum not having tested it.',
  lastVerifiedDate: '2026-12-21',
  lastUpstreamUpdate: '2026-04-23', // GitHub API pushed_at; latest release v3.5.2 2026-03-04
  lastUpstreamUpdateSource: 'https://github.com/Kochava-Studios/witsy (GitHub API pushed_at 2026-04-23; latest release v3.5.2, 2026-03-04)',
}
