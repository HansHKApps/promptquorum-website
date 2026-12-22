// Local AI App Directory — 5ire (layer: desktop AI assistant and MCP client with a local knowledge base; macOS, Windows, Linux)
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: 5ire-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/nanbingxyz/5ire (README, LICENSE, INSTALLATION.md, GitHub API, releases 0.15.2-0.15.4, commits), 5ire.app (home, privacy-policy, terms-of-service).
// Notes:
// - Licence: a modified Apache 2.0 with additional terms (LICENSE file; GitHub shows NOASSERTION). Community Edition is free; a commercial licence is
//   required for some uses (e.g. distributing modified code to enterprise clients with more than 10 users). Stated as such in the review.
// - locality 'hybrid': chat models come from cloud providers or Ollama; the README says the knowledge base uses the local bge-m3 embedding model.
// - Privacy policy: chats, keys, knowledge bases and usage stats stay on the device; anonymous error/usage reports via Axiom and Sentry (opt-out by blocking requests).
// - HQ flag unset: neither the privacy policy nor the terms (nor the site footer) name a company address or country.
// Last upstream update: 2026-12-10 (last commit on the default branch; latest tagged release 0.15.4 is from 2026-03-18) -> NOT stale (3-month rule, newer of release and push).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: '5ire',
  name: '5ire',
  categories: ['general-chat-clients', 'mcp-servers-skills'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic API', 'Google Gemini', 'DeepSeek', 'Mistral'],
  engine: 'external',
  license: 'Apache 2.0 (modified)',
  price: 'free', // website and README: free; donations optional; providers billed separately with your own key
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 5383, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['chat', 'docs', 'agent'],
  mcpSupport: true, // README: tools via MCP servers
  url: '5ire.app',
  storeLinks: {
    web: 'https://5ire.app',
    github: 'https://github.com/nanbingxyz/5ire',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases 0.15.4 (2026-03-18) has 5ire-0.15.4-arm64.dmg, 5ire-0.15.4.dmg, 5ire-Setup-0.15.4.exe and 5ire-0.15.4-x86_64.AppImage; MCP tools additionally need Python, Node.js and uv (INSTALLATION.md). Checked 2026-12-22.',
  lastUpstreamUpdate: '2026-12-10',
  lastUpstreamUpdateSource: 'https://github.com/nanbingxyz/5ire/commits/main',
  pqReview: { date: '2026-12-22', version: '0.15.4', versionSourceUrl: 'https://github.com/nanbingxyz/5ire/releases/tag/v0.15.4' },
  tagline: {
    en: 'Free desktop AI assistant and MCP client with a local bge-m3 knowledge base, cloud providers and Ollama, under a modified Apache 2.0 licence',
    de: 'Kostenloser Desktop-KI-Assistent und MCP-Client mit lokaler bge-m3-Wissensbasis, Cloud-Anbietern und Ollama, unter einer modifizierten Apache-2.0-Lizenz',
    fr: 'Assistant IA de bureau et client MCP gratuit avec base de connaissances locale bge-m3, fournisseurs cloud et Ollama, sous licence Apache 2.0 modifiée',
    ja: 'ローカルのbge-m3知識ベース、クラウドのプロバイダー、Ollamaに対応する無料のデスクトップAIアシスタント兼MCPクライアント。改変Apache 2.0ライセンス',
    zh: '免费桌面 AI 助手和 MCP 客户端，带本地 bge-m3 知识库，支持云端服务商和 Ollama，采用修改版 Apache 2.0 许可',
    es: 'Asistente de IA de escritorio y cliente MCP gratuito con base de conocimiento local bge-m3, proveedores en la nube y Ollama, con licencia Apache 2.0 modificada',
    pt: 'Assistente de IA de desktop e cliente MCP gratuito com base de conhecimento local bge-m3, provedores na nuvem e Ollama, com licença Apache 2.0 modificada',
    ar: 'مساعد ذكاء اصطناعي وعميل MCP مجاني لسطح المكتب مع قاعدة معرفة محلية bge-m3 ومزودين سحابيين وOllama، بترخيص Apache 2.0 معدّل',
    ko: '로컬 bge-m3 지식 베이스, 클라우드 제공업체, Ollama를 지원하는 무료 데스크톱 AI 어시스턴트 겸 MCP 클라이언트. 수정 Apache 2.0 라이선스',
  },
  // Comparison (desktop chat): verified 2026-12-22 against README, website and recent commits.
  compare: {
    builtInEngine: false, // chat needs a cloud provider or Ollama
    ollama: true, // website lists Ollama as a provider; recent commits touch Ollama tool calls
    mcp: true,
    fileChat: true, // local knowledge base for docx, xlsx, pptx, pdf, txt, csv
  },
  reviewSlug: '5ire-review',
  lastVerifiedDate: '2026-12-22',
}
