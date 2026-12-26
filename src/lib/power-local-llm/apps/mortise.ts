// Local AI App Directory — Mortise (layer: iPhone, iPad and Mac local AI app for documents)
// Added 2026-12-26 (App Store group, round 25). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26: mortiseapp.com (home, models, terms updated 2026-07-22, privacy updated 2026-11-02, support; robots.txt read first: only /admin/ disallowed),
// the App Store listing id6802067148 (US $4.99; iOS/iPadOS 26.0, macOS 14.0 + M1; Family Sharing) and Apple's lookup API (version 1.32.1,
// currentVersionReleaseDate 2026-12-14, first release 2026-09-10, about 1.07 GB).
// Last upstream update 2026-12-14 -> not stale. HQ US: privacy policy places Exception To Policy in Seattle, Washington; terms name the laws of the State of Washington, United States.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mortise',
  name: 'Mortise',
  categories: ['general-chat-clients', 'document-pdf-chat'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // maker: models run entirely on the device; six listed opt-in or user-triggered network cases (privacy policy 2026-11-02)
  platforms: ['ios', 'mac'], // App Store lists iPhone, iPad, Mac and Apple Vision (no OSKey); iOS/iPadOS 26.0, macOS 14.0 with M1 or newer
  worksWith: null,
  engine: 'builtin', // built-in LFM3 1.7B plus a curated catalog of 13 downloadable open models inside the app
  license: 'Closed source', // no source repository linked from the site, terms or listing
  price: 'paid', // $4.99 one-time (US App Store, 2026-12-26), Family Sharing
  hardware: null, // per-model memory is on the maker's models page; no single minimum RAM
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'mortiseapp.com',
  storeLinks: {
    web: 'https://www.mortiseapp.com/',
    appStore: 'https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6802067148, version 1.32.1, $4.99, about 1.07 GB) installs on iPhone (iOS 26.0+), iPad (iPadOS 26.0+) and Mac (macOS 14.0+, M1 or newer) with no terminal step; the built-in model needs no download per the maker.',
  hqCountry: 'US',
  hqCountrySource: 'https://www.mortiseapp.com/terms/', // terms: laws of the State of Washington, United States; privacy policy: Exception To Policy (Seattle, Washington)
  tagline: {
    en: 'One-time-purchase iPhone, iPad and Mac app that runs 13 curated open models and chats with your documents on the device; needs iOS 26 on iPhone and iPad',
    de: 'Einmalkauf-App für iPhone, iPad und Mac mit 13 ausgewählten offenen Modellen und Dokumenten-Chat auf dem Gerät; braucht iOS 26 auf iPhone und iPad',
    es: 'App de pago único para iPhone, iPad y Mac con 13 modelos abiertos seleccionados y chat con documentos en el dispositivo; exige iOS 26 en iPhone y iPad',
    fr: 'Appli en achat unique pour iPhone, iPad et Mac avec 13 modèles ouverts sélectionnés et discussion avec vos documents sur l’appareil ; iOS 26 requis sur iPhone et iPad',
    ja: '厳選13のオープンモデルと書類チャットを端末上で動かす買い切りのiPhone・iPad・Macアプリ。iPhoneとiPadはiOS 26が必要',
    pt: 'App de compra única para iPhone, iPad e Mac com 13 modelos abertos selecionados e chat com documentos no aparelho; exige iOS 26 no iPhone e iPad',
    ar: 'تطبيق بشراء لمرة واحدة لأجهزة iPhone وiPad وMac بـ 13 نموذجًا مفتوحًا مختارًا ودردشة مع المستندات على الجهاز؛ يتطلب iOS 26 على iPhone وiPad',
    zh: '一次性买断的 iPhone、iPad 和 Mac 应用，在设备上运行 13 个精选开放模型并与文档对话；iPhone 和 iPad 需要 iOS 26',
    ko: '엄선한 오픈 모델 13개와 문서 채팅을 기기에서 실행하는 한 번 결제 iPhone·iPad·Mac 앱. iPhone과 iPad는 iOS 26 필요',
  },
  reviewSlug: 'mortise-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.32.1',
    versionSourceUrl: 'https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148',
  },
  // Comparison attributes from the store listing and website read 2026-12-26 (maker statements); a missing key = not stated there, never false.
  compare: { offline: true, modelDownloads: true, visionInput: true, multiFormat: true, citations: true },
  verdict: 'Best for owners of recent iPhones, iPads and Macs who want a one-time-purchase local AI app for questions about their own documents; limited by the iOS 26 requirement on iPhone and iPad, compact models, model ratings from the maker’s own test, and privacy and offline claims PromptQuorum could not test.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-14', // Apple lookup API currentVersionReleaseDate (version 1.32.1), read 2026-12-26; 12 days old, stale warning off
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6802067148',
}
