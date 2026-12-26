// Local AI App Directory — Mollama (layer: iPhone, iPad and Mac local AI chat app)
// Added 2026-12-26 (App Store group, round 25). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26: mollama.appxyz.com (app page, privacy policy updated 2026-12-16, support page), the App Store listing id6736948278
// (US storefront: free, in-app purchases Private Mac Annual $5.99 / Private Mac Lifetime $19.99; requires iOS 17 / iPadOS 17 / macOS 14) and
// Apple's lookup API (version 2.0.0, currentVersionReleaseDate 2026-12-16, first release 2024-10-16, 331 MB).
// Last upstream update 2026-12-16 -> not stale. No company, address or country on the site or in the privacy policy: no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mollama',
  name: 'Mollama',
  categories: ['general-chat-clients'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // maker: built-in text model runs on the device and works offline; optional Ollama/compatible service and optional paired Mac are user-configured, no Mollama server named
  platforms: ['ios', 'mac'], // App Store lists iPhone, iPad and Mac (iOS/iPadOS 17, macOS 14); Mac models and Mac tasks need Apple silicon
  worksWith: ['Ollama'],
  engine: 'both', // built-in text model plus optional connection to Ollama or a compatible service
  license: 'Closed source', // no source repository linked from the site, privacy policy or store listing
  price: 'freemium', // free download; Private Mac Annual $5.99 / Lifetime $19.99 (US App Store, 2026-12-26)
  hardware: null, // no minimum RAM or model size published
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'mollama.appxyz.com/app/en-US',
  storeLinks: {
    web: 'https://mollama.appxyz.com/app/en-US',
    appStore: 'https://apps.apple.com/us/app/mollama/id6736948278',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6736948278, version 2.0.0, free, 331 MB) installs on iPhone, iPad (iOS/iPadOS 17.0+) and Mac (macOS 14.0+) with no terminal step; Mac models and Private Mac tasks need an Apple silicon Mac.',
  tagline: {
    en: 'Free iPhone, iPad and Mac chat app with a built-in on-device model that can also connect to Ollama; Mac tasks are a paid add-on',
    de: 'Kostenlose Chat-App für iPhone, iPad und Mac mit eingebautem Modell auf dem Gerät, die sich auch mit Ollama verbindet; Mac-Aufgaben kosten extra',
    es: 'App de chat gratuita para iPhone, iPad y Mac con un modelo integrado en el dispositivo que también se conecta a Ollama; las tareas en Mac son de pago',
    fr: 'Appli de chat gratuite pour iPhone, iPad et Mac avec un modèle intégré sur l’appareil, connectable aussi à Ollama ; les tâches Mac sont payantes',
    ja: '端末内の内蔵モデルで動き、Ollamaにも接続できる無料のiPhone・iPad・Mac向けチャットアプリ。Macタスクは有料オプション',
    pt: 'App de chat gratuito para iPhone, iPad e Mac com modelo embutido no aparelho que também se conecta ao Ollama; tarefas no Mac são pagas',
    ar: 'تطبيق دردشة مجاني لأجهزة iPhone وiPad وMac بنموذج مدمج على الجهاز ويتصل أيضًا بـ Ollama؛ مهام ماك إضافة مدفوعة',
    zh: '免费的 iPhone、iPad 和 Mac 聊天应用，自带设备端模型，也能连接 Ollama；Mac 任务为付费附加项',
    ko: '기기 내장 모델로 동작하고 Ollama에도 연결되는 무료 iPhone·iPad·Mac 채팅 앱. Mac 작업은 유료 옵션',
  },
  reviewSlug: 'mollama-review',
  pqReview: {
    date: '2026-12-26',
    version: '2.0.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/mollama/id6736948278',
  },
  // Comparison attributes from the store listing and website read 2026-12-26 (maker statements); a missing key = not stated there, never false.
  compare: { offline: true, modelDownloads: true },
  verdict: 'Best for iPhone and iPad owners who want a free local AI chat app with a built-in model and an optional link to Ollama; limited by the paid Mac add-on, an unnamed built-in model, no identified maker or source repository, and offline and privacy claims PromptQuorum could not test.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-16', // Apple lookup API currentVersionReleaseDate (version 2.0.0), read 2026-12-26; 10 days old, stale warning off
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6736948278',
}
