// Local AI App Directory — Akatheon (shared memory for AI agents; Beaverise Inc.)
// Added 2027-01-01 after a maker email (no maker approval, so no founder badge; not hands-on tested). Review: akatheon-review.
// Facts read 2027-01-01 from akatheon.com (pages, legal/privacy, legal/customer-terms) and github.com/akatheon.
// Locality 'hybrid': memory and code index on the user's machine; sign-in, daily plan check and usage counts; the agents' own AI providers; Team plan is cloud.
// HQ CA: akatheon.com/about "made in Canada by Beaverise Inc." (privacy page and customer terms name Beaverise Inc. without an address).
// Version 1.0.21 is the package version in the repository's server.json; the Mac app publishes no version number.
// Last upstream update: 2027-01-01 (commit on main, github.com/akatheon/akatheon) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'akatheon',
  name: 'Akatheon',
  categories: ['agent-memory', 'personal-assistants'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Gemini CLI', 'VS Code', 'OpenCode', 'Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Proprietary (launcher and plugins MIT)',
  price: 'paid', // $1 first week, then Pro $14.99/month (year 1) or $119.88 (year 1), vendor USD
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['build', 'docs'],
  url: 'akatheon.com',
  storeLinks: { web: 'https://www.akatheon.com', github: 'https://github.com/akatheon/akatheon' },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2027-01-01: akatheon.com/download links Akatheon.dmg (HTTP 200, 114 MB, dated 2026-12-31). Linux is a one-line terminal install.',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/akatheon/akatheon/commits/main',
  pqReview: { date: '2027-01-01', version: '1.0.21', versionSourceUrl: 'https://github.com/akatheon/akatheon/blob/main/server.json' },
  mcpSupport: true,
  // Verified 2027-01-01 against vendor pages; a missing key = not stated, never false.
  compare: { mcp: true, ollama: true, memoryViewer: true, teamSharing: true, managedCloud: true, localLlm: true, memory: true, toolUse: true },
  verdict: 'Best for people who want one memory for several coding agents on their own machine and accept a subscription; limited by closed source, a required account and default usage counts.',
  hqCountry: 'CA',
  hqCountrySource: 'https://www.akatheon.com/about',
  tagline: {
    en: "Gives Claude Code, Codex, Cursor and other agents one shared memory kept on your computer; paid, closed source",
    de: "Gibt Claude Code, Codex, Cursor und anderen Agenten ein gemeinsames Gedächtnis auf Ihrem Rechner; kostenpflichtig, nicht quelloffen",
    fr: "Donne à Claude Code, Codex, Cursor et d’autres agents une mémoire commune sur votre ordinateur ; payant, code fermé",
    es: "Da a Claude Code, Codex, Cursor y otros agentes una memoria común en tu equipo; de pago y código cerrado",
    pt: "Dá ao Claude Code, Codex, Cursor e outros agentes uma memória comum no seu computador; pago, código fechado",
    ja: "Claude CodeやCodex、Cursorなどに手元で保存する共通の記憶を提供。有料・非公開ソース",
    zh: "让 Claude Code、Codex、Cursor 等智能体共用一份存在本机的记忆；付费、闭源",
    ar: "يمنح Claude Code وCodex وCursor وغيرها ذاكرة مشتركة محفوظة على حاسوبك؛ مدفوع ومغلق المصدر",
    ko: "Claude Code, Codex, Cursor 등에 내 컴퓨터에 저장되는 공유 기억 제공. 유료, 비공개 소스",
  },
  reviewSlug: 'akatheon-review',
  lastVerifiedDate: '2027-01-01',
}
