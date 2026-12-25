// Local AI App Directory — PageGrok (page-summary side panel for Chromium browsers).
// Added 2026-12-12 at the owner's request (not hands-on tested, no maker contact).
// Sources read 2026-12-12: pagegrok.org (home, pricing, privacy dated 2026-12-08, local-ai-browser), Edge Add-ons listing JSON
// (version 1.1.4, lastUpdateDate 2026-12-09). Chrome Web Store listing NOT read.
// - locality = hybrid: default is Built-in AI (cloud, via api.pagegrok.org -> OpenRouter); local via Ollama / LM Studio / oMLX.
// - License 'Not stated': no licence or source repository found.
// - HQ flag: NOT set. Privacy policy names no company, address, law or country.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pagegrok',
  name: 'PageGrok',
  categories: ['browser-sidebars'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // Chrome, Edge and other Chromium browsers with the Side Panel API
  worksWith: ['Ollama', 'LM Studio', 'oMLX', 'OpenAI API', 'Chrome', 'Edge'],
  engine: 'external',
  license: 'Not stated',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-12',
  status: 'listed',
  uses: ['chat'],
  url: 'pagegrok.org',
  storeLinks: { web: 'https://www.pagegrok.org' },
  installEffort: 'hosted',
  installEvidence: 'On 2026-12-12 pagegrok.org linked a Chrome Web Store extension and a Microsoft Edge Add-ons listing (version 1.1.4, updated 2026-12-09).',
  tagline: {
    en: 'Summarizes the page you are on in a side panel. Cloud AI by default; switch to Ollama, LM Studio or oMLX to keep page text on your computer.',
    de: 'Fasst die offene Seite in einer Seitenleiste zusammen. Ab Werk Cloud-KI; mit Ollama, LM Studio oder oMLX bleibt der Seitentext auf dem Rechner.',
    fr: 'Résume la page ouverte dans un panneau latéral. IA cloud par défaut ; avec Ollama, LM Studio ou oMLX, le texte reste sur votre ordinateur.',
    ja: '開いているページをサイドパネルで要約。初期設定はクラウドAIで、Ollama・LM Studio・oMLXに切り替えると本文は端末内にとどまります。',
    zh: '在侧边栏总结当前网页。默认使用云端 AI，切换到 Ollama、LM Studio 或 oMLX 后网页文本留在本机。',
    es: 'Resume en una barra lateral la página abierta. IA en la nube por defecto; con Ollama, LM Studio u oMLX el texto se queda en tu equipo.',
    pt: 'Resume a página aberta em uma barra lateral. IA na nuvem por padrão; com Ollama, LM Studio ou oMLX o texto fica no seu computador.',
    ar: 'يلخّص الصفحة المفتوحة في شريط جانبي. السحابة افتراضياً، ومع Ollama أو LM Studio أو oMLX يبقى نص الصفحة على جهازك.',
    ko: '열린 페이지를 사이드 패널에서 요약합니다. 기본은 클라우드 AI이며 Ollama·LM Studio·oMLX로 바꾸면 본문이 컴퓨터에 남습니다.',
  },
  reviewSlug: 'pagegrok-review',
  pqReview: { date: '2026-12-12', version: '1.1.4', versionSourceUrl: 'https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea' },
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { pageChat: true, ollama: true, customEndpoint: true },
  lastVerifiedDate: '2026-12-12',
  lastUpstreamUpdate: '2026-12-09', // Edge Add-ons lastUpdateDate
  lastUpstreamUpdateSource: 'https://microsoftedge.microsoft.com/addons/detail/gdmeidjkfpoicbbepkoaoeghclbhonea',
}
