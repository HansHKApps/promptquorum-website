// Local AI App Directory — Pocket AI (layer: mobile)
// Added post-Phase-1 (new tool, not part of the original migration batch).
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pocket-ai',
  name: 'Pocket AI',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['ios'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // per mypocketai.app: requires "iPhone 12 or newer, iOS 17+"; older iPhones use lighter models (Qwen 0.6B) at ~20-35 tok/s, models range ~460MB-2.7GB — no numeric RAM minimum published, and iPhones have no discrete VRAM (unified memory/Neural Engine) — verified 2026-09-13
  stars: null,
  addedDate: '2026-09-11',
  status: 'listed',
  uses: ['phone', 'chat'],
  url: 'mypocketai.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702',
    web: 'https://mypocketai.app/',
  },
  tagline: {
    en: 'iOS local LLM chat with a free tier and 39 models',
    de: 'iOS-Chat für lokale LLMs mit Gratisstufe und 39 Modellen',
    fr: 'Chat LLM local iOS avec offre gratuite et 39 modèles',
    ja: '無料版と39モデルを備えたiOSローカルLLMチャット',
    zh: '带免费版、39个模型的iOS本地LLM聊天',
    es: 'Chat LLM local para iOS con plan gratuito y 39 modelos',
    pt: 'Chat de LLM local para iOS com plano grátis e 39 modelos',
    ar: 'دردشة LLM محلية على iOS بخطة مجانية و39 نموذجًا',
    ko: '무료판과 39개 모델을 갖춘 iOS 로컬 LLM 채팅',
  },
  reviewSlug: 'pocket-ai-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { offline: true, modelDownloads: true },
  lastVerifiedDate: null, // TODO: not yet independently verified beyond the vendor's own claims
  lastUpstreamUpdate: '2026-12-10', // App Store version 3.3.6, read 2026-12-13
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/pocket-ai-no-internet/id6759989702',
  founderReviewedDate: '2026-09-13', // matches the hardware-field verification note above
  founder: {
    who: {
      en: 'Faisal, developer',
      de: 'Faisal, Entwickler',
      fr: 'Faisal, développeur',
      ja: 'Faisal氏、開発者',
      zh: 'Faisal,开发者',
      es: 'Faisal, desarrollador',
      pt: 'Faisal, desenvolvedor',
      ar: 'فيصل، مطور',
      ko: 'Faisal, 개발자',
    },
    why: 'Every good local-model app on iPhone asked for an account, a subscription, or a server round trip first. Pocket AI runs entirely on-device via llama.cpp with Metal acceleration — no account, no server.',
    best: 'Free, on-device chat with no account and no subscription — just a one-time Pro unlock for voice input.',
    limits: 'Closed source, and requires an iPhone 12 or newer since inference is memory-bound.',
    providedDate: '2026-09-08',
    // Verbatim, same text as the "From the Maker" section in the dedicated
    // review article (src/lib/power-local-llm/articles/pocket-ai-review.ts).
    fullQuote: [
      'Pocket AI exists because of one small frustration. Every good local-model app on iPhone asked me for something first: an account, a subscription, or a server round trip. I wanted none of those.',
      'The app runs open-weight models directly on the iPhone through llama.cpp with Metal acceleration. Qwen, Gemma, Llama, Mistral, Phi and DeepSeek are all in the catalogue, 28 models today. There is no account and no server. Once a model is downloaded the app works in airplane mode: on a plane, in a tunnel, or on a phone that has never been signed in to anything. Voice input uses Whisper, on device, so dictation never leaves the phone either.',
      'Pricing follows the same idea. The app is free and the Pro unlock is $4.99 once. No subscription. I would rather sell a thing than rent it.',
      'What it is not: it is not open source, and it is not for old hardware. An iPhone 12 or newer is a real requirement, because model inference is memory-bound and there is no honest way around that.',
      'It is a small app with one promise. Your conversation stays on your phone. That is the whole product.',
    ],
  },
}
