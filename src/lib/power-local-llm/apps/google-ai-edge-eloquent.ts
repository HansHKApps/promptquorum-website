// Local AI App Directory — Google AI Edge Eloquent. Added 2027-01-02. No maker outreach; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: App Store listing (1.4.2), developers.google.com/edge/eloquent.
// Last upstream update: 2026-11-05 (App Store) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'google-ai-edge-eloquent',
  name: 'Google AI Edge Eloquent',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['ios', 'ipados'],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'free',
  hardware: null,
  stars: null,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['audio', 'phone'],
  url: 'developers.google.com/edge/eloquent',
  storeLinks: { appStore: 'https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519', web: 'https://developers.google.com/edge/eloquent' },
  installEffort: 'installer',
  installEvidence: 'App Store listing version 1.4.2, requires iOS/iPadOS 16 or later; checked 2027-01-02 (not installed)',
  tagline: {
    en: 'Free Google dictation app for iPhone and iPad that runs Gemma models on the device',
    de: 'Kostenlose Diktier-App von Google für iPhone und iPad mit Gemma-Modellen auf dem Gerät',
    fr: 'Application de dictée gratuite de Google pour iPhone et iPad avec des modèles Gemma sur l’appareil',
    es: 'App de dictado gratuita de Google para iPhone y iPad con modelos Gemma en el dispositivo',
    pt: 'App de ditado gratuito do Google para iPhone e iPad com modelos Gemma no aparelho',
    ja: '端末上のGemmaモデルで動くGoogleの無料音声入力アプリ（iPhone・iPad）',
    zh: 'Google 推出的免费听写应用，在 iPhone 和 iPad 本机运行 Gemma 模型',
    ar: 'تطبيق إملاء مجاني من Google لأجهزة iPhone وiPad يشغّل نماذج Gemma على الجهاز',
    ko: '기기에서 Gemma 모델로 작동하는 Google의 무료 받아쓰기 앱(iPhone·iPad)',
  },
  reviewSlug: 'google-ai-edge-eloquent-review',
  pqReview: { date: '2027-01-02', version: '1.4.2', versionSourceUrl: 'https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519' },
  compare: { languages: 15 },
  verdict: 'Best for iPhone and iPad users who want free on-device dictation; some optional features use the cloud, and PromptQuorum has not tested it.',
  menuLanguages: { codes: ['en'], sourceUrl: 'https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519', readDate: '2027-01-02' },
  processingLanguages: [{ kind: 'speech', count: '15', sourceUrl: 'https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519', readDate: '2027-01-02' }],
  smallestLlm: { basis: 'not-stated', sourceUrl: 'https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-11-05',
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519',
  hqCountry: 'US',
  hqCountrySource: 'https://policies.google.com/privacy',
}
