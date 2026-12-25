// Local AI App Directory — Starcat (layer: GitHub Stars manager / local knowledge base for macOS)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against starcat.ink (privacy.html, eula.html, appcast.xml; no impressum page, /impressum.html is a 404),
// starcat.mintlify.app, github.com/starcat-app/Starcat (MIT) and the Mac App Store listing (seller 俐文 龚).
// Last upstream update: 2026-12-15 (commit on the dev branch; development appcast build 2026-12-10) -> NOT stale.
// Store prices read 2026-12-25 (monthly / yearly / lifetime): US $2.99/$19.99/$39.99, DE/FR/ES 2,99/22,99/44,99 EUR,
// JP 500/3000/6000 JPY, BR R$19,90/129,90/249,90, KR 4400/33000/66000 KRW. starcat.ink Direct: $3.99/$29.99/$39.99.
// HQ: EULA is governed by the law of the People's Republic of China (owner rule 2026-11-15: governing law counts).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'starcat',
  name: 'Starcat',
  categories: ['local-search'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // library in local SQLite, built-in on-device models; GitHub sync and optional cloud providers use the network
  platforms: ['mac'], // Apple Silicon, macOS 15+
  worksWith: ['Ollama', 'LM Studio', 'MCP', 'Codex', 'Claude Code'],
  engine: 'both',
  license: 'MIT',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 239,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'starcat.ink',
  storeLinks: {
    web: 'https://starcat.ink',
    appStore: 'https://apps.apple.com/app/starcat-for-github/id6788809803?mt=12',
    github: 'https://github.com/starcat-app/Starcat',
  },
  installEffort: 'installer',
  installEvidence: 'starcat.ink "Download for Mac" DMG (macOS 15+, Apple Silicon), Homebrew cask starcat-app/starcat, Mac App Store "Starcat for GitHub"; checked 2026-12-25 (not downloaded)',
  hqCountry: 'CN',
  hqCountrySource: 'https://starcat.ink/eula.html',
  tagline: {
    en: 'GitHub Stars manager and knowledge base for macOS with a free on-device model; App Store and website builds keep separate data',
    de: 'GitHub-Stars-Verwaltung und Wissensdatenbank für macOS mit kostenlosem lokalem Modell; App-Store- und Website-Version halten Daten getrennt',
    fr: 'Gestionnaire de GitHub Stars et base de connaissances pour macOS avec modèle local gratuit ; les deux versions gardent des données séparées',
    ja: '無料の端末上モデルを備えたmacOS向けGitHub Stars管理・知識ベース。App Store版と公式版はデータが別々',
    zh: 'macOS 上的 GitHub Stars 管理与知识库，内置免费端侧模型；商店版与官网版数据各自独立',
    es: 'Gestor de GitHub Stars y base de conocimiento para macOS con modelo local gratuito; las dos versiones guardan datos separados',
    pt: 'Gerenciador de GitHub Stars e base de conhecimento para macOS com modelo local gratuito; as duas versões mantêm dados separados',
    ar: 'مدير نجوم GitHub وقاعدة معرفة على macOS بنموذج محلي مجاني، ولكل من نسختي المتجر والموقع بيانات منفصلة',
    ko: '무료 기기 내 모델을 갖춘 macOS용 GitHub Stars 관리·지식 베이스. 스토어 버전과 사이트 버전은 데이터가 별개',
  },
  reviewSlug: 'starcat-review',
  pqReview: { date: '2026-12-25', version: '1.9.1', versionSourceUrl: 'https://starcat.ink/appcast.xml' },
  // localLlm: built-in on-device models; webSearch: External web search (plan comparison); privateDocs: private notes in the knowledge base; citations: RAG citations (README).
  compare: { localLlm: true, webSearch: true, privateDocs: true, citations: true },
  verdict: 'Best for Apple Silicon Mac owners who want to search and question a large list of GitHub Stars with an on-device model; limited to macOS 15+, with App Store and website builds that do not share data.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15',
  lastUpstreamUpdateSource: 'https://github.com/starcat-app/Starcat/commits/dev',
}
