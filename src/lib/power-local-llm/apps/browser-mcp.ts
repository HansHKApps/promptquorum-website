// Local AI App Directory — Browser MCP by Road to Ramen LLC (layer: MCP server + Chrome extension that lets an AI app drive your own browser)
// Added 2026-12-25 from the owner's list (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder badge.
// Sources read 2026-12-25: browsermcp.io (home, /docs, /docs/how-it-works, /docs/browser-tool, /changelog, /privacy dated 2026-12-25,
// /terms dated 2026-12-23), github.com/BrowserMCP/mcp (README, packages/mcp/README.md, SECURITY.md, issues, commits, GitHub API),
// npm registry (@browsermcp/mcp 2.5.0, 2026-11-12), Chrome Web Store listing (bjfgambnhccakkhmkepdoekmckoijdlc: 2.2.3, updated 2026-11-12,
// 100K users, 4.4 from 811 ratings).
// - Product continuity: same repository, domain and store ID as the 1.x product; the maintainer says it was rewritten from scratch (issue #212, 2.0 on 2026-10-26).
// - License: Apache-2.0 (GitHub API + README). Free extension. The terms contain subscription clauses but no paid plan or price is published.
// - engine = external: no model; the connected AI app does the inference. locality = hybrid for the same reason.
// - HQ US: terms of service name Road to Ramen LLC and Delaware governing law. /impressum is a 404.
// - Stars: GitHub API 7545 on 2026-12-25.
// - Compare (autonomous-agents segment): only webBrowsing is stated; localLlm / ollama are not stated -> unset.
// Last upstream update: 2026-12-24 (commit "feat(extension): send fewer, more useful events"; releases 2.2.3 / 2.5.0 on 2026-11-12) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'browser-mcp',
  name: 'Browser MCP',
  categories: ['computer-browser-agents', 'mcp-servers-skills'],
  interfaces: ['plugin', 'cli'],
  locality: 'hybrid', // server and extension run on your computer (127.0.0.1); page content the agent reads goes to whatever AI app and model you connect
  platforms: ['mac', 'win', 'linux'], // desktop Chrome and other Chromium browsers; not Firefox
  worksWith: ['Claude Code', 'Cursor', 'VS Code', 'Codex', 'Claude Desktop', 'Chrome', 'Edge', 'Brave'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirement stated; needs Node.js 20+
  stars: 7545,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'browsermcp.io',
  storeLinks: {
    github: 'https://github.com/BrowserMCP/mcp',
    web: 'https://browsermcp.io',
  },
  installEffort: 'one-command',
  installEvidence: 'On 2026-12-25 browsermcp.io/docs: add the extension from the Chrome Web Store (one click), then add the server with one command (claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest) or a short config entry; Node.js 20 or later required.',
  hqCountry: 'US',
  hqCountrySource: 'https://browsermcp.io/terms',
  mcpSupport: true,
  tagline: {
    en: 'Free open-source Chrome extension and MCP server that lets AI apps such as Claude Code or Cursor use your own signed-in browser; agents can also read and write files on your computer',
    de: 'Kostenlose, quelloffene Chrome-Erweiterung mit MCP-Server, über die KI-Apps wie Claude Code oder Cursor Ihren angemeldeten Browser nutzen; Agenten können auch Dateien auf Ihrem Rechner lesen und schreiben',
    fr: 'Extension Chrome et serveur MCP gratuits et open source qui laissent des applications d’IA comme Claude Code ou Cursor utiliser votre navigateur connecté ; les agents peuvent aussi lire et écrire des fichiers',
    ja: 'Claude CodeやCursorなどのAIアプリがログイン済みの自分のブラウザを使える、無料のオープンソースChrome拡張機能とMCPサーバー。エージェントはパソコン内のファイルも読み書きできます',
    zh: '免费开源的 Chrome 扩展和 MCP 服务器，让 Claude Code、Cursor 等 AI 应用使用你已登录的浏览器；代理还能读写电脑上的文件',
    es: 'Extensión de Chrome y servidor MCP gratuitos y de código abierto para que apps de IA como Claude Code o Cursor usen tu navegador con sesión iniciada; los agentes también pueden leer y escribir archivos',
    pt: 'Extensão do Chrome e servidor MCP gratuitos e de código aberto para que apps de IA como Claude Code ou Cursor usem seu navegador conectado; os agentes também podem ler e gravar arquivos',
    ar: 'إضافة Chrome وخادم MCP مجانيان ومفتوحا المصدر يتيحان لتطبيقات مثل Claude Code أو Cursor استخدام متصفحك المسجّل دخوله، ويمكن للوكلاء أيضاً قراءة ملفات جهازك وكتابتها',
    ko: 'Claude Code나 Cursor 같은 AI 앱이 로그인된 내 브라우저를 쓰게 해 주는 무료 오픈소스 Chrome 확장 프로그램과 MCP 서버. 에이전트는 컴퓨터의 파일도 읽고 쓸 수 있습니다',
  },
  compare: { webBrowsing: true, cliTool: true }, // home page and docs, 2026-12-25; missing key = not stated, never false
  reviewSlug: 'browser-mcp-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.5.0',
    versionSourceUrl: 'https://www.npmjs.com/package/@browsermcp/mcp',
  },
  verdict: 'Best for people who already use an MCP-capable AI app and want it to act on sites they are signed in to; limited by broad file access (per the maker’s docs), no bundled model, and Chromium browsers only.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // last substantive commit; extension 2.2.3 and server 2.5.0 released 2026-11-12
  lastUpstreamUpdateSource: 'https://github.com/BrowserMCP/mcp/commits/main',
}
