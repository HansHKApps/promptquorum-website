// Local AI App Directory — Pixelmator Pro (layer: desktop and iPad image editor, Images & Video / Photo editing & upscaling; hybrid)
// Added 2026-12-24 from the owner's request (the owner's list is a pointer only). NOT hands-on tested; no maker outreach; no founder-review badge.
// Sources read 2026-12-24: apple.com/pixelmator-pro/ (pixelmator.com now redirects there), apple.com/apple-creator-studio/ (+ de, fr, es, jp, br, kr regional pages for prices), the Mac App Store listing id1289583905
// (iTunes lookup: v3.8, 2026-04-09, $49.99, macOS 12+), the App Store listing "Pixelmator Pro: Edit Images" id6746662575 (iTunes lookup: v5.0, 2026-11-18, free with in-app purchases, macOS 26+ / iPadOS 26+),
// support.apple.com/en-us/127888 (intelligence features: providers, privacy, limits), the Pixelmator Pro User Guide for Mac, and Apple's Media Services Terms (US).
// Local vs cloud (maker statements, attributed in the review): Apple's listing says the app has "machine learning-powered tools" (ML Enhance, Match Colors, Super Resolution, Denoise, Deband, Crop, Quick Selection,
// background removal). NO Apple page read says where those tools run (Mac or server) -> the review says so plainly. Apple Support says Generate Image, Generate Shape and Generate Fill are powered by third-party providers
// (Google Gemini models for these), are exclusive to Apple Creator Studio subscribers, and send "your request and any content you share" to the provider. The one-time Mac listing's privacy label lists only crash data (not linked).
// -> hybrid, labelled exactly as stated; not claimed as local.
// Prices (USD, Apple pages): one-time Mac purchase $49.99; Apple Creator Studio (includes Pixelmator Pro) $12.99/month or $129/year, 1 month free trial for new subscribers. Local: EUR 59,99 one-time and EUR 12,99/129 (DE, FR, ES stores),
// JPY 8,000 and 1,780/17,800, BRL 299,90 and 39,90/399, KRW 77,000 and 19,000/190,000 (App Store lookups and apple.com regional Creator Studio pages, 2026-12-24).
// Not open source: Apple's pages link no source code. HQ: Apple Inc., One Apple Park Way, Cupertino, California; Media Services Terms governed by California law -> US.
// Last upstream update: 5.0 on 2026-11-18 (App Store version history) -> NOT stale (3-month rule). The separate one-time Mac listing is at 3.8 (2026-04-09).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pixelmator-pro',
  name: 'Pixelmator Pro',
  categories: ['editing-upscaling'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // Apple lists machine learning-powered editing tools without saying where they run; Generate Image, Generate Shape and Generate Fill use third-party cloud providers per Apple Support
  platforms: ['mac', 'ipados'], // Mac (macOS 26 for 5.0; the one-time listing 3.8 says macOS 12+) and iPad (iPadOS 26, M1 or later / A17 Pro mini); not iPhone, Windows or Linux
  worksWith: ['Apple Creator Studio', 'Final Cut Pro', 'Apple Pencil', 'Photos'],
  engine: 'builtin', // the editing tools ship inside the app; the generative features call third-party providers named by Apple Support
  license: 'Proprietary (closed source)', // Apple's pages link no source code and state no licence
  price: 'paid', // one-time Mac purchase $49.99, or Apple Creator Studio $12.99/month or $129/year (Apple pages, USD, 2026-12-24)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no RAM figure stated; intelligence features need an Apple silicon Mac
  stars: null, // no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'apple.com/pixelmator-pro',
  storeLinks: {
    web: 'https://www.apple.com/pixelmator-pro/',
    appStore: 'https://apps.apple.com/us/app/pixelmator-pro-edit-images/id6746662575',
  },
  installEffort: 'installer',
  installEvidence: 'apple.com/pixelmator-pro and the App Store listings checked 2026-12-24: standard App Store install on Mac (one-time listing id1289583905, $49.99, v3.8) and Mac plus iPad (id6746662575, v5.0, 678 MB, in-app purchases for the Apple Creator Studio subscription); no terminal step',
  hqCountry: 'US',
  hqCountrySource: 'https://www.apple.com/legal/internet-services/itunes/us/terms.html', // Apple Inc., One Apple Park Way, Cupertino, California; governed by California law
  tagline: {
    en: 'Image editor for Mac and iPad that Apple lists with machine learning-powered tools for background removal, upscaling and noise removal; generative features use third-party cloud providers; one-time Mac purchase or Apple Creator Studio',
    de: 'Bildeditor für Mac und iPad, den Apple mit Werkzeugen auf Basis von maschinellem Lernen für Hintergrundentfernung, Hochskalierung und Entrauschen aufführt; generative Funktionen nutzen Cloud-Anbieter; Einmalkauf für den Mac oder Apple Creator Studio',
    fr: 'Éditeur d’images pour Mac et iPad qu’Apple présente avec des outils d’apprentissage automatique pour la suppression d’arrière-plan, l’agrandissement et la réduction du bruit ; les fonctions génératives passent par des fournisseurs cloud tiers ; achat unique sur Mac ou Apple Creator Studio',
    ja: 'MacとiPad向けの画像編集アプリ。Appleは背景除去・拡大・ノイズ除去の機械学習ツールを掲載し、生成機能は外部のクラウド事業者を利用します。Macの買い切り、またはApple Creator Studioで利用できます',
    zh: '适用于 Mac 和 iPad 的图像编辑应用，Apple 列出了用于去除背景、放大和降噪的机器学习工具，生成式功能使用第三方云服务商；可在 Mac 上一次性购买，或通过 Apple Creator Studio 使用',
    es: 'Editor de imágenes para Mac y iPad que Apple presenta con herramientas de aprendizaje automático para quitar fondos, ampliar y reducir ruido; las funciones generativas usan proveedores en la nube de terceros; compra única en Mac o Apple Creator Studio',
    pt: 'Editor de imagens para Mac e iPad que a Apple apresenta com ferramentas de aprendizado de máquina para remover fundo, ampliar e reduzir ruído; os recursos generativos usam provedores de nuvem de terceiros; compra única no Mac ou Apple Creator Studio',
    ar: 'محرر صور لأجهزة Mac وiPad تعرض Apple له أدوات تعلم آلي لإزالة الخلفية والتكبير وتقليل الضوضاء؛ وتستخدم ميزاته التوليدية مزودي سحابة تابعين لجهات خارجية؛ شراء لمرة واحدة على Mac أو عبر Apple Creator Studio',
    ko: 'Mac과 iPad용 이미지 편집 앱입니다. Apple은 배경 제거·확대·노이즈 제거용 머신러닝 도구를 소개하며, 생성 기능은 외부 클라우드 제공업체를 사용합니다. Mac 일회성 구매 또는 Apple Creator Studio로 이용합니다',
  },
  reviewSlug: 'pixelmator-pro-review',
  pqReview: {
    date: '2026-12-24',
    version: '5.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/pixelmator-pro-edit-images/id6746662575',
  },
  verdict: 'Best for Mac and iPad users who want one image editor with the machine learning-powered tools Apple lists (background removal, upscaling, noise removal, selections) and who accept that Apple does not say where those tools run, that the generative features go to third-party cloud providers and need an Apple Creator Studio subscription, and that PromptQuorum has not tested anything hands-on.',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, backgroundRemoval: true, objectRemoval: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-11-18', // App Store version history, Pixelmator Pro: Edit Images 5.0 (iTunes lookup currentVersionReleaseDate 2026-11-18), read 2026-12-24
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/pixelmator-pro-edit-images/id6746662575',
}
