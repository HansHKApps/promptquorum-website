// Local AI App Directory — Local by Base Compute (layer: desktop app with a manager and a team of AI agents running local models).
// Added 2026-12-22 from the owner's request ("Local"; not hands-on tested). Review: local-by-base-compute-review. No maker outreach; no founder-review badge.
// NAME IS AMBIGUOUS: "Local" matched here to the Base Compute app (basecompute.co/local); the owner should confirm this is the intended app.
// Sources read 2026-12-22: basecompute.co/local (+ /privacy-statement, /terms-of-service, /contact), github.com/basecompute/local-releases (README, release 0.2.1),
// github.com/basecompute/baseRT and /superfluid (Apache-2.0 components).
// Notes:
// - Locality 'local': the models run on the user's own computer through Superfluid (installed by the app); optional cloud models need the user's own key
//   (OpenAI, Anthropic, OpenRouter) and optional web search goes through Tavily (query leaves the computer; can be turned off).
// - The app itself is closed source (releases-only repository, no licence file); Superfluid and baseRT are Apache-2.0.
// - Price: no price is listed on the pages read; the vendor says "no account and no per-token fees" -> price 'free', stated as "no price listed" in the review.
// - HQ: contact page gives "Base Compute Pty. Ltd., 333 Drummond St, Carlton VIC 3053, Australia" (offices in Melbourne and Berlin) -> AU.
// - Platforms: Mac (Apple silicon, macOS 14+), Windows x64 (installer not code-signed yet) and Linux (AppImage/.deb, x64 and arm64) since 0.2.1 (2026-12-17).
// Last upstream update: 2026-12-17 (release 0.2.1) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'local-by-base-compute',
  name: 'Local by Base Compute',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Superfluid', 'baseRT', 'OpenAI', 'Anthropic', 'OpenRouter', 'MCP clients'],
  engine: 'builtin',
  license: 'Closed source', // releases-only repository without a licence file; Superfluid and baseRT are Apache-2.0 (github.com/basecompute, 2026-12-22)
  price: 'free', // no price listed on basecompute.co/local or in the release notes; vendor: "no account and no per-token fees" (2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Mac: Apple silicon, macOS 14+; "memory decides which models fit" (basecompute.co/local FAQ); no numeric minimum published
  stars: null,
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'www.basecompute.co/local',
  storeLinks: {
    web: 'https://www.basecompute.co/local',
    github: 'https://github.com/basecompute/local-releases',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'github.com/basecompute/local-releases release 0.2.1 (2026-12-17): Local.dmg (Mac), Local-Setup.exe (Windows x64, not code-signed), AppImage and .deb (Linux x64/arm64); downloads.basecompute.co/local/latest. Checked 2026-12-22.',
  compare: { localLlm: true, memory: true, toolUse: true },
  tagline: {
    en: 'Desktop app with a manager and a team of AI agents that run open models on your own computer; web search and cloud models are optional',
    de: 'Desktop-App mit einem Manager und einem Team aus KI-Agenten, die offene Modelle auf Ihrem eigenen Rechner ausführen; Websuche und Cloud-Modelle sind optional',
    fr: 'Application de bureau avec un manager et une équipe d’agents IA qui exécutent des modèles ouverts sur votre ordinateur ; recherche web et modèles cloud facultatifs',
    ja: 'マネージャーとAIエージェントのチームが、オープンモデルを自分のPC上で実行するデスクトップアプリ。Web検索とクラウドモデルは任意です',
    zh: '桌面应用，由一个管理者和一组 AI 智能体在你自己的电脑上运行开放模型；网页搜索和云端模型均为可选',
    es: 'App de escritorio con un gestor y un equipo de agentes de IA que ejecutan modelos abiertos en tu propio equipo; la búsqueda web y los modelos en la nube son opcionales',
    pt: 'App de desktop com um gerente e uma equipe de agentes de IA que executam modelos abertos no seu próprio computador; busca na web e modelos na nuvem são opcionais',
    ar: 'تطبيق سطح مكتب بمدير وفريق من وكلاء الذكاء الاصطناعي يشغّلون نماذج مفتوحة على حاسوبك؛ والبحث في الويب والنماذج السحابية اختياريان',
    ko: '관리자와 AI 에이전트 팀이 내 컴퓨터에서 오픈 모델을 실행하는 데스크톱 앱입니다. 웹 검색과 클라우드 모델은 선택 사항입니다',
  },
  hqCountry: 'AU',
  hqCountrySource: 'https://www.basecompute.co/contact', // "Base Compute Pty. Ltd., 333 Drummond St, Carlton VIC 3053 Australia"; the privacy statement and terms name no country
  mcpSupport: true, // README: "Linear, GitHub and others through MCP"
  reviewSlug: 'local-by-base-compute-review',
  pqReview: {
    date: '2026-12-22',
    version: '0.2.1',
    versionSourceUrl: 'https://github.com/basecompute/local-releases/releases/tag/v0.2.1',
  },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-17',
  lastUpstreamUpdateSource: 'https://github.com/basecompute/local-releases/releases/tag/v0.2.1',
}
