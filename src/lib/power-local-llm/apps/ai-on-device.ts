// Local AI App Directory — AI on Device (layer: mobile)
// Paid, single-fixed-model on-device chat app for iPhone/Mac by independent developer
// Eduardo Dominguez Menendez. Has a full PromptQuorum review (ai-on-device-review), so
// tagline/url/license/platforms are sourced from that article and from direct
// verification against the App Store listing.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ai-on-device',
  name: 'AI on Device',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['ios', 'mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // per App Store listing (apps.apple.com/us/app/ai-on-device/id6753206463): "Requires iOS 26.0 or later" / "macOS 26.0 or later" and "ONLY WORKS ON COMPATIBLE DEVICES WITH APPLE INTELLIGENCE" — the hard requirement is Apple Intelligence device compatibility, not a published RAM/VRAM number; verified 2026-09-13
  stars: null,
  addedDate: '2026-09-12',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: null,
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/ai-on-device/id6753206463',
  },
  tagline: {
    en: 'Prompt templates for Apple\'s on-device model, $4.99 one-time — needs Apple Intelligence',
    de: 'Prompt-Vorlagen für Apples On-Device-Modell, einmalig 4,99 $ — braucht Apple Intelligence',
    fr: 'Modèles de prompts pour le modèle embarqué d\'Apple, 4,99 $ à vie — Apple Intelligence requis',
    ja: 'Appleのオンデバイスモデル用プロンプトテンプレート、4.99ドル買い切り — Apple Intelligence必須',
    zh: 'Apple 端侧模型的提示词模板,一次性 4.99 美元 — 需要 Apple Intelligence',
    es: 'Plantillas para el modelo local de Apple, 4,99 $ pago único — requiere Apple Intelligence',
    pt: 'Modelos de prompt para o modelo local da Apple, US$ 4,99 — requer Apple Intelligence',
    ar: 'قوالب موجّهات لنموذج Apple المحلي، 4.99 دولار لمرة واحدة — يتطلب Apple Intelligence',
    ko: 'Apple 온디바이스 모델용 프롬프트 템플릿, 4.99달러 일회성 — Apple Intelligence 필요',
  },
  reviewSlug: 'ai-on-device-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  compare: { offline: true, importModels: false, modelDownloads: false },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2025-10-13', // App Store version history, read 2026-12-13
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/ai-on-device/id6753206463',
}
