// Local AI App Directory — Radiant Photo by Radiant Imaging Labs, AI-assisted photo editor for Mac and Windows.
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. (Not related to the radiant-canvas tile.)
// The owner asked for "Radiant Photo 2"; the current product is its successor release 2.5 (a version 2 keycode does not activate 2.5).
// Verified 2026-12-25 against radiantimaginglabs.com: product and pricing pages, blog "What's new in Radiant Photo 2.5.5"
// (19 December 2026), docs (how we use AI, activation, system requirements, PRISM), privacy policy, impressum and EULA.
// Pricing: $159 one-time (6 months of updates), $99/yr, All Access $149 first year then $199, Radiant Toolkit $50/yr; 30-day trial.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'radiant-photo',
  name: 'Radiant Photo',
  categories: ['editing-upscaling'],
  interfaces: ['desktop', 'plugin'],
  locality: 'local', // docs: AI models run on the computer; online only for licence, updates, Store, model download and opt-in features
  platforms: ['mac', 'win'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid', // one-time or subscription; 30-day trial only
  hardware: null, // no RAM/GPU requirement published
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'radiantimaginglabs.com',
  storeLinks: { web: 'https://radiantimaginglabs.com/en/products/radiant-photo' },
  installEffort: 'installer',
  installEvidence: 'radiantimaginglabs.com docs describe signed Mac and Windows installers with an in-app 30-day trial; checked 2026-12-25 (files not downloaded)',
  hqCountry: 'US',
  hqCountrySource: 'https://radiantimaginglabs.com/en/company/impressum',
  tagline: {
    en: 'AI-assisted photo editor for Mac and Windows that runs its models on your computer; standalone and plug-in',
    de: 'KI-Fotoeditor für Mac und Windows, dessen Modelle auf dem eigenen Rechner laufen; einzeln und als Plug-in',
    fr: 'Retouche photo assistée par IA pour Mac et Windows, modèles exécutés sur votre ordinateur ; seul ou en module',
    ja: 'モデルをパソコン上で動かすMac・Windows向けAI写真編集ソフト。単体でもプラグインでも利用可能',
    zh: '在自己电脑上运行模型的 Mac 与 Windows AI 修图软件，可单独使用或作为插件',
    es: 'Editor de fotos con IA para Mac y Windows que ejecuta los modelos en tu equipo; solo o como complemento',
    pt: 'Editor de fotos com IA para Mac e Windows que roda os modelos no seu computador; sozinho ou como plug-in',
    ar: 'محرر صور بالذكاء الاصطناعي لأنظمة Mac وWindows يشغّل نماذجه على حاسوبك، مستقلًا أو كإضافة',
    ko: '모델을 내 컴퓨터에서 실행하는 Mac·Windows용 AI 사진 편집기. 단독 또는 플러그인',
  },
  reviewSlug: 'radiant-photo-review',
  pqReview: { date: '2026-12-25', version: '2.5.5', versionSourceUrl: 'https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5' },
  // Comparison attributes from the product page, 2026-12-25; upscaling, noise reduction and background removal are not stated there.
  compare: { faceTools: true, objectRemoval: true, batch: true, hostPlugin: true },
  verdict: 'Best for Mac and Windows photographers who want quick, adjustable corrections processed on their own computer, also as a plug-in; limited by six months of updates on the one-time licence, periodic online licence checks, no Linux version and image quality PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5',
}
