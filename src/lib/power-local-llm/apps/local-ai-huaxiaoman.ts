// Local AI App Directory — Local AI: Offline Private Chat by Wuxi Huaxiaoman Technology (layer: iPhone/iPad on-device chat)
// Added 2026-12-14 at the owner's request after the developer emailed. Not hands-on tested; no founder-review badge.
// Facts read 2026-12-14: App Store listing id6827819827 and iTunes lookup (version 1.0.10, 2026-12-09; first release 2026-10-31; iOS 17.0+; free download, $9.99 unlock).
// Locality 'local': per the developer chats run on the device; web search and a user-supplied API are optional and do send data. App Privacy label: purchases, usage data, diagnostics (not linked).
// HQ country: NOT set. The privacy policy could not be read and the listing states no address; the company name alone is not a source.
// Last upstream update: 2026-12-09. Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'local-ai-huaxiaoman',
  name: 'Local AI: Offline Private Chat (Huaxiaoman)',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['ios', 'ipados'],
  worksWith: ['Qwen3.5', 'Gemma', 'Llama', 'Hugging Face'],
  engine: 'builtin',
  license: 'Closed source',
  price: 'freemium', // free daily use; one-time $9.99 unlock (US)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // maker: 8 GB for the largest model, smaller models on 6 GB and older iPhones
  stars: null,
  addedDate: '2026-12-14',
  status: 'listed',
  uses: ['phone', 'chat', 'audio'],
  url: 'apps.apple.com/us/app/local-ai-offline-private-chat/id6827819827',
  storeLinks: { appStore: 'https://apps.apple.com/us/app/local-ai-offline-private-chat/id6827819827' },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6827819827 read 2026-12-14: version 1.0.10, iOS 17.0+, model (0.5 to 5.7 GB) downloads on first launch',
  tagline: {
    en: "iPhone and iPad chat app that runs open models on the device, with photo and document questions; free to try, one-time unlock",
    de: "Chat-App für iPhone und iPad mit offenen Modellen auf dem Gerät und Fragen zu Fotos und Dokumenten; gratis testbar, Einmalkauf",
    fr: "Application iPhone et iPad qui exécute des modèles ouverts sur l’appareil, avec questions sur photos et documents ; essai gratuit, achat unique",
    es: "App para iPhone y iPad que ejecuta modelos abiertos en el dispositivo, con preguntas sobre fotos y documentos; prueba gratis, compra única",
    pt: "App para iPhone e iPad que roda modelos abertos no aparelho, com perguntas sobre fotos e documentos; teste grátis, compra única",
    ja: "オープンモデルを端末上で実行し、写真や書類に質問できる iPhone・iPad 向けチャットアプリ。無料で試せ、買い切りで解除",
    zh: "在设备上运行开放模型、可就照片和文档提问的 iPhone 和 iPad 聊天应用；可免费试用，一次性解锁",
    ko: "공개 모델을 기기에서 실행하고 사진·문서에 질문할 수 있는 iPhone·iPad 채팅 앱. 무료 체험, 일회성 해제",
    ar: "تطبيق محادثة لـ iPhone وiPad يشغّل نماذج مفتوحة على الجهاز مع أسئلة عن الصور والمستندات، بتجربة مجانية وشراء لمرة واحدة",
  },
  compare: { offline: true, importModels: true, modelDownloads: true, visionInput: true, voice: true }, // App Store description, verified 2026-12-14
  reviewSlug: 'local-ai-huaxiaoman-review',
  pqReview: { date: '2026-12-14', version: '1.0.10', versionSourceUrl: 'https://apps.apple.com/us/app/local-ai-offline-private-chat/id6827819827' },
  verdict: 'Best for iPhone and iPad owners who want an on-device chat model with photo and document questions and a one-time unlock instead of a subscription; limited by closed source, an App Store privacy label that lists collected data, an app only weeks old, and offline and privacy claims PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-14',
  lastUpstreamUpdate: '2026-12-09',
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/local-ai-offline-private-chat/id6827819827',
}
