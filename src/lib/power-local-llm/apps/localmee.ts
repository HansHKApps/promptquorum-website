// Local AI App Directory — Localmee (layer: iPhone/iPad/Mac chat app, MLX)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: localmee.com (home, /privacy "Last updated: November 2026", /terms, /support), the App Store listing
// id6759240157 (iTunes lookup API: v1.8.1, currentVersionReleaseDate 2026-12-02T10:55:23Z, first release 2026-05-09, 111.4 MB, iOS/iPadOS 18.6, macOS 14.0,
// English only, free with Pro in-app purchases $2.99/month, $24.99/year, $49.99 lifetime on the US store, privacy label "developer does not collect any data").
// HQ: terms name "Alplantis" as provider and "the laws of the Republic of Turkey" as governing law (Istanbul courts for non-EU users); the App Store
// seller is "Alplantis Girisim Teknoloji Limited Sirketi". The privacy policy names no country and neither site page has an imprint -> TR set from the terms (governing law), flagged in the report.
// Last upstream update: 1.8.1 on 2026-12-02 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'localmee',
  name: 'Localmee',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // privacy policy: chat AI runs 100% on the device with Apple MLX; dictation may use Apple's servers online, weather goes to Apple Weather, purchases to RevenueCat, models from HuggingFace
  platforms: ['ios', 'ipados', 'mac'], // support page: iPhone and iPad on iOS 18.6+, Mac on macOS 14.0+ ("universal app")
  worksWith: ['MLX', 'Hugging Face', 'Ollama'], // privacy policy: MLX; HuggingFace model downloads; support page: Mac users can use their own Ollama models with Pro
  engine: 'builtin', // MLX on the device
  license: 'Closed source', // no public repository found
  price: 'freemium', // free download and 10 free uses; Pro $2.99/month, $24.99/year, $49.99 lifetime (US App Store)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum RAM stated; lessons need an iPhone with 6 GB or more (website); iPhone/iPad models 0.6-5 GB, Mac models up to about 20 GB (support page)
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['phone', 'chat', 'docs'],
  url: 'www.localmee.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157',
    web: 'https://www.localmee.com',
  },
  installEffort: 'installer',
  installOn: ['ios', 'mac'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6759240157 offers a standard install for iPhone, iPad and Mac, no terminal step; v1.8.1 released 2026-12-02, 111.4 MB, iOS 18.6 or later, macOS 14.0 or later; the first model downloads inside the app',
  tagline: {
    en: 'Chat and study app for iPhone, iPad and Mac that runs open models on the device with MLX; only 10 uses are free, then Pro is needed',
    de: 'Chat- und Lern-App für iPhone, iPad und Mac, die offene Modelle mit MLX auf dem Gerät ausführt; nur 10 Nutzungen sind gratis, danach ist Pro nötig',
    fr: "Application de chat et d'étude pour iPhone, iPad et Mac qui exécute des modèles ouverts sur l'appareil avec MLX ; seuls 10 usages sont gratuits, puis Pro est nécessaire",
    ja: 'MLXでオープンモデルを端末上で実行するiPhone・iPad・Mac向けのチャット・学習アプリ。無料は10回までで、その後はProが必要',
    zh: '在 iPhone、iPad 和 Mac 上用 MLX 于设备端运行开放模型的聊天与学习应用；仅 10 次使用免费，之后需要 Pro',
    es: 'App de chat y estudio para iPhone, iPad y Mac que ejecuta modelos abiertos en el dispositivo con MLX; solo 10 usos son gratis y luego hace falta Pro',
    pt: 'App de chat e estudo para iPhone, iPad e Mac que executa modelos abertos no aparelho com MLX; só 10 usos são grátis e depois é preciso o Pro',
    ar: 'تطبيق محادثة ودراسة لأجهزة iPhone وiPad وMac يشغّل نماذج مفتوحة على الجهاز عبر MLX؛ 10 استخدامات فقط مجانية ثم يلزم Pro',
    ko: 'MLX로 오픈 모델을 기기에서 실행하는 iPhone·iPad·Mac용 채팅·학습 앱으로, 무료는 10회뿐이며 이후에는 Pro가 필요합니다',
  },
  // Comparison attributes (mobile chat segment), verified 2026-12-26 against localmee.com and the App Store text; a missing key = not stated there, never false.
  // offline = "Turn on airplane mode and it still answers" (store text); modelDownloads = in-app model list; voice = voice chat; visionInput = "Show it a photo and ask about it".
  compare: { offline: true, modelDownloads: true, visionInput: true, voice: true },
  reviewSlug: 'localmee-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.8.1',
    versionSourceUrl: 'https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157',
  },
  verdict: 'Best for iPhone, iPad and Mac owners who want a chat app that, per its maker, runs on the device, with documents, lessons and confirmed actions and accept only 10 free uses before Pro; limited by Ollama models on Mac needing Pro, voice, weather and purchases still contacting outside services, an English-only listing and privacy and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-02', // App Store currentVersionReleaseDate of v1.8.1, read 2026-12-26 via the iTunes lookup API
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/localmee-local-ai-chat/id6759240157',
}
