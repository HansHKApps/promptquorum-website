// Local AI App Directory — Conjure (layer: mobile image generation)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: conjure.photos (home, privacy.html), the App Store listing (id6758950579) and the iTunes lookup API
// (version 2.1.0, currentVersionReleaseDate 2026-10-22, free, iOS/iPadOS 18.6+, 2.5 GB, age rating 18+).
// HQ: seller Pixel Management; no address, imprint or country in the privacy policy, site or store page -> no flag.
// Last upstream update: 2.1.0 on 2026-10-22 -> 65 days old on 2026-12-26, NOT stale yet (stale warning starts after 2027-01-20).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'conjure',
  name: 'Conjure',
  categories: ['image-generation'],
  interfaces: ['mobile'],
  locality: 'local', // per its privacy policy only a user-added custom model download touches the network
  platforms: ['ios', 'ipados'], // website: iPhone and iPad; the store page also lists Mac and Apple Vision, flagged "Not verified for macOS"
  worksWith: null,
  engine: 'builtin', // Core ML Stable Diffusion XL pipeline inside the app, per the website
  license: 'Closed source', // no source repository linked on the website
  price: 'free', // App Store price Free, read 2026-12-26
  hardware: { ramGb: 6, vramGb: null, cpuOnly: false, variesByModel: false }, // website FAQ: at least 6 GB memory, iPhone 13 Pro or newer, iPad Pro/Air with M1 or newer
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['image'],
  url: 'conjure.photos',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579',
    web: 'https://conjure.photos',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6758950579) offers a free download of 2.5 GB for iOS and iPadOS 18.6 or later, and the website links to it; no terminal step',
  tagline: {
    en: 'Free iPhone and iPad app that makes Stable Diffusion XL images on the device; the App Store lists 2.5 GB, iOS 18.6 and an 18+ rating',
    de: 'Kostenlose iPhone- und iPad-App, die Stable-Diffusion-XL-Bilder auf dem Gerät erzeugt; der App Store nennt 2,5 GB, iOS 18.6 und Freigabe ab 18',
    fr: "Application gratuite pour iPhone et iPad qui crée des images Stable Diffusion XL sur l'appareil ; l'App Store indique 2.5 GB, iOS 18.6 et une classification 18+",
    ja: 'Stable Diffusion XLの画像を端末上で作る無料のiPhone/iPadアプリ。App Storeの掲載は2.5GB、iOS 18.6、年齢区分18+',
    zh: '在设备上生成 Stable Diffusion XL 图片的免费 iPhone 和 iPad 应用；App Store 显示 2.5GB、iOS 18.6 和 18+ 分级',
    es: 'App gratuita para iPhone y iPad que crea imágenes Stable Diffusion XL en el dispositivo; App Store indica 2.5 GB, iOS 18.6 y clasificación 18+',
    pt: 'App gratuito para iPhone e iPad que cria imagens Stable Diffusion XL no aparelho; a App Store indica 2.5 GB, iOS 18.6 e classificação 18+',
    ar: 'تطبيق مجاني لـ iPhone وiPad ينشئ صور Stable Diffusion XL على الجهاز؛ يذكر App Store حجم 2.5 GB ونظام iOS 18.6 وتصنيف +18',
    ko: '기기에서 Stable Diffusion XL 이미지를 만드는 무료 iPhone·iPad 앱으로, App Store에는 2.5GB, iOS 18.6, 18+ 등급이 표시됨',
  },
  reviewSlug: 'conjure-review',
  pqReview: {
    date: '2026-12-26',
    version: '2.1.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579',
  },
  verdict: 'Best for owners of a recent iPhone or iPad who want to try offline image generation without an account; limited by a 2.5 GB download, a 6 GB memory floor, an 18+ App Store rating, no stated company address and speed, privacy and filter claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-10-22', // App Store version 2.1.0, iTunes lookup currentVersionReleaseDate 2026-10-22T02:35:12Z, read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/conjure-offline-ai-images/id6758950579',
}
