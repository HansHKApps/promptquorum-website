// Local AI App Directory — On Device LLM (Google Play title "Local LLM"; layer: mobile / Android)
// Added 2026-10-26 on request (Google Play link com.ondevicellm). Verified on 2026-10-26 against: the Google Play listing
// (title "Local LLM", store-page byline "Feather AI", developer account "Raushan kumar Pandey", India; version 1.0, updated
// 2026-09-11, Android 7.0+ 64-bit, 100+ downloads, Productivity, Everyone, Data safety "No data shared with third parties" and
// "No data collected", description says no account, no ads) and the developer's own site on-device-llm-ff80d.web.app with its
// privacy policy (last updated 24 August 2026; app id com.ondevicellm). DIFFERENT app from the iOS tiles `on-device-ai` and
// `ai-on-device`, and from `on-device-ai-translator` (different developer, platform and package). The developer publishes no
// source repository that was found, so the license is recorded as closed source. The engine is NOT named anywhere (models are
// GGUF files per the listing), so `engine` is `builtin` and no runtime name is claimed. The privacy policy states Firebase
// Analytics (anonymous usage events) while the Play Data safety card says "No data collected" — flagged in the review.
// The policy's contact address is the placeholder SUPPORT@EXAMPLE.COM; the Play listing shows a real support email.
// Re-verified 2026-12-22 (Google Play page: still "Updated on Sep 11, 2026", now 1K+ downloads; terms page on-device-llm-ff80d.web.app/terms.html
// last updated 2026-08-24). Last upstream update 2026-09-11 is 102 days before 2026-12-22, so the stale warning is on (>90 days).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'on-device-llm',
  name: 'On Device LLM (Local LLM)',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // listing and policy: inference runs on the phone; only model downloads, a config read and anonymous analytics use the network
  platforms: ['android'], // Google Play only, Android 7.0+, 64-bit; no iOS or desktop build found
  worksWith: ['Hugging Face', 'OpenAI-compatible clients'], // default model host huggingface.co per the privacy policy; optional local OpenAI-compatible API on the phone
  engine: 'builtin', // runtime not named by the developer; models are GGUF files per the listing
  license: 'Closed source', // no public source repository found
  price: 'free', // free install on Google Play; description says no ads; no in-app purchase is named
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // listing: roughly 1-3 GB free RAM depending on the model, 64-bit Android 7.0+
  stars: null,
  addedDate: '2026-10-26',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'on-device-llm-ff80d.web.app',
  storeLinks: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.ondevicellm',
    web: 'https://on-device-llm-ff80d.web.app',
  },
  installEffort: 'installer',
  installEvidence: 'Google Play listing com.ondevicellm (free install, Android 7.0+ 64-bit, 1K+ downloads, v1.0 updated 2026-09-11; first model download of 369 MB or more), read 2026-12-22',
  tagline: {
    en: 'Free Android chat app that says it runs open-weight models offline, with GGUF import and an optional local OpenAI-compatible API',
    de: 'Kostenlose Android-Chat-App, die laut Entwickler Open-Weight-Modelle offline ausführt, mit GGUF-Import und optionaler lokaler OpenAI-kompatibler API',
    fr: 'Appli de chat Android gratuite qui, selon son développeur, exécute des modèles open-weight hors ligne, avec import GGUF et API locale compatible OpenAI en option',
    ja: 'オープンウェイトモデルをオフラインで実行するとされる無料のAndroidチャットアプリ。GGUFの読み込みと、任意のOpenAI互換ローカルAPIに対応',
    zh: '据开发者称可离线运行开放权重模型的免费 Android 聊天应用，支持导入 GGUF，并提供可选的本地 OpenAI 兼容 API',
    es: 'App de chat gratuita para Android que, según su desarrollador, ejecuta modelos open-weight sin conexión, con importación GGUF y API local compatible con OpenAI opcional',
    pt: 'App de chat gratuito para Android que, segundo o desenvolvedor, executa modelos open-weight offline, com importação de GGUF e API local compatível com OpenAI opcional',
    ar: 'تطبيق دردشة مجاني لنظام Android يقول مطوّره إنه يشغّل نماذج مفتوحة الأوزان دون اتصال، مع استيراد GGUF وواجهة API محلية اختيارية متوافقة مع OpenAI',
    ko: '오픈 웨이트 모델을 오프라인으로 실행한다고 밝히는 무료 Android 채팅 앱. GGUF 가져오기와 선택형 로컬 OpenAI 호환 API 지원',
  },
  // Comparison attributes (mobile-chat segment), read from the Play description on 2026-10-26: offline (no internet needed once a
  // model is downloaded), modelDownloads (seven models downloadable in-app), importModels (paste a direct link to any GGUF).
  // visionInput / voice are not stated — left unset, never false.
  compare: { offline: true, modelDownloads: true, importModels: true },
  reviewSlug: 'on-device-llm-review',
  pqReview: {
    date: '2026-12-22',
    version: '1.0',
    versionSourceUrl: 'https://play.google.com/store/apps/details?id=com.ondevicellm',
  },
  verdict: 'Worth a look for Android users who want a free, account-less offline chat app with a GGUF import and a local API, as long as they accept a 1K+-install project with no public source repository found, from a single developer that has had no update since 2026-09-11.',
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-09-11', // Google Play "Updated on Sep 11, 2026" (version 1.0)
  lastUpstreamUpdateSource: 'https://play.google.com/store/apps/details?id=com.ondevicellm',
}
