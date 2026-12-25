// Local AI App Directory — NobodyWho Chat by NobodyWho ApS (layer: on-device mobile chat app, store name "Local AI by NobodyWho")
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: App Store listing + iTunes lookup (1.6.2, 2026-12-21, iOS 16.4, free, EN/DA/FR/PT/ES), Google Play listing
// (updated 2026-12-17, developer NobodyWho ApS, Copenhagen), github.com/nobodywho-ooo/NobodyWho-Chat (README, LICENSE EUPL-1.2, releases,
// deviceMemory.ts, model catalogue URL), nobodywho.ai/posts/nobodywho-chat-app, app privacy policy (2026-11-25) and nobodywho.ai/privacy.
// HQ: nobodywho.ai/privacy says "headquartered in Copenhagen, Denmark" -> DK.
// Own-model import: not mentioned in README or listings, so compare.importModels is unset.
// Last upstream update: App Store 1.6.2, 2026-12-21 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nobodywho-chat',
  name: 'NobodyWho Chat',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // models run on the device; optional web search and online tools go online; crash/performance diagnostics go to Sentry
  platforms: ['ios', 'android'], // App Store listing also shows Mac (M1+) and Vision compatibility
  worksWith: null,
  engine: 'builtin',
  license: 'EUPL-1.2',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 12,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'www.nobodywho.ai',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/nobodywho-chat/id6781001350',
    googlePlay: 'https://play.google.com/store/apps/details?id=ai.nobodywho.mobile',
    web: 'https://www.nobodywho.ai/posts/nobodywho-chat-app',
    github: 'https://github.com/nobodywho-ooo/NobodyWho-Chat',
  },
  installEffort: 'installer',
  installEvidence: 'App Store and Google Play listings, checked 2026-12-25',
  hqCountry: 'DK',
  hqCountrySource: 'https://www.nobodywho.ai/privacy/',
  tagline: {
    en: 'Free open-source chat app that runs models on iPhone and Android; offline after download, with crash diagnostics sent to Sentry',
    de: 'Kostenlose Open-Source-Chat-App mit Modellen auf iPhone und Android; nach dem Download offline, Absturzdiagnosen gehen an Sentry',
    fr: 'Application de chat open source et gratuite exécutant des modèles sur iPhone et Android ; hors ligne après téléchargement, diagnostics vers Sentry',
    es: 'App de chat gratuita y de código abierto con modelos en iPhone y Android; sin conexión tras descargar, diagnósticos enviados a Sentry',
    pt: 'App de chat gratuito e de código aberto com modelos no iPhone e Android; offline após o download, diagnósticos enviados ao Sentry',
    ja: 'iPhoneとAndroid上でモデルを動かす無料のオープンソースチャットアプリ。取得後はオフラインで、クラッシュ診断はSentryへ送信',
    zh: '在 iPhone 和 Android 上运行模型的免费开源聊天应用；下载后可离线使用，崩溃诊断会发送到 Sentry',
    ar: 'تطبيق دردشة مجاني مفتوح المصدر يشغّل النماذج على iPhone وAndroid؛ يعمل دون اتصال بعد التنزيل ويرسل تشخيص الأعطال إلى Sentry',
    ko: 'iPhone과 Android에서 모델을 실행하는 무료 오픈소스 채팅 앱. 다운로드 후 오프라인 동작, 충돌 진단은 Sentry로 전송',
  },
  reviewSlug: 'nobodywho-chat-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.6.2',
    versionSourceUrl: 'https://apps.apple.com/us/app/nobodywho-chat/id6781001350',
  },
  compare: { offline: true, modelDownloads: true, visionInput: true, voice: true }, // maker post, privacy policy, App Store version history
  verdict: 'Best for iPhone and Android users who want a free, open-source chat app with in-app model downloads; check that you accept crash and performance diagnostics going to Sentry, and note that no import of own model files is documented; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21', // App Store version 1.6.2
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/nobodywho-chat/id6781001350',
}
