// Local AI App Directory — CodePilot (layer: multi-model AI agent desktop client; Electron + Next.js; started as a coding tool).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: codepilot-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/op7418/CodePilot (README, LICENSE, GitHub API, Releases v0.70.1, commits), codepilot.sh (home, docs, sitemap).
// Notes:
// - Licence: Business Source License 1.1 (LICENSE file): free for personal, academic, non-profit and evaluation use; no "Commercial Purpose"
//   (incl. internal use in an organisation with more than 100 employees); Change Date 2029-03-16 -> Apache-2.0. GitHub API reports NOASSERTION.
//   Source-available, NOT open source -> price 'free' (non-commercial use), licence string says so.
// - Providers (README): 17+ incl. Anthropic, OpenRouter, Bedrock, Vertex, Chinese providers, Ollama and LiteLLM ("Local & self-hosted"), any
//   Anthropic- or OpenAI-compatible endpoint. Claude Code CLI optional. README: "SQLite (WAL mode), all data stays on your machine".
// - Releases: v0.70.1 (2026-12-03) has .dmg (arm64/x64/universal), Setup .exe (unsigned), AppImage, deb, rpm.
// - HQ: individual maker (GitHub user op7418); the website has no privacy policy/terms/imprint page (404) and the README names no company or
//   country -> hqCountry left UNSET. No privacy policy found.
// Last upstream update: 2026-12-03 (last commit = release v0.70.1) -> NOT stale (3-month rule; 19 days before 2026-12-22).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'codepilot',
  name: 'CodePilot',
  categories: ['code-assistants-ide-plugins', 'general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LiteLLM', 'OpenRouter', 'Anthropic API', 'OpenAI-compatible APIs', 'Claude Code', 'MCP clients', 'Telegram'],
  engine: 'external',
  license: 'BSL-1.1 (source-available; non-commercial use; changes to Apache-2.0 on 2029-03-16)',
  price: 'free', // free for personal, academic, non-profit and evaluation use under the BSL 1.1 Additional Use Grant
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6555, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'codepilot.sh',
  storeLinks: {
    web: 'https://www.codepilot.sh',
    github: 'https://github.com/op7418/CodePilot',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.70.1 (2026-12-03, latest) attaches CodePilot-0.70.1-arm64.dmg, -x64.dmg, -universal.dmg, CodePilot.Setup.0.70.1.exe (unsigned), -x86_64.AppImage, -amd64.deb and -x86_64.rpm; README Download table lists the same. Checked 2026-12-22.',
  // Comparison attributes: each value verified against the project's README (raw, 2026-12-22); a missing key = not stated there, never false.
  // README providers table: "Local & self-hosted | Ollama, LiteLLM"; MCP: "MCP servers | stdio / sse / http, runtime status monitoring".
  compare: { localLlm: true, ollama: true, mcp: true },
  mcpSupport: true,
  tagline: {
    en: 'Desktop client for 17+ AI providers including Ollama, with MCP servers, skills and memory; source-available under BSL 1.1, free for non-commercial use',
    de: 'Desktop-Client für mehr als 17 KI-Anbieter inkl. Ollama, mit MCP-Servern, Skills und Gedächtnis; quellverfügbar unter BSL 1.1, kostenlos für nicht kommerzielle Nutzung',
    fr: 'Client de bureau pour plus de 17 fournisseurs d’IA dont Ollama, avec serveurs MCP, skills et mémoire ; code disponible sous BSL 1.1, gratuit pour un usage non commercial',
    ja: 'Ollamaを含む17以上のAIプロバイダーに対応するデスクトップクライアント。MCPサーバー、スキル、メモリを備え、BSL 1.1のソース公開で非商用利用は無料です',
    zh: '支持含 Ollama 在内 17 种以上 AI 服务商的桌面客户端，带 MCP 服务器、技能和记忆；BSL 1.1 源码可用，非商业使用免费',
    es: 'Cliente de escritorio para más de 17 proveedores de IA, incl. Ollama, con servidores MCP, skills y memoria; código disponible bajo BSL 1.1, gratis para uso no comercial',
    pt: 'Cliente desktop para mais de 17 provedores de IA, incl. Ollama, com servidores MCP, skills e memória; código disponível sob BSL 1.1, gratuito para uso não comercial',
    ar: 'عميل سطح مكتب لأكثر من 17 مزوّدًا للذكاء الاصطناعي منها Ollama، مع خوادم MCP ومهارات وذاكرة؛ المصدر متاح بترخيص BSL 1.1 ومجاني للاستخدام غير التجاري',
    ko: 'Ollama를 포함한 17개 이상의 AI 제공업체를 쓰는 데스크톱 클라이언트. MCP 서버, 스킬, 메모리를 갖추었고 BSL 1.1 소스 공개이며 비상업적 이용은 무료입니다',
  },
  reviewSlug: 'codepilot-review',
  pqReview: { date: '2026-12-22', version: '0.70.1', versionSourceUrl: 'https://github.com/op7418/CodePilot/releases/tag/v0.70.1' },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-03',
  lastUpstreamUpdateSource: 'https://github.com/op7418/CodePilot/releases/tag/v0.70.1',
}
