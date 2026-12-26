// Local AI App Directory — ReMynd by M37 Inc. (Move37) (layer: screen + call memory for people and AI agents; local-first, hybrid).
// Added 2026-12-15 at the owner's request (not hands-on tested). Review: remynd-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-15: remyndai.com (home + index.md, llms.txt, /pricing, /security, /privacy-policy, /about, /cli, /downloaded, sitemap).
// Locality 'hybrid', local-first (the maker's own wording: "local first, not local only"): recordings, extracted text and the searchable index are stored
// on the user's computer by default; OCR runs on-device (Apple Vision on Mac). Call summaries (every plan, on by default, switchable) and, on paid plans,
// the daily narrative send text to ReMynd's cloud AI (DigitalOcean relay -> OpenRouter -> zero-data-retention model provider). A connected agent
// (Claude Code, Codex, Claude Desktop via the local MCP server / CLI) can run on the user's own local LLM; call summaries and reports still use the cloud AI.
// engine = 'external': no built-in local LLM is claimed; OCR is on-device, AI answers come from the maker's cloud AI or the user's connected agent.
// License: closed source -> 'Proprietary (closed source)'; stars null. Basis: remyndai.com/terms grants a personal, non-exclusive, revocable licence to install and use the app, bars reverse engineering,
// and keeps all other rights; no public repository found (GitHub search 2026-12-15 shows only unrelated 'remynd' reminder apps). Terms are governed by Delaware law (supports HQ US).
// Price: Free $0 (full app on the computer: capture, search, AI questions; no cloud storage/sync); Personal $12/mo or $120/yr (100 GB); Professional $20/mo or
// $200/yr (500 GB); Teams $30/seat (pricing page + llms.txt, 2026-12-15). USD as stated by the maker.
// HQ US: the privacy policy (last updated 2026-12-14) says "M37 Inc. is based in the United States"; the policy names M37 Inc., trading as Move37, as controller.
// Version: the maker publishes no version number (release build id 10130 appears only in a storage path). So pqReview is left unset and the review says so.
// Last upstream update: 2026-12-02 = Last-Modified of the current ReMynd.dmg release artifact behind remyndai.com/api/dl (HTTP HEAD, 2026-12-15, 684,039,642 bytes);
// the site and policy pages carry "Updated 2026-12-14" dates, which are page edits, not app releases. -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'remynd',
  name: 'ReMynd',
  categories: ['agent-memory', 'local-search', 'mcp-servers-skills'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // index and recordings stored locally by default; call summaries, paid-plan narrative, web lookups and optional backup are separate data paths (security page)
  platforms: ['mac', 'win'],
  worksWith: ['Claude', 'Codex'],
  engine: 'external', // OCR on-device; AI answers via the maker's cloud AI (zero-retention endpoints) or a connected agent of the user's choice; no built-in local LLM claimed
  license: 'Proprietary (closed source)', // no repository or licence text found
  price: 'freemium', // Free $0 full local app; Personal $12/mo; Professional $20/mo; Teams $30/seat (pricing page, 2026-12-15)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no RAM or GPU figure stated; Mac needs Apple silicon + macOS 15+, Windows 11 (x64 or ARM64)
  stars: null, // closed source, no public repository
  addedDate: '2026-12-15',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'remyndai.com',
  storeLinks: {
    web: 'https://remyndai.com',
  },
  installEffort: 'installer',
  installEvidence: 'On 2026-12-15 remyndai.com/api/dl redirected to a ReMynd.dmg installer (684 MB, Last-Modified 2026-12-02); the download page says it needs an Apple silicon Mac, and the site lists a Windows 11 installer (x64 and ARM64). The CLI and the local MCP server ship inside the desktop app, switched on in Settings → Integrations.',
  tagline: {
    en: 'Desktop app for Mac and Windows that records your screen and calls, keeps the searchable index on your computer, and lets you and agents like Claude Code and Codex ask about your history.',
    de: 'Desktop-App für Mac und Windows, die Bildschirm und Anrufe aufzeichnet, den durchsuchbaren Index auf Ihrem Computer hält und es Ihnen und Agenten wie Claude Code und Codex ermöglicht, Fragen zu Ihrem Verlauf zu stellen.',
    fr: 'Application de bureau pour Mac et Windows qui enregistre votre écran et vos appels, garde l’index consultable sur votre ordinateur et permet à vous comme à des agents tels que Claude Code et Codex d’interroger votre historique.',
    ja: 'MacとWindows向けのデスクトップアプリ。画面と通話を記録し、検索用インデックスをお使いのコンピューターに保存して、ユーザーやClaude Code、Codexなどのエージェントが履歴について質問できます。',
    zh: '适用于 Mac 和 Windows 的桌面应用：记录屏幕和通话，将可搜索索引保存在你的电脑上，你和 Claude Code、Codex 等智能体都可以就历史记录提问。',
    es: 'App de escritorio para Mac y Windows que graba tu pantalla y tus llamadas, guarda el índice de búsqueda en tu equipo y permite que tú y agentes como Claude Code y Codex preguntéis por tu historial.',
    pt: 'App de desktop para Mac e Windows que grava sua tela e suas chamadas, mantém o índice de busca no seu computador e permite que você e agentes como Claude Code e Codex perguntem sobre o seu histórico.',
    ar: 'تطبيق سطح مكتب لنظامي Mac وWindows يسجّل شاشتك ومكالماتك، ويحتفظ بفهرس البحث على حاسوبك، ويتيح لك وللوكلاء مثل Claude Code وCodex طرح أسئلة عن سجلك.',
    ko: 'Mac과 Windows용 데스크톱 앱으로, 화면과 통화를 기록하고 검색 색인을 내 컴퓨터에 보관하며, 사용자와 Claude Code, Codex 같은 에이전트가 기록에 대해 질문할 수 있게 해 줍니다.',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://remyndai.com/privacy-policy/', // "M37 Inc. is based in the United States" (International transfers section)
  mcpSupport: true,
  reviewSlug: 'remynd-review',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, cliTool: true },
  lastVerifiedDate: '2026-12-15',
  lastUpstreamUpdate: '2026-12-02',
  lastUpstreamUpdateSource: 'https://remyndai.com/downloaded/ (ReMynd.dmg release artifact, Last-Modified 2026-12-02)',
}
