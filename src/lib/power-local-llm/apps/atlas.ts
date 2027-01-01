// Local AI App Directory — Atlas by Antarys Inc. (layer: desktop workspace + CLI that records coding agent sessions)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: tryatlas.cc (plans), tryatlas.cc/privacy and /terms (Antarys Inc., Dover DE 19904, Delaware law;
// updated 2026-12-19; no impressum page), docs.tryatlas.cc (install, quickstart, ai-access, atlas-agent, capture, memory),
// github.com/tryatlas/atlas (README, TELEMETRY.md, releases, src-tauri/src/commands/modelchat.rs). Not installed or tested.
// Last upstream update: 2027-01-01 (last push; latest release alpha-0.6.0, 2026-12-09), read 2027-01-01 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'atlas',
  name: 'Atlas',
  categories: ['multi-agent-orchestration', 'code-assistants-ide-plugins'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // session record, memory index and editor are local; agents call their own or Atlas's cloud model providers
  platforms: ['mac', 'win', 'linux'], // mobile apps are documented as not yet in the App Store or Google Play
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'OpenCode', 'GitHub', 'Linear'],
  engine: 'external',
  license: 'Apache-2.0', // GitHub LICENSE + README
  price: 'freemium', // Community free (up to 3 members); Team $9.99 per seat per month; AI credits for Atlas Agent
  hardware: null, // no model runs through Atlas itself
  stars: 9044, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'tryatlas.cc',
  storeLinks: { web: 'https://www.tryatlas.cc/', github: 'https://github.com/tryatlas/atlas' },
  installEffort: 'installer',
  installEvidence: 'github.com/tryatlas/atlas/releases/tag/alpha-0.6.0, checked 2026-12-25: assets include Atlas_0.6.0_aarch64.dmg and x86_64.dmg (macOS), Atlas_0.6.0_x64_en-US.msi (Windows) and AppImage/.deb/.rpm/tar.gz (Linux). The coding agents you want to run are added separately.',
  hqCountry: 'US',
  hqCountrySource: 'https://www.tryatlas.cc/privacy',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/tryatlas/atlas/commits/main',
  pqReview: { date: '2026-12-25', version: '0.6.0', versionSourceUrl: 'https://github.com/tryatlas/atlas/releases/tag/alpha-0.6.0' },
  // compare (coding-assistants segment): agentMode (Atlas Agent reads, edits files and runs commands). localLlm / ollama are not
  // stated for Atlas itself; MCP support is limited to its memory server, so it is covered in the review only.
  compare: { agentMode: true, desktopApp: true, cliTool: true },
  tagline: {
    en: 'Open-source (Apache-2.0) desktop app and CLI that runs coding agents and links their sessions to commits; its own Atlas Agent needs a synced organization with AI credits',
    de: 'Quelloffene Desktop-App und CLI (Apache-2.0), die Coding-Agenten ausführt und Sitzungen mit Commits verknüpft; der eigene Atlas Agent braucht eine synchronisierte Organisation mit AI-Credits',
    fr: 'Application de bureau et CLI open source (Apache-2.0) qui exécute des agents de code et relie leurs sessions aux commits ; son Atlas Agent exige une organisation synchronisée avec des crédits IA',
    ja: 'コーディングエージェントを動かし、セッションをコミットに紐付けるオープンソース（Apache-2.0）のデスクトップアプリとCLI。内蔵のAtlas Agentは同期した組織とAIクレジットが必要',
    zh: '开源（Apache-2.0）桌面应用和 CLI，运行编程智能体并把会话关联到提交；自带的 Atlas Agent 需要已同步的组织和 AI 额度',
    es: 'App de escritorio y CLI de código abierto (Apache-2.0) que ejecuta agentes de código y enlaza sus sesiones con commits; su Atlas Agent exige una organización sincronizada con créditos de IA',
    pt: 'App de desktop e CLI de código aberto (Apache-2.0) que roda agentes de código e liga as sessões a commits; o Atlas Agent próprio exige organização sincronizada com créditos de IA',
    ar: 'تطبيق سطح مكتب وأداة CLI مفتوحا المصدر (Apache-2.0) لتشغيل وكلاء البرمجة وربط جلساتهم بالـ commits؛ ويحتاج Atlas Agent الخاص به إلى مؤسسة متزامنة بأرصدة ذكاء اصطناعي',
    ko: '코딩 에이전트를 실행하고 세션을 커밋에 연결하는 오픈 소스(Apache-2.0) 데스크톱 앱과 CLI. 자체 Atlas Agent는 동기화된 조직과 AI 크레딧이 필요',
  },
  reviewSlug: 'atlas-review',
  verdict: 'Best for developers and small teams who already pay for coding agents and want a searchable record of which session changed what; its own agent needs a synced organization with AI credits, releases are tagged alpha, usage analytics are on until switched off, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2027-01-01',
}
