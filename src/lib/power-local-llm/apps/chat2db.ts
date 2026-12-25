// Local AI App Directory — Chat2DB (layer: chat-with-data — AI database client / SQL workspace; desktop, Docker web UI, CLI with MCP).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: chat2db-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/OtterMind/Chat2DB (README, LICENSE, SECURITY.md, GitHub API, Releases; the repo moved from CodePhiliaX/Chat2DB),
// chat2db.ai (home, pricing, download), ottermind.ai (privacy, terms, about).
// Notes:
// - Licence: Community 5.3.0+ is "a modified version of the Apache License 2.0" with extra conditions (no external product/service, managed delivery, OEM,
//   white-label); GitHub reports NOASSERTION. Releases before 5.3.0 stay Apache 2.0. chat2db.ai still says "Apache 2.0" -> source-available, not plain OSS.
// - Editions: Community (free, local, bring your own AI model) vs Pro / Local / Enterprise (commercial; hosted AI, accounts, sync, team features).
//   Prices are not in the static page text, so none are stated.
// - AI: README "bring your own AI model"; code has providers OpenAI, Claude, Gemini, MiniMax and an OpenAI-compatible adapter. Ollama/local engines are
//   not named in anything read -> locality 'hybrid', local-LLM compare fields unset. No compare segment exists for 'chat-with-data' -> no `compare` block.
// - Stable release v5.3.8 (2026-10-09); v5.3.9-beta.2 (2026-10-29) and v5.4.0-beta.1 are pre-release channels (marked non-prerelease on GitHub but labelled beta).
// - HQ: UNSET on purpose. The LICENSE names 爱獭科技（杭州）有限公司 (Hangzhou, China) and the site footer shows a Zhejiang ICP number, while the
//   OtterMind privacy policy/terms name OTTERMIND PTE. LTD. (Singapore) for "the Services". Conflicting sources -> no flag; owner to decide.
// Last upstream update: 2026-11-11 (last commit on main; newest release 2026-10-29) -> 41 days, NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chat2db',
  name: 'Chat2DB',
  categories: ['chat-with-data'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['OpenAI API', 'Anthropic API', 'Gemini API', 'MiniMax API'],
  engine: 'external',
  license: 'Source-available (modified Apache 2.0, 5.3.0 and later)', // LICENSE file, read 2026-12-22
  price: 'freemium', // Community edition free; Pro / Local / Enterprise are commercial (chat2db.ai/pricing, 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 28388, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['code', 'docs'],
  url: 'chat2db.ai',
  storeLinks: {
    web: 'https://chat2db.ai',
    github: 'https://github.com/OtterMind/Chat2DB',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v5.3.8 (stable, 2026-10-09): Chat2DB-Community-5.3.8-arm64.dmg / -x64.dmg (macOS), .msi (Windows), .AppImage / .deb / .rpm (Linux); README also documents a one-command docker run image. Checked 2026-12-22.',
  mcpSupport: true, // README: "open-source CLI with MCP support" (github.com/OtterMind/Chat2DB-CLI), read 2026-12-22
  lastUpstreamUpdate: '2026-11-11',
  lastUpstreamUpdateSource: 'https://github.com/OtterMind/Chat2DB/commits/main',
  pqReview: { date: '2026-12-22', version: '5.3.8', versionSourceUrl: 'https://github.com/OtterMind/Chat2DB/releases/tag/v5.3.8' },
  tagline: {
    en: 'Database client and SQL workspace for 40+ databases; the AI assistant uses a model you connect yourself, such as OpenAI, Claude or Gemini',
    de: 'Datenbank-Client und SQL-Arbeitsbereich für über 40 Datenbanken; der KI-Assistent nutzt ein Modell, das Sie selbst anbinden, etwa OpenAI, Claude oder Gemini',
    fr: 'Client de bases de données et espace SQL pour plus de 40 bases ; l’assistant IA utilise un modèle que vous connectez vous-même, comme OpenAI, Claude ou Gemini',
    ja: '40以上のデータベースに対応するデータベースクライアント兼SQLワークスペース。AIアシスタントはOpenAI、Claude、Geminiなど、自分で接続したモデルを使います',
    zh: '支持 40 多种数据库的数据库客户端和 SQL 工作区；AI 助手使用你自己接入的模型，如 OpenAI、Claude 或 Gemini',
    es: 'Cliente de bases de datos y espacio SQL para más de 40 bases; el asistente de IA usa un modelo que conectas tú mismo, como OpenAI, Claude o Gemini',
    pt: 'Cliente de bancos de dados e espaço SQL para mais de 40 bancos; o assistente de IA usa um modelo que você mesmo conecta, como OpenAI, Claude ou Gemini',
    ar: 'عميل قواعد بيانات ومساحة عمل SQL لأكثر من 40 قاعدة بيانات؛ يستخدم مساعد الذكاء الاصطناعي نموذجًا تربطه بنفسك مثل OpenAI أو Claude أو Gemini',
    ko: '40개 이상의 데이터베이스를 지원하는 데이터베이스 클라이언트이자 SQL 워크스페이스. AI 어시스턴트는 OpenAI, Claude, Gemini 등 직접 연결한 모델을 사용합니다',
  },
  reviewSlug: 'chat2db-review',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { naturalQuery: true, databases: true, dataFiles: true, charts: true, mcp: true },
  lastVerifiedDate: '2026-12-22',
}
