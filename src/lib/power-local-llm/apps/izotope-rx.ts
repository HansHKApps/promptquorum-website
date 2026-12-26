// Local AI App Directory — iZotope RX (layer: installed DAW audio software with machine-learning / AI-assisted processing).
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: izotope-rx-review.
// Sources read 2026-12-25: izotope.com/collections/rx, product page, release notes (https://www.izotope.com/pages/release-notes/rx-standard), user guide, izotope.com privacy policy (effective 2026-12-01),
// analytics opt-in page ("We do not collect, listen to, or upload your audio files or samples"), software licence agreement (Boris FX, Inc.).
// LOCALITY = local: installed software processing inside the user's editor/DAW; no page read describes uploading audio for processing
// (the product pages do not use the word "local").
// OWNER: Boris FX since July 2026 (Mixonline); the privacy policy and terms name Artel Software, Inc. (Florida) for the iZotope brand -> HQ US.
// Last upstream update 2026-11-21 (release notes) -> stale warning OFF. No compare segment exists for music-audio / stem cleanup.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'izotope-rx',
  name: 'iZotope RX',
  categories: ['stem-separation-cleanup', 'music-audio'],
  interfaces: ['desktop', 'plugin'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid', // Elements $99, Standard $399, Advanced $1,399; RX 12 Standard in iZotope Pro $25 a month (collection page)
  hardware: null, // the pages read give no RAM, CPU or GPU minimum
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'izotope.com/collections/rx',
  storeLinks: {
    web: 'https://izotope.com/collections/rx',
  },
  installEffort: 'installer',
  installEvidence: 'RX 12 user guide (authorization) describes installing and signing in through the Product Portal app and a 10-day trial; editor plus plug-ins for macOS and Windows; no terminal step; checked 2026-12-25 (not downloaded)',
  hqCountry: 'US',
  hqCountrySource: 'https://izotope.com/policies/privacy-policy',
  tagline: {
    en: 'Paid audio-repair editor and plug-ins that use machine learning to remove noise and reverb and split stems',
    de: 'Kostenpflichtiger Reparatur-Editor mit Plug-ins: maschinelles Lernen gegen Rauschen und Hall, Stem-Trennung',
    fr: 'Éditeur et plug-ins payants de réparation audio : apprentissage automatique contre bruit et réverbération, séparation de pistes',
    ja: '機械学習でノイズや残響を除去し、ステム分離もできる有料の音声修復エディターとプラグイン',
    zh: '付费音频修复编辑器与插件，用机器学习去除噪声和混响并分离分轨',
    es: 'Editor y plug-ins de pago que usan aprendizaje automático para quitar ruido y reverberación y separar pistas',
    pt: 'Editor e plug-ins pagos que usam aprendizado de máquina para remover ruído e reverberação e separar stems',
    ar: 'محرر وإضافات مدفوعة لإصلاح الصوت تستخدم تعلم الآلة لإزالة الضجيج والصدى وفصل المسارات',
    ko: '머신러닝으로 잡음과 잔향을 제거하고 스템을 분리하는 유료 오디오 복원 편집기와 플러그인',
  },
  reviewSlug: 'izotope-rx-review',
  pqReview: {
    date: '2026-12-25',
    version: '12.1.0',
    versionSourceUrl: 'https://www.izotope.com/pages/release-notes/rx-standard',
  },
  verdict: 'Best for editors and post-production teams who want machine-learning repair inside their own editor or DAW; limited by expensive Advanced-only modules, closed source and repair quality PromptQuorum did not test.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, dawPlugin: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-21',
  lastUpstreamUpdateSource: 'https://www.izotope.com/pages/release-notes/rx-standard',
}
