// Local AI App Directory — Tandem Browser by Robin Waslander (layer: desktop browser that AI agents operate over MCP / HTTP)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from tandembrowser.org, github.com/hydro13/tandem-browser (README, CHANGELOG, SECURITY, docs/platform-support.md,
// source at main and tag v1.11.7), the GitHub API (releases, issues, 639 stars, MIT) and the maintainer's GitHub profile (location Belgium).
// The downloadable release is v1.11.7 (2026-12-09); the source is at 1.11.10 (2026-12-10), incl. security fixes 1.11.8 / 1.11.9.
// privacy / impressum / terms pages on tandembrowser.org return 404. Not tested hands-on.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tandem-browser',
  name: 'Tandem Browser',
  categories: ['computer-browser-agents', 'browser-sidebars'],
  interfaces: ['desktop'],
  locality: 'hybrid', // browser, MCP server and data run on the computer; page content goes wherever the connected agent's model runs (local or cloud)
  platforms: ['mac', 'win', 'linux'], // macOS Apple Silicon, Windows 11 x64; Linux from source, best effort
  worksWith: ['Claude Code', 'Claude Desktop', 'Cursor', 'Windsurf', 'Ollama', 'LM Studio'],
  engine: 'external', // no bundled model
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 639, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'tandembrowser.org',
  storeLinks: {
    web: 'https://tandembrowser.org',
    github: 'https://github.com/hydro13/tandem-browser',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'GitHub release v1.11.7 assets checked 2026-12-25: tandem-browser-1.11.7-arm64.dmg, -x64-setup.exe, -x64-portable.exe (Windows unsigned); Linux is build-from-source',
  hqCountry: 'BE',
  hqCountrySource: 'https://github.com/hydro13', // maintainer's own profile states "Belgium"; the website has no privacy policy or imprint
  tagline: {
    en: 'Free open-source desktop browser where AI agents work in your tabs over MCP or HTTP, with a local or cloud model you connect',
    de: 'Kostenloser, quelloffener Desktop-Browser, in dem KI-Agenten per MCP oder HTTP in Ihren Tabs arbeiten, mit einem lokalen oder Cloud-Modell',
    fr: 'Navigateur de bureau gratuit et open source où des agents IA travaillent dans vos onglets via MCP ou HTTP, avec un modèle local ou cloud',
    ja: 'AIエージェントがMCPやHTTPで自分のタブを操作する無料のオープンソースブラウザ。ローカルかクラウドのモデルを接続',
    zh: '免费开源桌面浏览器，AI 智能体通过 MCP 或 HTTP 在你的标签页中工作，可接本地或云端模型',
    es: 'Navegador de escritorio gratuito y de código abierto donde agentes de IA trabajan en tus pestañas por MCP o HTTP, con un modelo local o en la nube',
    pt: 'Navegador de desktop gratuito e de código aberto em que agentes de IA trabalham nas suas abas via MCP ou HTTP, com modelo local ou na nuvem',
    ar: 'متصفح مكتبي مجاني ومفتوح المصدر يعمل فيه وكلاء الذكاء الاصطناعي في ألسنتك عبر MCP أو HTTP بنموذج محلي أو سحابي',
    ko: 'AI 에이전트가 MCP나 HTTP로 내 탭에서 작업하는 무료 오픈소스 데스크톱 브라우저. 로컬 또는 클라우드 모델 연결',
  },
  reviewSlug: 'tandem-browser-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.11.7',
    versionSourceUrl: 'https://github.com/hydro13/tandem-browser/releases/tag/v1.11.7',
  },
  compare: { localLlm: true, ollama: true, webBrowsing: true }, // README and website, 2026-12-25; missing key = not stated, never false
  verdict: 'Best for people who run an AI agent and want it to work beside them in one browser, and accept a developer preview; the 1.11.7 download predates two security fixes that are only in the source, the Windows builds are unsigned, no model is included, and PromptQuorum did not test the app hands-on.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-10', // v1.11.10 source commit/changelog on main
  lastUpstreamUpdateSource: 'https://github.com/hydro13/tandem-browser/blob/main/CHANGELOG.md',
}
