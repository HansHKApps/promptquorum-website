// Local AI App Directory — Privacy AI Offline Chat Bot (layer: iPhone, iPad and Mac chat app for downloadable open models)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: privacyai.app (home, pricing, FAQ, about, terms, privacy policy last updated 17/08/2024; robots.txt allows normal pages),
// the App Store listing id6526463185 (free with in-app purchases, iOS 17.0+, macOS 14.0+ on Apple M1 or later, "Data Not Collected") and the iTunes lookup API (version 4.2.6, currentVersionReleaseDate 2026-10-12).
// HQ: individual developer; privacy policy and terms state no company country (the terms only name Bolivian governing law, which does not count) -> no flag.
// Last upstream update: App Store version 4.2.6 on 2026-10-12 -> 75 days before the entry date, NOT stale yet (the warning starts on day 91, 2027-01-11).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'privacy-ai',
  name: 'Privacy AI',
  categories: ['general-chat-clients'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // per the maker, chats run on the device with downloaded open models; no cloud model named on the site or the store
  platforms: ['ios', 'mac'],
  stars: null,
  worksWith: ['Llama', 'Mistral', 'Phi', 'Gemma'],
  engine: 'builtin',
  license: 'Proprietary (closed source; no source repository found)',
  price: 'freemium', // free download with one model; other models need a subscription or one-time purchase (website FAQ, store in-app purchases)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // the app shows only models that fit the device (website FAQ); Mac needs Apple M1 or later
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat'],
  url: 'privacyai.app',
  storeLinks: {
    web: 'https://privacyai.app',
    appStore: 'https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185',
  },
  installEffort: 'installer',
  installOn: ['ios', 'mac'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6526463185, version 4.2.6, free with in-app purchases, iOS 17.0+, macOS 14.0+ on Apple M1 or later) installs with no terminal step; models are downloaded inside the app.',
  tagline: {
    en: 'iPhone, iPad and Mac chat app for downloaded open models that, per its maker, collects no data; one model is free, the rest are paid unlocks',
    de: 'Chat-App für iPhone, iPad und Mac mit heruntergeladenen offenen Modellen, die laut Hersteller keine Daten erhebt; ein Modell ist gratis, die übrigen sind bezahlte Freischaltungen',
    es: 'App de chat para iPhone, iPad y Mac con modelos abiertos descargados que, según su creador, no recoge datos; un modelo es gratis y el resto son desbloqueos de pago',
    fr: 'App de discussion pour iPhone, iPad et Mac avec des modèles ouverts téléchargés qui, selon son créateur, ne collecte aucune donnée ; un modèle est gratuit, les autres sont payants',
    ja: 'ダウンロードしたオープンモデルで動くiPhone・iPad・Mac用チャットアプリ。開発者によるとデータは収集しない。モデル1つは無料で、他は有料で解放',
    pt: 'App de chat para iPhone, iPad e Mac com modelos abertos baixados que, segundo o criador, não coleta dados; um modelo é grátis e os demais são desbloqueios pagos',
    ar: 'تطبيق دردشة لـ iPhone وiPad وMac بنماذج مفتوحة منزَّلة لا يجمع بيانات بحسب مطوّره؛ نموذج واحد مجاني وبقية النماذج بفتح مدفوع',
    zh: '适用于 iPhone、iPad 和 Mac 的聊天应用，使用下载的开放模型，据开发者称不收集数据；一个模型免费，其余需付费解锁',
    ko: '내려받은 오픈 모델로 대화하는 iPhone·iPad·Mac용 채팅 앱. 제작자에 따르면 데이터를 수집하지 않으며, 모델 하나는 무료이고 나머지는 유료 해제',
  },
  compare: { builtInEngine: true, modelDownloads: true, },
  reviewSlug: 'privacy-ai-review',
  pqReview: {
    date: '2026-12-26',
    version: '4.2.6',
    versionSourceUrl: 'https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185',
  },
  verdict: 'Best for people who want a simple chat app for downloaded open models on iPhone, iPad or Mac and are fine with paying to unlock more than one model; limited by a privacy policy dated 2024, conflicting price figures between the store and the website, a closed-source app and claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-10-12', // App Store version 4.2.6, currentVersionReleaseDate 2026-10-12, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6526463185',
}
