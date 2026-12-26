// Local AI App Directory — Vibe-Research (layer: stock research workbench that runs on your computer; MIT; cloud subscriptions or a model API, local model documented).
// Added 2026-12-25 from the owner's request. Review: vibe-research-review. No maker outreach; no founder-review badge; not hands-on tested.
// Sources read 2026-12-25: viberesearch.wiki, github.com/simonlin1212/Vibe-Research (README_en.md, docs/model-access.md, LICENSE, releases, commits, GitHub API).
// Notes:
// - Locality 'hybrid': app, ledger and documents stay on the user's computer; the model is a Claude Code / Codex / WorkBuddy subscription or a Chat Completions API,
//   which may be a model on the same computer (docs/model-access.md section 5; the self-hosted template is untested by the maker).
// - Install: release v2.3.1 ships win-x64, mac-arm64 and mac-x64 zips with double-click start scripts (unsigned) -> 'installer' on win/mac; Linux is source only.
// - HQ flag: NOT set (no company, imprint or privacy page found; individual maintainer without stated location).
// - Last upstream update: 2026-12-18 (release v2.3.1) -> stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vibe-research',
  name: 'Vibe-Research',
  categories: ['finance', 'search-deep-research'],
  interfaces: ['web'], // local browser UI on 127.0.0.1:5930
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'OpenAI API', 'DeepSeek', 'MCP'], // README_en "Supported AI" + MCP section
  engine: 'external', // no model bundled
  license: 'MIT',
  price: 'free', // MIT code; AI subscription or API cost is the user's
  hardware: null, // no figure published; depends on the model chosen
  stars: 4360, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'viberesearch.wiki',
  storeLinks: { web: 'https://viberesearch.wiki', github: 'https://github.com/simonlin1212/Vibe-Research' },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'Release v2.3.1 assets VibeResearch-2.3.1-win-x64.zip, -mac-arm64.zip, -mac-x64.zip (about 250 MB, with sha256); README: unzip and double-click Start-VibeResearch.cmd / .command; not code-signed (SmartScreen / quarantine step). Linux: source install. checked 2026-12-25 (files not downloaded)',
  mcpSupport: true, // README: MCP server with 8 tools
  compare: { localLlm: true, webSearch: true, privateDocs: true, citations: true, mcp: true, backtesting: true }, // README_en + docs/model-access.md read 2026-12-25
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/simonlin1212/Vibe-Research/releases/tag/v2.3.1',
  pqReview: { date: '2026-12-25', version: '2.3.1', versionSourceUrl: 'https://github.com/simonlin1212/Vibe-Research/releases/tag/v2.3.1' },
  tagline: {
    en: 'Open-source stock research workbench for China, US and Hong Kong shares that runs on your computer; Chinese-language UI, cloud subscription or your own model API',
    de: 'Open-Source-Arbeitsplatz für Aktienrecherche (China, USA, Hongkong) auf dem eigenen Rechner; Oberfläche auf Chinesisch, Cloud-Abo oder eigene Modell-API',
    fr: "Espace open source de recherche boursière (Chine, États-Unis, Hong Kong) sur votre ordinateur ; interface en chinois, abonnement cloud ou votre propre API de modèles",
    es: 'Espacio de código abierto para investigar acciones de China, EE. UU. y Hong Kong en tu equipo; interfaz en chino, suscripción en la nube o tu propia API de modelos',
    pt: 'Ambiente de código aberto para pesquisar ações da China, EUA e Hong Kong no seu computador; interface em chinês, assinatura na nuvem ou sua própria API de modelos',
    ja: '中国・米国・香港株の調査を自分のPCで行うオープンソースのワークベンチ。画面は中国語で、クラウドのサブスクリプションか自前のモデルAPIを使う',
    zh: '在本机运行的开源投研工作台，覆盖A股、美股和港股；中文界面，使用云端订阅或自带模型API',
    ar: 'منصة مفتوحة المصدر لبحث أسهم الصين وأمريكا وهونغ كونغ على حاسوبك؛ واجهة صينية واشتراك سحابي أو واجهة نموذج خاصة بك',
    ko: '중국·미국·홍콩 주식을 내 PC에서 조사하는 오픈소스 워크벤치. 화면은 중국어이며 클라우드 구독이나 직접 연결한 모델 API를 사용',
  },
  reviewSlug: 'vibe-research-review',
  lastVerifiedDate: '2026-12-25',
}
