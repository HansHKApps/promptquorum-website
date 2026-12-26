// Local AI App Directory — OfflineGPT by KasTech Solutions LLC (layer: iPhone on-device chat app)
// Added 2026-12-25 (intake round b22). Facts read 2026-12-25: offlinegptapp.com (home, FAQ, privacy page; read from the site's own JS bundle, robots.txt allows) and the
// App Store listing id6755918504 (version history 1.3.1 on 2026-12-15; first release 2025-12-05; in-app purchases Premium Monthly / Premium Yearly; iOS 16.0+).
// Maker claims fully on-device quantized open-source models, no account, zero telemetry; not verified. Site privacy page is dated December 2024, names no country -> HQ flag unset.
// Other App Store apps share the name OfflineGPT (other publishers); the maker's site links the KasTech listing. No founder badge, no maker outreach.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'offlinegpt',
  name: 'OfflineGPT',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // maker: models run on the iPhone, no network after setup (model download needs internet)
  platforms: ['ios', 'ipados'], // iPhone per the maker's FAQ; the App Store also shows iPad as "Designed for iPad"
  installOn: ['ios'],
  worksWith: null,
  engine: 'builtin', // ships its own downloadable quantized models; the models are not named in the sources
  license: 'Closed source',
  price: 'freemium', // free download; Premium Monthly and Premium Yearly in-app purchases
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // iPhone 12 or newer, iOS 16+, 14 Pro or newer recommended (maker FAQ)
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'offlinegptapp.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504',
    web: 'https://offlinegptapp.com',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the App Store listing (id6755918504) is a free download with in-app purchases, iOS 16.0 or later, about 55 MB; models download inside the app (about 1 to 5 GB each per the maker FAQ); no account; PromptQuorum did not install it.',
  tagline: {
    en: 'iPhone chat app that, per its maker, runs open-source models on the device without an account; free download with a Premium subscription in the store',
    de: 'iPhone-Chat-App, die laut Hersteller Open-Source-Modelle ohne Konto auf dem Gerät ausführt; kostenloser Download, im Store dazu ein Premium-Abo',
    fr: "Application de chat pour iPhone qui, selon l'éditeur, exécute des modèles open source sur l'appareil sans compte ; gratuite, avec un abonnement Premium dans le store",
    ja: '開発元によればオープンソースのモデルをアカウントなしで端末内実行するiPhoneチャットアプリ。ダウンロードは無料で、ストアにPremiumサブスクあり',
    zh: '据开发方称无需账号即可在设备上运行开源模型的 iPhone 聊天应用；免费下载，商店另有 Premium 订阅',
    es: 'App de chat para iPhone que, según su desarrollador, ejecuta modelos de código abierto en el dispositivo sin cuenta; descarga gratuita con suscripción Premium en la tienda',
    pt: 'App de chat para iPhone que, segundo o desenvolvedor, executa modelos de código aberto no aparelho sem conta; download grátis com assinatura Premium na loja',
    ar: 'تطبيق دردشة لـ iPhone يشغّل، بحسب المطوّر، نماذج مفتوحة المصدر على الجهاز دون حساب؛ تنزيل مجاني مع اشتراك Premium في المتجر',
    ko: '개발사에 따르면 계정 없이 오픈소스 모델을 기기에서 실행하는 iPhone 채팅 앱. 무료 다운로드, 스토어에 Premium 구독 별도',
  },
  reviewSlug: 'offlinegpt-review',
  pqReview: { date: '2026-12-25', version: '1.3.1', versionSourceUrl: 'https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504' },
  verdict: 'Best for iPhone owners who want to try a free offline chat app and will check what the Premium subscription adds before paying; limited by unnamed models, an unclear Premium scope, a 2024-dated privacy page, other apps sharing the name and speed, offline and privacy claims PromptQuorum could not check.',
  compare: { offline: true, modelDownloads: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15', // App Store version history: 1.3.1
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504',
}
