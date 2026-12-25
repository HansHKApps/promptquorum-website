// Local AI App Directory — Private AI Models (formerly Personal LLM), mobile offline chat by Chinese Powered Labs.
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Verified 2026-12-25 against llm.chinesepowered.com (+ privacy.html, terms.html), App Store id6754661513 and Google Play
// com.chinesepowered.localllm. Version 1.4.8, App Store release 2026-12-23 (iTunes lookup) = Play "Updated on Dec 23, 2026".
// Rename: both store listings say "Formerly Personal LLM: same app, new name."
// In-app Pro prices read 2026-12-25 (monthly / yearly / lifetime): US $4.99/$19.99/$39.99; DE, FR, ES 5.99/22.99/44.99 EUR;
// JP ¥800/¥3,000/¥6,000; BR R$29,90/129,90/249,90; KR ₩7,700/33,000/66,000. No public source repository found.
// HQ: privacy policy and terms name no country and there is no imprint; the developer's own Google Play contact block gives United States.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'private-ai-models',
  name: 'Private AI Models',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // privacy policy: AI processing on the device; network for model downloads, ads, purchases, usage counts, reports
  platforms: ['ios', 'android'],
  worksWith: null,
  engine: 'builtin', // llama.cpp inside the app
  license: 'Closed source',
  price: 'freemium', // free with ads; optional Pro (subscription or lifetime)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // models 0.8–6 GB; app shows whether a model fits the phone's RAM
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'phone'],
  url: 'llm.chinesepowered.com',
  storeLinks: {
    appStore: 'https://apps.apple.com/app/id6754661513',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.chinesepowered.localllm',
    web: 'https://llm.chinesepowered.com/',
  },
  installEffort: 'installer',
  installEvidence: 'App Store id6754661513 (version 1.4.8, 2026-12-23) and Google Play com.chinesepowered.localllm (updated 2026-12-23); checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://play.google.com/store/apps/details?id=com.chinesepowered.localllm',
  tagline: {
    en: 'Offline chat app for iPhone and Android that runs open models on the phone; free with ads, formerly Personal LLM',
    de: 'Offline-Chat-App für iPhone und Android mit offenen Modellen direkt auf dem Gerät; gratis mit Werbung, früher Personal LLM',
    fr: 'Application de discussion hors ligne pour iPhone et Android avec modèles ouverts sur le téléphone ; gratuite avec publicité, ex-Personal LLM',
    ja: '公開モデルを端末内で動かすiPhone・Android向けオフラインチャット。無料版は広告付き（旧Personal LLM）',
    zh: '在手机本机运行开放模型的 iPhone 与 Android 离线聊天应用，免费版带广告，原名 Personal LLM',
    es: 'App de chat sin conexión para iPhone y Android con modelos abiertos en el teléfono; gratis con anuncios, antes Personal LLM',
    pt: 'App de chat offline para iPhone e Android com modelos abertos no aparelho; grátis com anúncios, antes Personal LLM',
    ar: 'تطبيق محادثة دون اتصال لهواتف iPhone وAndroid يشغّل نماذج مفتوحة على الهاتف؛ مجاني مع إعلانات، واسمه السابق Personal LLM',
    ko: '공개 모델을 휴대폰에서 실행하는 iPhone·Android용 오프라인 채팅 앱. 무료판은 광고 포함, 이전 이름 Personal LLM',
  },
  reviewSlug: 'private-ai-models-review',
  pqReview: { date: '2026-12-25', version: '1.4.8', versionSourceUrl: 'https://apps.apple.com/app/id6754661513' },
  // Comparison attributes from the store listings, 2026-12-25; voice = on-device read-aloud only (no voice input stated).
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true, voice: true },
  verdict: 'Best for iPhone and Android owners who want offline chat with a small open model and accept ads or pay to remove them; limited by closed source, no company named in the privacy policy or terms, and speed and answer quality PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://apps.apple.com/app/id6754661513',
}
