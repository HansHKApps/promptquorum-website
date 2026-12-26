// Local AI App Directory — iZotope Ozone (layer: installed DAW audio software with machine-learning / AI-assisted processing).
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: izotope-ozone-review.
// Sources read 2026-12-25: izotope.com/collections/ozone, product page, release notes (https://www.izotope.com/pages/release-notes/ozone-advanced), user guide, izotope.com privacy policy (effective 2026-12-01),
// analytics opt-in page ("We do not collect, listen to, or upload your audio files or samples"), software licence agreement (Boris FX, Inc.).
// LOCALITY = local: installed software processing inside the user's editor/DAW; no page read describes uploading audio for processing
// (the product pages do not use the word "local"). The Ozone 12.2.0 subscription-only chat assistant is separate; where it runs is not documented.
// OWNER: Boris FX since July 2026 (Mixonline); the privacy policy and terms name Artel Software, Inc. (Florida) for the iZotope brand -> HQ US.
// Last upstream update 2026-10-20 (release notes) -> stale warning OFF. No compare segment exists for music-audio / stem cleanup.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'izotope-ozone',
  name: 'iZotope Ozone',
  categories: ['music-audio'],
  interfaces: ['plugin'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid', // Elements $55, Standard $219, Advanced $499; iZotope Pro $25 a month (collection page)
  hardware: null, // the pages read give no RAM, CPU or GPU minimum
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'izotope.com/collections/ozone',
  storeLinks: {
    web: 'https://izotope.com/collections/ozone',
  },
  installEffort: 'installer',
  installEvidence: 'izotope.com/products/ozone-advanced offers "Start Your 10-Day Free Trial" of AU/AAX/VST3 plug-ins for macOS and Windows via iZotope product downloads; no terminal step; checked 2026-12-25 (not downloaded)',
  hqCountry: 'US',
  hqCountrySource: 'https://izotope.com/policies/privacy-policy',
  tagline: {
    en: 'Paid mastering suite whose Master Assistant analyses your mix inside the DAW; neural nets for stems in Ozone 12',
    de: 'Kostenpflichtige Mastering-Suite, deren Master Assistant den Mix in der DAW analysiert; neuronale Netze für Stems',
    fr: 'Suite de mastering payante dont Master Assistant analyse le mix dans la DAW ; réseaux neuronaux pour les pistes',
    ja: 'DAW内でミックスを解析するMaster Assistantと、ステム用ニューラルネットを備えた有料マスタリングスイート',
    zh: '付费母带套件，Master Assistant 在 DAW 内分析混音，用神经网络处理分轨',
    es: 'Suite de masterización de pago cuyo Master Assistant analiza la mezcla en el DAW; redes neuronales para pistas',
    pt: 'Suíte de masterização paga cujo Master Assistant analisa a mix na DAW; redes neurais para stems',
    ar: 'حزمة ماسترينغ مدفوعة يحلل Master Assistant فيها المزيج داخل DAW مع شبكات عصبية للمسارات',
    ko: 'DAW 안에서 믹스를 분석하는 Master Assistant와 스템용 신경망을 갖춘 유료 마스터링 제품',
  },
  reviewSlug: 'izotope-ozone-review',
  pqReview: {
    date: '2026-12-25',
    version: '12.2.0',
    versionSourceUrl: 'https://www.izotope.com/pages/release-notes/ozone-advanced',
  },
  verdict: 'Best for producers and mastering engineers who want assisted mastering inside their DAW; limited by edition gates (component plug-ins, Stem EQ and Unlimiter only in Advanced), closed source and results PromptQuorum did not test.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dawPlugin: true, audioAnalysis: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-20',
  lastUpstreamUpdateSource: 'https://www.izotope.com/pages/release-notes/ozone-advanced',
}
