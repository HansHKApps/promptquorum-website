// Local AI App Directory — Ygor (layer: iPhone/iPad/Mac chat app, on-device models)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26: App Store listing id6812893198 + iTunes lookup (version 1.6, currentVersionReleaseDate 2026-12-08, released 2026-11-04, free, iOS 26.5 / macOS 26.5 on Apple M1+),
// ygor.app (home) and ygor.app/privacy (v1.5, effective 2026-12-07); robots.txt allows all.
// Release 2026-12-08 -> NOT stale (3-month rule).
// HQ: CH. The privacy policy names an independent developer based in Zurich, Switzerland.
// Prices: free download with 20 chats and 2 folders; Ygor Lifetime in-app purchase (US $9.99; storefront prices EUR 9,99, JPY 1,500, KRW 17,000, BRL 59,90).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ygor',
  name: 'Ygor',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // maker: models run on the device; web search, weather and model downloads are optional online calls (privacy policy)
  platforms: ['ios', 'ipados', 'mac'],
  engine: 'builtin',
  worksWith: [],
  license: 'Closed source',
  price: 'freemium', // free with 20 chats / 2 folders; one-time Ygor Lifetime in-app purchase
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // site: models need 4 GB to 12 GB of memory
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'ygor.app',
  storeLinks: {
    web: 'https://ygor.app/',
    appStore: 'https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198',
  },
  hqCountry: 'CH',
  hqCountrySource: 'https://ygor.app/privacy',
  installEffort: 'installer',
  installOn: ['ios', 'mac'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6812893198, version 1.6, free download with in-app purchase, iOS 26.5+, macOS 26.5+ on Apple M1 or later) installs with no terminal step; open models download inside the app from Hugging Face (privacy policy).',
  tagline: {
    en: 'iPhone, iPad and Mac chat app that, per its maker, runs Apple Intelligence and downloaded open models on the device with no account; needs iOS 26.5 or later',
    de: 'Chat-App für iPhone, iPad und Mac, die laut Hersteller Apple Intelligence und heruntergeladene offene Modelle ohne Konto auf dem Gerät ausführt; benötigt iOS 26.5 oder neuer',
    fr: 'Application de chat pour iPhone, iPad et Mac qui, selon son éditeur, exécute Apple Intelligence et des modèles ouverts téléchargés sur l’appareil sans compte ; nécessite iOS 26.5 ou version ultérieure',
    ja: 'iPhone、iPad、Mac向けのチャットアプリ。開発元によるとアカウント不要で、Apple Intelligenceとダウンロードしたオープンモデルを端末上で実行。iOS 26.5以降が必要',
    zh: '面向 iPhone、iPad 和 Mac 的聊天应用，据开发者称无需账号，在设备上运行 Apple Intelligence 和下载的开放模型；需要 iOS 26.5 或更高版本',
    es: 'App de chat para iPhone, iPad y Mac que, según su fabricante, ejecuta Apple Intelligence y modelos abiertos descargados en el dispositivo sin cuenta; requiere iOS 26.5 o posterior',
    pt: 'App de chat para iPhone, iPad e Mac que, segundo o fabricante, executa o Apple Intelligence e modelos abertos baixados no dispositivo, sem conta; requer iOS 26.5 ou posterior',
    ar: 'تطبيق دردشة لأجهزة iPhone وiPad وMac يشغّل Apple Intelligence ونماذج مفتوحة منزَّلة على الجهاز دون حساب بحسب مطوّره؛ يتطلب iOS 26.5 أو أحدث',
    ko: 'iPhone, iPad, Mac용 채팅 앱으로, 개발사에 따르면 계정 없이 Apple Intelligence와 내려받은 오픈 모델을 기기에서 실행함. iOS 26.5 이상 필요',
  },
  reviewSlug: 'ygor-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.6',
    versionSourceUrl: 'https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198',
  },
  // offline, modelDownloads, visionInput, voice from ygor.app (home) read 2026-12-26. importModels not set.
  compare: { offline: true, modelDownloads: true, visionInput: true, voice: true },
  verdict: 'Best for iPhone and Mac users on iOS 26.5 or later who want maker-stated on-device chat with downloadable open models and no account; limited by the new operating system requirement, 4 to 12 GB model memory needs, optional web search and weather that go online, and speed, quality and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-08', // App Store lookup currentVersionReleaseDate (version 1.6), read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/ygor-private-on-device-ai/id6812893198',
}
