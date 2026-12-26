// Local AI App Directory — AiGoodbye (layer: mobile chat client)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: aigoodbye.ai (home, privacy-policy.html updated 2026-10-20, terms.html updated 2026-12-08, support.html)
// and the App Store listing id6757513032 (iTunes lookup: version 4.0.2, currentVersionReleaseDate 2026-12-25T22:01:06Z, free, iOS 26.0+).
// HQ: the pages name only "Dealer Of Happiness" (copyright 2026); no address, imprint or country -> no flag.
// Last upstream update: 4.0.2 on 2026-12-25 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'aigoodbye',
  name: 'AiGoodbye',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // models run on device; optional online lookup, iCloud sync and device link are named in the store text only
  platforms: ['ios', 'mac'],
  worksWith: null,
  engine: 'builtin', // Apple MLX or Apple Intelligence, per the website
  license: 'Closed source',
  price: 'free', // website and App Store: free, no subscriptions, in-app purchases or ads, read 2026-12-26
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM minimum published; models 0.7 to 6 GB on iPhone/iPad, up to 224 GB on Mac (store text)
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'audio', 'docs', 'phone'],
  url: 'aigoodbye.ai',
  storeLinks: {
    web: 'https://aigoodbye.ai/',
    appStore: 'https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032',
  },
  installEffort: 'installer',
  installOn: ['ios', 'mac'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6757513032 (version 4.0.2, free, 46.4 MB, iOS and iPadOS 26.0 or later, macOS 26.0 or later with Apple M1 or later); standard App Store install, models downloaded inside the app',
  tagline: {
    en: 'Free local AI chat, voice, translation and document app for iPhone, iPad and Mac that needs iOS 26 and downloads models of 0.7 to 6 GB',
    de: 'Kostenlose App für Chat, Sprache, Übersetzung und Dokumente mit lokaler KI auf iPhone, iPad und Mac; braucht iOS 26 und lädt Modelle von 0,7 bis 6 GB',
    fr: 'Application gratuite de chat, voix, traduction et documents avec IA locale pour iPhone, iPad et Mac ; exige iOS 26 et télécharge des modèles de 0,7 à 6 Go',
    ja: 'iPhone・iPad・Mac向けの無料ローカルAIアプリ（チャット・音声・翻訳・文書）。iOS 26が必要で、0.7〜6GBのモデルをダウンロードする',
    zh: '面向iPhone、iPad和Mac的免费本地AI应用，支持聊天、语音、翻译和文档；需要iOS 26，下载0.7至6GB的模型',
    es: 'App gratuita de chat, voz, traducción y documentos con IA local para iPhone, iPad y Mac; requiere iOS 26 y descarga modelos de 0,7 a 6 GB',
    pt: 'App gratuito de chat, voz, tradução e documentos com IA local para iPhone, iPad e Mac; exige iOS 26 e baixa modelos de 0,7 a 6 GB',
    ar: 'تطبيق مجاني بالذكاء الاصطناعي المحلي للدردشة والصوت والترجمة والمستندات على iPhone وiPad وMac؛ يتطلب iOS 26 وينزّل نماذج من 0.7 إلى 6 جيجابايت',
    ko: 'iPhone, iPad, Mac용 무료 로컬 AI 채팅·음성·번역·문서 앱으로 iOS 26이 필요하고 0.7~6GB 모델을 내려받음',
  },
  reviewSlug: 'aigoodbye-review',
  // Comparison attributes (segment mobile-chat): each value read on aigoodbye.ai and the App Store listing 2026-12-26; a missing key = not stated, never false.
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true, voice: true },
  pqReview: {
    date: '2026-12-26',
    version: '4.0.2',
    versionSourceUrl: 'https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032',
  },
  verdict: 'Best for iPhone, iPad and Apple silicon Mac owners on iOS 26 or macOS 26 who want free chat, transcription and translation with local AI; limited by the new-OS requirement, multi-gigabyte model downloads, optional features described only in store text and privacy and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-25', // App Store version 4.0.2, iTunes lookup currentVersionReleaseDate 2026-12-25T22:01:06Z, read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/aigoodbye-offline-ai-chat/id6757513032',
}
