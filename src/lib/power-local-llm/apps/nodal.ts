// Local AI App Directory — Nodal: Private Offline AI Chat (layer: iPhone chat, image, music and voice client)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: the App Store listing (apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481: free download,
// in-app purchases Nodal Lifetime $16.99 and Nodal Monthly $6.99, iOS 18.0+, 18+, 24 languages, 8 US ratings avg 4.8, privacy label "Data Not Collected"),
// the iTunes lookup API (v1.1.4, currentVersionReleaseDate 2026-12-16T17:29:31Z, first release 2026-09-12, 162 MB; US/DE/FR/ES/JP/KR/BR/GB all list it),
// and usenodal.app (robots.txt allows all; home, /pricing checked 2026-12-08: no free tier, /privacy and /terms last updated 2026-12-08, /support).
// Own-voice feature described only as the maker's privacy policy 3.1 and terms 7.1 state it (own voice or a person with clear prior permission); not tested.
// HQ: privacy policy and terms name an individual developer based in Romania -> RO.
// Last upstream update: 2026-12-16 (store version 1.1.4) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nodal',
  name: 'Nodal',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local', // maker: no server, no account; chats, photos, images, music and recordings stay on the iPhone; internet only for model downloads/search (Hugging Face), purchase checks (Apple, RevenueCat) and support email (privacy policy 2026-12-08)
  platforms: ['ios'], // listing and site: iPhone, iOS 18.0 or later
  worksWith: ['Hugging Face', 'Apple Intelligence', 'Qwen', 'Gemma'], // model host, optional Apple model, models named on the site and in the terms
  engine: 'builtin', // runs the downloaded models itself on the device; runtime not named by the sources
  license: 'Closed source', // no repository or license text found; open-source components listed in app Settings per the terms
  price: 'paid', // free download but no free tier: Monthly $6.99 or Lifetime $16.99 (pricing page and listing, US)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // support page: largest models need 8 GB of memory
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'image', 'audio'],
  url: 'usenodal.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481',
    web: 'https://usenodal.app',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: App Store listing id6807143481 (free download with in-app purchases, iOS 18.0 or later, 162 MB, v1.1.4 updated 2026-12-16); models download inside the app afterwards, per the privacy policy',
  hqCountry: 'RO',
  hqCountrySource: 'https://usenodal.app/privacy/',
  tagline: {
    en: 'iPhone app that, per its maker, runs open-weight models for chat, photo questions, images, music and voices on the device; free to download, paid unlock required',
    de: 'iPhone-App, die laut Hersteller offene Modelle für Chat, Fotofragen, Bilder, Musik und Stimmen auf dem Gerät ausführt; gratis zu laden, Freischaltung kostenpflichtig',
    fr: 'Application iPhone qui, selon son éditeur, exécute des modèles ouverts pour le chat, les questions sur photos, les images, la musique et les voix sur l\'appareil ; téléchargement gratuit, déblocage payant',
    ja: '開発元によるとオープンモデルを端末上で動かし、チャット、写真への質問、画像、音楽、音声に使えるiPhoneアプリ。ダウンロードは無料だが、有料のアンロックが必要',
    zh: '据开发者称，在设备上运行开放模型，用于聊天、照片提问、图像、音乐和语音的 iPhone 应用；免费下载，需付费解锁',
    es: 'App para iPhone que, según su desarrollador, ejecuta modelos abiertos para chat, preguntas sobre fotos, imágenes, música y voces en el dispositivo; descarga gratuita, desbloqueo de pago',
    pt: 'App para iPhone que, segundo o desenvolvedor, executa modelos abertos para chat, perguntas sobre fotos, imagens, música e vozes no aparelho; download grátis, desbloqueio pago',
    ar: 'تطبيق لهاتف iPhone يشغّل، بحسب مطوّره، نماذج مفتوحة للمحادثة والأسئلة عن الصور والصور والموسيقى والأصوات على الجهاز؛ تنزيله مجاني ويتطلب فتحًا مدفوعًا',
    ko: '개발사에 따르면 오픈 모델을 기기에서 실행해 채팅, 사진 질문, 이미지, 음악, 음성에 쓰는 iPhone 앱으로, 다운로드는 무료지만 유료 잠금 해제가 필요함',
  },
  // Comparison attributes (mobile-chat segment), read from the listing, pricing page and support page on 2026-12-26: offline = "Download a model once and it keeps working with the network off";
  // importModels = Hugging Face search and model file import; modelDownloads = in-app model hub with downloads; visionInput = attach a picture and ask about it; voice = read-aloud voices and hands-free calls.
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true, voice: true },
  reviewSlug: 'nodal-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.1.4',
    versionSourceUrl: 'https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481',
  },
  verdict: 'Best for iPhone owners who want chat, images, music and voices on the device and accept paying for an unlock; limited by no free tier despite the free download, models that must be downloaded (the largest need 8 GB of memory), an 18+ rating and privacy-label and performance claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-16', // iTunes lookup currentVersionReleaseDate 2026-12-16T17:29:31Z (v1.1.4), read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/nodal-private-offline-ai-chat/id6807143481',
}
