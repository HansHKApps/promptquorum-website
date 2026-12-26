// Local AI App Directory — DontKeep (layer: mobile chat)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: dontkeep.dev (home, /en/privacy updated 2026-10-17, /en/legal-notice, /en/support), the App Store listing
// (id6823803935) and the iTunes lookup API (version 1.3, currentVersionReleaseDate 2026-12-09, releaseDate 2026-11-03, iOS 17.0+, free with one in-app purchase).
// HQ: legal notice names the publisher (an individual developer) at an address in Paris (also the FR "mentions légales" page) -> FR.
// Last upstream update: 1.3 on 2026-12-09 -> 17 days old on 2026-12-26, NOT stale (stale warning starts after 2027-03-09).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dontkeep',
  name: 'DontKeep',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // per its privacy policy the only connection is the model download from Hugging Face
  platforms: ['ios'], // the store page also lists Mac (M1, macOS 14) and Apple Vision, flagged "Designed for iPhone. Not verified for macOS"
  worksWith: null,
  engine: 'builtin', // Gemma models run through llama.cpp inside the app, per the FAQ on dontkeep.dev
  license: 'Closed source', // no source repository linked on the website
  price: 'freemium', // free app; DontKeep Pro is a one-time in-app purchase that lifts the 15-minute meeting limit; price shown in the app
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // website model table: 3 GB (Gemma 3 270M) to 12 GB (Gemma 4 E4B) recommended RAM
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'audio'],
  url: 'dontkeep.dev',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935',
    web: 'https://dontkeep.dev/en',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6823803935) offers a free download of about 17 MB for iOS 17.0 or later, and the website links to it; models of 290 MB to 4.6 GB are downloaded inside the app; no terminal step',
  hqCountry: 'FR',
  hqCountrySource: 'https://dontkeep.dev/en/legal-notice',
  tagline: {
    en: 'Free iPhone chat app that runs Gemma models on the phone; the privacy policy adds an erase delay to the close-app rule, and dictation needs iOS 26',
    de: 'Kostenlose iPhone-Chat-App, die Gemma-Modelle auf dem Telefon ausführt; die Datenschutzerklärung ergänzt eine Löschfrist, Diktat braucht iOS 26',
    fr: "Application de chat gratuite pour iPhone qui exécute des modèles Gemma sur le téléphone ; la politique ajoute un délai d'effacement, la dictée exige iOS 26",
    ja: 'GemmaモデルをiPhone上で動かす無料のチャットアプリ。ポリシーが消去の猶予を補足し、音声入力はiOS 26が必要',
    zh: '在手机上运行 Gemma 模型的免费 iPhone 聊天应用；隐私政策补充了清除延迟，语音听写需要 iOS 26',
    es: 'App de chat gratuita para iPhone que ejecuta modelos Gemma en el teléfono; la política añade un plazo de borrado y el dictado exige iOS 26',
    pt: 'App de chat gratuito para iPhone que executa modelos Gemma no celular; a política acrescenta um prazo de exclusão e o ditado exige iOS 26',
    ar: 'تطبيق محادثة مجاني لـ iPhone يشغّل نماذج Gemma على الهاتف؛ تضيف السياسة مهلة محو، ويتطلب الإملاء iOS 26',
    ko: 'Gemma 모델을 휴대폰에서 실행하는 무료 iPhone 채팅 앱으로, 방침이 삭제 유예를 덧붙이고 음성 입력에는 iOS 26이 필요함',
  },
  compare: { offline: true, modelDownloads: true, voice: true, visionInput: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'dontkeep-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.3',
    versionSourceUrl: 'https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935',
  },
  verdict: 'Best for iPhone owners who want a chat app that keeps nothing by default and can run Gemma models offline; limited by an erase delay the website does not mention, iOS 26 for dictation and meetings, up to 12 GB of memory for large models, a single named publisher with no source repository and privacy and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-09', // App Store version 1.3, iTunes lookup currentVersionReleaseDate 2026-12-09T10:29:09Z, read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/dontkeep-private-offline-ai/id6823803935',
}
