// Local AI App Directory — iZotope Nectar (layer: installed DAW audio software with machine-learning / AI-assisted processing).
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: izotope-nectar-review.
// Sources read 2026-12-25: izotope.com/collections/nectar, product page, release notes (https://www.izotope.com/pages/release-notes/nectar), user guide, izotope.com privacy policy (effective 2026-12-01),
// analytics opt-in page ("We do not collect, listen to, or upload your audio files or samples"), software licence agreement (Boris FX, Inc.).
// LOCALITY = local: installed software processing inside the user's editor/DAW; no page read describes uploading audio for processing
// (the product pages do not use the word "local").
// OWNER: Boris FX since July 2026 (Mixonline); the privacy policy and terms name Artel Software, Inc. (Florida) for the iZotope brand -> HQ US.
// Last upstream update 2026-11-23 (release notes) -> stale warning OFF. No compare segment exists for music-audio / stem cleanup.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'izotope-nectar',
  name: 'iZotope Nectar',
  categories: ['music-audio'],
  interfaces: ['plugin'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid', // Nectar 5 $249, Elements $55; subscriptions Plus $15 / Pro $25 a month (collection page)
  hardware: null, // the pages read give no RAM, CPU or GPU minimum
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'izotope.com/collections/nectar',
  storeLinks: {
    web: 'https://izotope.com/collections/nectar',
  },
  installEffort: 'installer',
  installEvidence: 'izotope.com/products/nectar offers "Start Your 10-Day Free Trial" with desktop plug-in formats (AU/AAX/VST3) for macOS and Windows, delivered through iZotope product downloads / Product Portal; no terminal step; checked 2026-12-25 (not downloaded)',
  hqCountry: 'US',
  hqCountrySource: 'https://izotope.com/policies/privacy-policy',
  tagline: {
    en: 'Paid vocal plug-in for Mac and Windows with a sound-analysing assistant and lyrics-based effects (Moments needs an ARA host)',
    de: 'Kostenpflichtiges Vocal-Plug-in für Mac und Windows mit analysierendem Assistenten und textbasierten Effekten (Moments braucht ARA)',
    fr: 'Plug-in vocal payant pour Mac et Windows avec assistant d’analyse et effets pilotés par les paroles (Moments exige un hôte ARA)',
    ja: '音を解析するアシスタントと歌詞ベースの効果を備えた有料ボーカルプラグイン（MomentsはARA対応ホストが必要）',
    zh: '付费人声插件，带分析声音的助手和按歌词添加的效果（Moments 需支持 ARA 的宿主）',
    es: 'Plug-in vocal de pago para Mac y Windows con asistente de análisis y efectos según la letra (Moments requiere un host ARA)',
    pt: 'Plug-in vocal pago para Mac e Windows com assistente de análise e efeitos pela letra (o Moments exige host ARA)',
    ar: 'إضافة صوتية مدفوعة لنظامي Mac وWindows بمساعد يحلل الصوت وتأثيرات على الكلمات (Moments تتطلب مضيفًا يدعم ARA)',
    ko: '소리를 분석하는 어시스턴트와 가사 기반 효과를 갖춘 Mac·Windows용 유료 보컬 플러그인(Moments는 ARA 호스트 필요)',
  },
  reviewSlug: 'izotope-nectar-review',
  pqReview: {
    date: '2027-01-01',
    version: '5.0.0',
    versionSourceUrl: 'https://www.izotope.com/pages/release-notes/nectar',
  },
  verdict: 'Best for vocal producers in an ARA-capable DAW who want an assistant plus word-level effects (Moments, transcribed on the computer per the user guide); paid and closed source, Moments is not listed for Ableton Live or FL Studio, and PromptQuorum did not test sound quality.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dawPlugin: true, audioAnalysis: true },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-11-23',
  lastUpstreamUpdateSource: 'https://www.izotope.com/pages/release-notes/nectar',
}
