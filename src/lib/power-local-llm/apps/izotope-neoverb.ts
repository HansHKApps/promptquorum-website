// Local AI App Directory — iZotope Neoverb (layer: installed DAW audio software with machine-learning / AI-assisted processing).
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: izotope-neoverb-review.
// Sources read 2026-12-25: izotope.com/products/neoverb, product page, release notes (https://www.izotope.com/en/products/release-notes/neoverb-release-notes), user guide, izotope.com privacy policy (effective 2026-12-01),
// analytics opt-in page ("We do not collect, listen to, or upload your audio files or samples"), software licence agreement (Boris FX, Inc.).
// LOCALITY = local: installed software processing inside the user's editor/DAW; no page read describes uploading audio for processing
// (the product pages do not use the word "local").
// OWNER: Boris FX since July 2026 (Mixonline); the privacy policy and terms name Artel Software, Inc. (Florida) for the iZotope brand -> HQ US.
// Last upstream update 2026-11-19 (release notes) -> stale warning OFF. No compare segment exists for music-audio / stem cleanup.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'izotope-neoverb',
  name: 'iZotope Neoverb',
  categories: ['music-audio'],
  interfaces: ['plugin'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid', // $99 (product page)
  hardware: null, // the pages read give no RAM, CPU or GPU minimum
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'izotope.com/products/neoverb',
  storeLinks: {
    web: 'https://izotope.com/products/neoverb',
  },
  installEffort: 'installer',
  installEvidence: 'izotope.com/products/neoverb offers a free trial download ("available immediately") of AAX/AU/VST2/VST3 plug-ins for macOS and Windows; release notes mention the installer; no terminal step; checked 2026-12-25 (not downloaded)',
  hqCountry: 'US',
  hqCountrySource: 'https://izotope.com/policies/privacy-policy',
  tagline: {
    en: 'Paid reverb plug-in whose assistant uses AI to analyse your audio and set up reverb and EQ on your Mac or PC',
    de: 'Kostenpflichtiges Hall-Plug-in, dessen Assistent Ihr Audio mit KI analysiert und Hall und EQ einstellt',
    fr: 'Plug-in de réverbération payant dont l’assistant analyse le son par IA et règle réverbération et égalisation',
    ja: 'AIが音声を解析してリバーブとEQを設定する有料リバーブプラグイン（Mac・Windows）',
    zh: '付费混响插件，助手用 AI 分析音频并设置混响和均衡（Mac 与 Windows）',
    es: 'Plug-in de reverberación de pago cuyo asistente analiza el audio con IA y ajusta reverb y ecualización',
    pt: 'Plug-in de reverb pago cujo assistente analisa o áudio com IA e ajusta reverb e EQ',
    ar: 'إضافة صدى مدفوعة يحلل مساعدها الصوت بالذكاء الاصطناعي ويضبط الصدى والمعادل على Mac أو Windows',
    ko: 'AI 어시스턴트가 오디오를 분석해 리버브와 EQ를 설정하는 유료 리버브 플러그인(Mac·Windows)',
  },
  reviewSlug: 'izotope-neoverb-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.5.0',
    versionSourceUrl: 'https://www.izotope.com/en/products/release-notes/neoverb-release-notes',
  },
  verdict: 'Best for producers who want help setting up a reverb inside their own DAW at a single-plug-in price; limited by closed source, a Sonoma cut-off in 1.5.0, an unstated trial length and sound quality PromptQuorum did not test.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dawPlugin: true, audioAnalysis: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-19',
  lastUpstreamUpdateSource: 'https://www.izotope.com/en/products/release-notes/neoverb-release-notes',
}
