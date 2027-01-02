// Local AI App Directory — RespectASO (Loheden AI Solutions AB, Sweden): App Store keyword research on the Mac.
// Added 2027-01-02: named by the maker of Prokoll as a sister product; owner said add it. No founder badge. No hands-on test.
// Facts read 2027-01-02 from respectaso.com (pricing, pro, aso-autopilot, docs/local-ai, privacy, terms) and github.com/respectlytics/respectaso (README, release v3.5.1).
// The free edition has no AI; the AI tools are in paid Pro (own cloud key, or a local model via Ollama / LM Studio), hence locality 'hybrid'.
// platforms: the Mac app only; the Docker build for Linux/Windows has the non-AI core, so it is not listed as a local AI platform.
// Last upstream update: v3.5.1 (2026-12-22); the only later commit (2026-12-30) changed the README. -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'respectaso',
  name: 'RespectASO',
  categories: ['dev-tools-testing-docs', 'mcp-servers-skills'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic', 'Claude', 'Cursor'],
  engine: 'external',
  license: 'AGPL-3.0 (core); Pro features proprietary',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 565,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'respectaso.com',
  storeLinks: { web: 'https://respectaso.com/', github: 'https://github.com/respectlytics/respectaso' },
  installEffort: 'installer',
  installEvidence: 'README and release v3.5.1: RespectASO.dmg for macOS 12+ on Apple silicon; checked 2027-01-02 (not downloaded)',
  hqCountry: 'SE',
  hqCountrySource: 'https://respectaso.com/privacy/',
  tagline: {
    en: "App Store keyword research on your Mac, open-source core; paid Pro AI can use Ollama or LM Studio",
    de: "App-Store-Keyword-Recherche auf dem Mac, Open-Source-Kern; die kostenpflichtige Pro-KI kann Ollama oder LM Studio nutzen",
    fr: "Recherche de mots-clés App Store sur Mac, cœur open source ; l’IA Pro payante peut utiliser Ollama ou LM Studio",
    es: "Investigación de palabras clave del App Store en tu Mac, núcleo de código abierto; la IA Pro de pago puede usar Ollama o LM Studio",
    pt: "Pesquisa de palavras-chave da App Store no Mac, núcleo de código aberto; a IA Pro paga pode usar Ollama ou LM Studio",
    ja: "Macで行うApp Storeキーワード調査。基本はオープンソース、有料のPro AIはOllamaやLM Studioに対応",
    zh: "在 Mac 上做 App Store 关键词研究，核心开源；付费 Pro AI 可使用 Ollama 或 LM Studio",
    ar: "بحث كلمات App Store على Mac بنواة مفتوحة المصدر؛ ويمكن لذكاء Pro المدفوع استخدام Ollama أو LM Studio",
    ko: "Mac에서 하는 App Store 키워드 조사, 오픈소스 핵심 기능. 유료 Pro AI는 Ollama나 LM Studio 사용 가능",
  },
  reviewSlug: 'respectaso-review',
  pqReview: { date: '2027-01-02', version: '3.5.1', versionSourceUrl: 'https://github.com/respectlytics/respectaso/releases/tag/v3.5.1' },
  verdict: 'Best for Apple silicon app developers who want App Store keyword research that stays on their Mac; the AI tools are paid, and only a local model keeps prompts off cloud services.',
  lastVerifiedDate: '2027-01-02',
  // Menu languages: no official statement found (the website's EN/JA/DE switch is not the app's interface) -> unset.
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama', 'LM Studio'], sourceUrl: 'https://respectaso.com/docs/local-ai/', readDate: '2027-01-02' },
  // Comparison data, 2027-01-02 (README, docs, Pro page): MCP server and Ollama in Pro; no documented CLI; web UI and Docker via the Docker build (core features).
  compare: { mcp: true, mcpServer: true, mcpGateway: false, agentPlugin: false, ollama: true, cliTool: false, webUi: true, desktopApp: true, dockerDeploy: true, codeContext: false },
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/respectlytics/respectaso/releases/tag/v3.5.1',
}
