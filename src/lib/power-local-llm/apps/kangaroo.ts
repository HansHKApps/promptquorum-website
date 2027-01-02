// Local AI App Directory — Kangaroo (layer: chat-with-data — AI-assisted desktop SQL client / database admin tool; closed source, paid licence).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: kangaroo-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: datatable.online (home, download, v9.9.1 download page, buy, feature list, release notes, system requirements, install-on-macOS guide,
// privacy policy, end user licence agreement), github.com/dbkangaroo/kangaroo (README, LICENSE, GitHub API, Releases, commits), github.com/taozuhong (profile).
// Notes:
// - Licence: proprietary. README: "Kangaroo is a non-open source project, and this repository is only for localization (I18N) and user feedback"; LICENSE file
//   points to the EULA (datatable.online/en/license/service-agreement.html). GitHub API reports NOASSERTION.
// - Price (buy page, 2026-12-22, USD without VAT, one device per licence): non-commercial yearly $19 single-database edition (Oracle/SQL Server $22), $49 Multiple;
//   commercial yearly $99 single-database edition, $249 Multiple; quarterly, one-time and perpetual options too. EULA mentions a trial version and a 14-day
//   evaluation limit for commercial use. No free tier listed -> price 'paid'.
// - AI: provider-based assistant (text to SQL, format/minify, schema and file translation, analyse/diagnose, AI chat). Release notes name DeepSeek, Google Gemini
//   and Anthropic Claude API support, model pulling "with API compatibility", MCP tools/registry and Agent Client Protocol (ACP) agents (9.5.1 to 9.9.1).
//   No local engine (Ollama etc.) is named anywhere read -> locality 'hybrid', no local-LLM compare fields (no compare segment for 'chat-with-data' anyway).
// - Release: v9.9.1.1008 published 2026-10-06 (download page lists 2026-10-08). Assets: Windows x64 .exe per edition, macOS x86-64 .dmg only, Linux x86-64
//   .deb / .rpm / Arch .pkg.tar.zst. macOS install guide calls the app unsigned; 9.7.1 notes add Windows digital signature support.
// - Privacy policy (updated 2023-10-17): anonymous usage data only when "Send Anonymous Usage Info" is enabled; no data shared with third parties; does not
//   mention the AI feature.
// - HQ: UNSET on purpose. Policy and EULA name only "datatable.online" and a Hotmail contact, no address or governing law. The site footer shows Guangdong ICP
//   numbers and the maker's GitHub profile says Shenzhen, but neither is a privacy-policy / terms / imprint source -> no flag; owner to decide.
// Re-checked 2027-01-01: v27.0.0 released 2026-12-31 (Windows x64 .exe, macOS arm64 .dmg only, Linux x86-64 AppImage/.deb/Arch; release notes add Android, iOS,
// HarmonyOS support, no mobile files on GitHub Releases). Last upstream update 2027-01-01 (commit) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kangaroo',
  name: 'Kangaroo',
  categories: ['chat-with-data'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['DeepSeek API', 'Gemini API', 'Anthropic API', 'MCP clients'],
  engine: 'external',
  license: 'Proprietary (custom EULA; closed source)', // README + LICENSE file, read 2026-12-22
  price: 'paid', // subscriptions from $19/year non-commercial, $99/year commercial (single-database edition); datatable.online/en/buy.html, 2026-12-22
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 518, // GitHub API (dbkangaroo/kangaroo, feedback and releases repo), 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['code', 'docs'],
  url: 'datatable.online',
  storeLinks: {
    web: 'https://www.datatable.online/en/',
    github: 'https://github.com/dbkangaroo/kangaroo',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'GitHub Releases v27.0.0 (2026-12-31, latest): Kangaroo-Multiple-27.0.0-x86_64.exe (Windows), -arm64.dmg (macOS, Apple Silicon only), -x86_64.AppImage / .deb / -1-x86_64.pkg.tar.zst (Linux), plus per-database editions; the Windows install guide also offers winget. Checked 2027-01-01.',
  mcpSupport: true, // release notes 9.9.1: "AI: add MCP tools support", "MCP/ACP registry dialog", read 2026-12-22
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/dbkangaroo/kangaroo/commits/master',
  pqReview: { date: '2027-01-01', version: '27.0.0', versionSourceUrl: 'https://github.com/dbkangaroo/kangaroo/releases/tag/v27.0.0-windows' },
  tagline: {
    en: 'Paid, closed-source desktop SQL client for MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite and SQL Server; its AI assistant uses providers you configure',
    de: 'Kostenpflichtiger, nicht quelloffener Desktop-SQL-Client für MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite und SQL Server; der KI-Assistent nutzt Anbieter, die Sie einrichten',
    fr: 'Client SQL de bureau payant à code fermé pour MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite et SQL Server ; son assistant IA utilise les fournisseurs que vous configurez',
    ja: 'MariaDB、MongoDB、MySQL、Oracle、PostgreSQL、Redis、SQLite、SQL Serverに対応する有料のクローズドソースのデスクトップSQLクライアント。AIアシスタントは設定したプロバイダーを使います',
    zh: '付费闭源的桌面 SQL 客户端，支持 MariaDB、MongoDB、MySQL、Oracle、PostgreSQL、Redis、SQLite 和 SQL Server；其 AI 助手使用你配置的服务商',
    es: 'Cliente SQL de escritorio de pago y de código cerrado para MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite y SQL Server; su asistente de IA usa los proveedores que configures',
    pt: 'Cliente SQL de desktop pago e de código fechado para MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite e SQL Server; o assistente de IA usa os provedores que você configurar',
    ar: 'عميل SQL مكتبي مدفوع ومغلق المصدر لقواعد MariaDB وMongoDB وMySQL وOracle وPostgreSQL وRedis وSQLite وSQL Server؛ يستخدم مساعده الذكي المزوّدين الذين تضبطهم',
    ko: 'MariaDB, MongoDB, MySQL, Oracle, PostgreSQL, Redis, SQLite, SQL Server를 지원하는 유료 비공개 소스 데스크톱 SQL 클라이언트. AI 어시스턴트는 설정한 제공업체를 사용합니다',
  },
  reviewSlug: 'kangaroo-review',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { naturalQuery: true, databases: true, mcp: true },
  lastVerifiedDate: '2027-01-01',
}
