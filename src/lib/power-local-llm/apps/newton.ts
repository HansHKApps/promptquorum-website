// Local AI App Directory — Newton - Local AI Assistant (layer: iPhone / iPad chat client)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: the App Store listing (apps.apple.com/us/app/newton-local-ai-assistant/id6813759807: free, iOS 18.0+, up to 2.7 GB,
// English only, 16+, 2 US ratings avg 5.0, developer-reported privacy label "Data Not Linked to You" with Search History for analytics and app functionality),
// the iTunes lookup API (v2.0, currentVersionReleaseDate 2026-12-19T02:50:40Z, first release 2026-11-12, sellerUrl vxnewton.com;
// storefront check: US GB JP KR BR CN SA return the listing, DE FR ES return none and the store pages 404), and vxnewton.com (robots.txt allows all;
// home, /support, /releases, /privacy titled "Privacy for iPhone"). The site home page presents a Mac public beta (0.1.12, Apple Silicon, macOS 14+, 8 GB);
// it is NOT on this tile: only the App Store iPhone/iPad app was verified. Chat works offline after download (listing); web search on by default, sends
// model-generated queries to DuckDuckGo, can be switched off (privacy page). No public source repository or license found.
// HQ: seller is an individual; no company address, imprint or country in any source -> no flag.
// Last upstream update: 2026-12-19 (store version 2.0) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'newton',
  name: 'Newton',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // maker: responses computed on the iPhone with Gemma; web search (on by default) sends model-generated queries to DuckDuckGo (privacy page)
  platforms: ['ios', 'ipados'], // listing: iOS 18.0+, "Compatible with iPhone, iPad, and iPod touch"; supported iPad list in the description
  worksWith: ['Gemma', 'DuckDuckGo'], // model and web-search tool named by the listing and privacy page
  engine: 'builtin', // runs Gemma itself on the device; runtime not named by the sources
  license: 'Closed source', // no repository or license text found
  price: 'free', // listing price 0 (iTunes lookup, 2026-12-26)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // supported-device list only; no RAM figure published
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat'],
  url: 'vxnewton.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807',
    web: 'https://vxnewton.com',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6813759807 (free, iOS 18.0 or later, up to 2.7 GB, v2.0 updated 2026-12-19); the Gemma model downloads when the app is installed or inside the app, per the privacy page',
  tagline: {
    en: 'Free iPhone and iPad chat assistant that, per its maker, runs Google\'s Gemma on the device with no account; web search is on by default',
    de: 'Kostenloser Chat-Assistent für iPhone und iPad, der laut Hersteller Googles Gemma auf dem Gerät ausführt, ohne Konto; die Websuche ist standardmäßig an',
    fr: 'Assistant de discussion gratuit pour iPhone et iPad qui, selon son éditeur, exécute Gemma de Google sur l\'appareil, sans compte ; la recherche web est activée par défaut',
    ja: '開発元によるとGoogleのGemmaを端末上で動かす、アカウント不要のiPhone・iPad向け無料チャットアシスタント。Web検索は初期設定でオン',
    zh: '面向 iPhone 和 iPad 的免费聊天助手，据开发者称在设备上运行 Google 的 Gemma，无需账号；网页搜索默认开启',
    es: 'Asistente de chat gratuito para iPhone y iPad que, según su desarrollador, ejecuta Gemma de Google en el dispositivo, sin cuenta; la búsqueda web viene activada por defecto',
    pt: 'Assistente de chat gratuito para iPhone e iPad que, segundo o desenvolvedor, executa o Gemma do Google no aparelho, sem conta; a busca na web vem ativada por padrão',
    ar: 'مساعد محادثة مجاني لهاتف iPhone وجهاز iPad يشغّل، بحسب مطوّره، نموذج Gemma من Google على الجهاز دون حساب؛ وبحث الويب مفعّل افتراضيًا',
    ko: '개발사에 따르면 Google의 Gemma를 기기에서 실행하는 계정 없는 iPhone·iPad용 무료 대화 어시스턴트로, 웹 검색은 기본으로 켜져 있음',
  },
  // Comparison attributes (mobile-chat segment), read from the listing and privacy page on 2026-12-26: offline = "Chat works offline after the app is downloaded";
  // visionInput = release notes 2.0 "Upload photos and files and ask Newton about them". Other keys are not stated by any source.
  compare: { offline: true, visionInput: true },
  reviewSlug: 'newton-review',
  pqReview: {
    date: '2026-12-26',
    version: '2.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807',
  },
  verdict: 'Best for iPhone owners with a listed model who want a free chat assistant with no account and can accept web search on by default; limited by a short device list, English only, unpublished model details, two ratings and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-19', // iTunes lookup currentVersionReleaseDate 2026-12-19T02:50:40Z (v2.0), read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807',
}
