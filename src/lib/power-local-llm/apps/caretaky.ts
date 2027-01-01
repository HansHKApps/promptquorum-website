// Local AI App Directory — Caretaky: Mac and Windows cleaner with a local MCP server (layer: MCP servers)
// Added 2027-01-01 after an email from the maker (Bashir, Busy Road) to hello@promptquorum.com. Facts read 2027-01-01 from caretaky.com
// (home, download, windows, pricing, whats-new, privacy/terms updated 2026-12-22, guides for LM Studio, AI apps and Ollama). No hands-on test;
// the LM Studio run on 2026-12-31 is the maker's own. HQ GB: privacy and terms name Busy Road Creative Limited, registered in England and Wales (17162300).
// Locality hybrid: the app and its MCP server run on the computer; with a local model the maker says nothing goes online, with Claude or ChatGPT
// names, sizes and dates go to that provider.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'caretaky',
  name: 'Caretaky',
  categories: ['mcp-servers-skills'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'], // Mac: macOS 13+; Windows: free beta, not yet signed
  worksWith: ['MCP', 'LM Studio', 'Jan', 'Claude', 'ChatGPT'],
  engine: 'external', // "Caretaky has no AI inside it. You bring your own"
  license: 'Proprietary', // no source repository or open-source licence found 2027-01-01
  price: 'freemium', // free Mac app; Pro $4.99/month, $29.99/year or $69.99 once (needed for AI apps on Mac); Windows beta free
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['agent'],
  url: 'www.caretaky.com',
  storeLinks: { web: 'https://www.caretaky.com' },
  installEffort: 'installer',
  installEvidence: 'On 2027-01-01 caretaky.com/download offered a signed and notarized Mac disk image (Caretaky-3.1.2-1058.dmg) and caretaky.com/windows a beta installer (Caretaky-Windows-Beta-3.1.2.exe, 52 MB, unsigned).',
  tagline: {
    en: "Mac and Windows cleaner with its own MCP server, so an AI app, including a local model in LM Studio, can look at what fills your disk",
    de: "Cleaner für Mac und Windows mit eigenem MCP-Server: Eine KI-App, auch ein lokales Modell in LM Studio, kann nachsehen, was die Festplatte füllt",
    fr: "Nettoyeur Mac et Windows avec son propre serveur MCP : une application d’IA, y compris un modèle local dans LM Studio, peut voir ce qui remplit le disque",
    ja: "MCPサーバー内蔵のMac・Windows向けクリーナー。LM Studioのローカルモデルを含むAIアプリが、ディスクを圧迫しているものを調べられます",
    zh: "内置 MCP 服务器的 Mac 与 Windows 清理工具，AI 应用（包括 LM Studio 中的本地模型）可查看是什么占满了磁盘",
    es: "Limpiador para Mac y Windows con su propio servidor MCP: una app de IA, incluido un modelo local en LM Studio, puede ver qué llena tu disco",
    pt: "Limpador para Mac e Windows com servidor MCP próprio: um app de IA, inclusive um modelo local no LM Studio, pode ver o que enche o disco",
    ar: "منظّف لنظامي Mac وWindows بخادم MCP خاص به، فيستطيع تطبيق ذكاء اصطناعي، ومنه نموذج محلي في LM Studio، معرفة ما يملأ القرص",
    ko: "자체 MCP 서버를 갖춘 Mac·Windows 클리너로, LM Studio의 로컬 모델을 포함한 AI 앱이 무엇이 디스크를 채우는지 살펴볼 수 있습니다",
  },
  mcpSupport: true,
  reviewSlug: 'caretaky-review',
  compare: { mcpServer: true },
  pqReview: { date: '2027-01-01', version: '3.1.2', versionSourceUrl: 'https://www.caretaky.com/whats-new' },
  verdict: 'Best for Mac or Windows users who want to ask an AI app, including a local model in LM Studio, what fills their disk; limited by Pro being needed for AI apps on a Mac, an unsigned Windows beta, no published source code and no direct Ollama connection, and not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  hqCountry: 'GB',
  hqCountrySource: 'https://www.caretaky.com/privacy',
  lastUpstreamUpdate: '2027-01-01', // Last-Modified of Caretaky-3.1.2-1058.dmg and the Windows beta .exe (HTTP HEAD 2027-01-01); the what's-new page dates 3.1.2 to December 2026
  lastUpstreamUpdateSource: 'https://www.caretaky.com/whats-new',
}
