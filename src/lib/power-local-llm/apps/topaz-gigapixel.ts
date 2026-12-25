// Local AI App Directory — Topaz Gigapixel (layer: image; paid desktop AI image upscaler from Topaz Labs for Mac and Windows, standalone or plugin; local rendering plus optional cloud rendering, so hybrid).
// Added 2026-12-24 from the owner's list (Group A: established commercial apps). NOT hands-on tested; no installer downloaded, no trial, no account, maker not contacted. Review: topaz-gigapixel-review. No founder-review badge.
// Facts read 2026-12-24 from the maker's own pages: topazlabs.com/topaz-gigapixel (product page), topazlabs.com/pricing, topazlabs.com/privacy, docs.topazlabs.com (topaz-gigapixel/quick-start, /system-requirements,
// /cloud-rendering, /enhancements/ai-models, /ai-models/core-models, /ai-models/generative-models), docs.topazlabs.com/sales-account-licensing/before-you-buy/terms (Terms and Conditions, last modified 2024-09-16),
// community.topazlabs.com Gigapixel releases category (release post "Topaz Gigapixel v1.5.2", Released December 17, 2026; post created 2026-12-17 per the forum API).
// Local/cloud (maker statements, attributed in the review): product page "Local or cloud rendering." / "Private local rendering. Your files never leave your computer."; docs: core models run locally and "Cloud rendering is not available" for them;
// "Cloud Rendering is available for use with generative models", cloud render "sends images to Topaz's servers" (quick-start), results kept 7 days, not available when used as a plugin; install, activation and updates need internet.
// Label: hybrid (local rendering is the baseline and unlimited; cloud rendering is an option for generative models).
// Price (pricing page, "$" shown, USD per the page's "$1M USD" footnote, read 2026-12-24): Topaz Gigapixel Personal $19/mo (annual commitment, billed monthly for 12 months), $29/mo (monthly), $149/yr (billed annually);
// Pro $54/mo (billed monthly for 12 months), $42/mo ($499 billed annually). Also included in the Topaz Studio plans. Limited commercial use on Personal (orgs under $1M USD annual revenue), full commercial use on Pro. No perpetual licence on the page. No free plan found.
// Licence: proprietary (closed source); no public repository. Stars unset (as superwhisper/keeploop).
// HQ: Topaz Labs, 5100 Belt Line Rd, Dallas, Texas 75254 (privacy page address; JSON-LD addressCountry "US"); Terms and Conditions: Topaz Labs Inc., Dallas, Texas -> US. Neither page states a governing-law clause.
// Last upstream update: 2026-12-17 (v1.5.2 release post) -> NOT stale (3-month rule). Version numbering note: the maker's release posts for "Topaz Gigapixel" run 1.3.x to 1.5.2 (older Gigapixel AI posts reach 8.x); the review gives only what the posts say.
// Siblings Topaz Photo and Topaz Video are separate tiles by other sessions; this tile does not link to them.
// No compare block: editing-upscaling has no comparison segment in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'topaz-gigapixel',
  name: 'Topaz Gigapixel',
  categories: ['editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'hybrid', // maker: "Local or cloud rendering."; core models run locally, cloud rendering is an option for generative models and sends images to the maker's servers
  platforms: ['mac', 'win'], // product page "Available for mac and windows"; docs list Windows 10/11 (x64 and Snapdragon ARM) and macOS 13+ (Apple silicon and Intel)
  worksWith: ['Photoshop', 'Lightroom Classic'], // plugins listed on the product page and in the docs
  engine: 'builtin', // ships its own models (core models run locally; generative models need 8 GB VRAM per the docs)
  license: 'Proprietary (closed source)', // no public repository; subscription software
  price: 'paid', // subscription only on the pricing page: Personal $19/mo (annual commitment), $29/mo, $149/yr; Pro $54/mo or $499/yr (read 2026-12-24); no free plan found
  hardware: { ramGb: 16, vramGb: 6, cpuOnly: false }, // docs minimums: 16 GB RAM, dedicated 6 GB VRAM GPU on Windows (Apple silicon M-series on Mac); generative models need 8 GB VRAM
  stars: null, // closed source, no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'topazlabs.com/topaz-gigapixel',
  storeLinks: {
    web: 'https://www.topazlabs.com/topaz-gigapixel',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Release post "Topaz Gigapixel v1.5.2" (community.topazlabs.com, 2026-12-17) lists per-OS installers on downloads.topazlabs.com: Windows .msi, Windows Snapdragon .msi, Apple silicon Mac .pkg, Intel Mac .pkg; docs quick-start: "must have a fast internet connection to install, activate, and update Gigapixel". Checked 2026-12-24; nothing downloaded.',
  hqCountry: 'US',
  hqCountrySource: 'https://www.topazlabs.com/privacy', // privacy page address: 5100 Belt Line Rd Ste 930, Dallas, TX 75254; JSON-LD addressCountry "US" (read 2026-12-24); the Terms and Conditions name Topaz Labs Inc., Dallas, Texas
  tagline: {
    en: 'Paid desktop AI image upscaler for Mac and Windows with local rendering and optional cloud rendering, as a standalone app or Photoshop and Lightroom Classic plugin; Personal from $19 a month, per the maker',
    de: 'Kostenpflichtiger KI-Bild-Upscaler für Mac und Windows mit Rendering auf dem eigenen Rechner und optionalem Cloud-Rendering, als eigenständige App oder Plugin für Photoshop und Lightroom Classic; Personal ab 19 $ im Monat laut Hersteller',
    fr: 'Upscaler d\'images IA payant pour Mac et Windows avec rendu sur votre ordinateur et rendu cloud en option, en application autonome ou en plugin Photoshop et Lightroom Classic ; Personal dès 19 $ par mois selon l\'éditeur',
    ja: 'MacとWindows向けの有料AI画像アップスケーラー。自分のコンピューターでのレンダリングとオプションのクラウドレンダリングに対応し、単体アプリまたはPhotoshop・Lightroom Classicのプラグインとして使えます。Personalは開発元によると月19ドルから',
    zh: '适用于 Mac 和 Windows 的付费桌面 AI 图像放大工具，支持在自己电脑上渲染和可选的云端渲染，可作为独立应用或 Photoshop、Lightroom Classic 插件使用；据开发者称 Personal 每月 $19 起',
    es: 'Escalador de imágenes con IA de escritorio de pago para Mac y Windows, con renderizado en tu propio equipo y renderizado en la nube opcional, como app independiente o plugin de Photoshop y Lightroom Classic; Personal desde 19 $ al mes, según el desarrollador',
    pt: 'Upscaler de imagens com IA para desktop, pago, para Mac e Windows, com renderização no seu próprio computador e renderização na nuvem opcional, como app independente ou plugin do Photoshop e do Lightroom Classic; Personal a partir de US$ 19 por mês, segundo o desenvolvedor',
    ar: 'أداة مدفوعة لتكبير الصور بالذكاء الاصطناعي على سطح المكتب لأنظمة Mac وWindows، مع معالجة على جهازك ومعالجة سحابية اختيارية، كتطبيق مستقل أو إضافة لـ Photoshop وLightroom Classic؛ خطة Personal بدءًا من 19 دولارًا شهريًا بحسب المطوّر',
    ko: 'Mac과 Windows용 유료 데스크톱 AI 이미지 업스케일러. 내 컴퓨터에서의 렌더링과 선택형 클라우드 렌더링을 지원하며 단독 앱 또는 Photoshop·Lightroom Classic 플러그인으로 사용합니다. 개발사에 따르면 Personal은 월 19달러부터',
  },
  reviewSlug: 'topaz-gigapixel-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.5.2',
    versionSourceUrl: 'https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218',
  },
  verdict: 'Best for photographers and designers on Mac or Windows with a recent GPU who want a paid, subscription-based upscaler that, according to the maker, renders on their own computer and can optionally use cloud rendering; limited by the subscription price, cloud rendering sending images to the maker\'s servers, generative models needing more video memory, and quality, speed and privacy claims that PromptQuorum could not verify.',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, faceTools: true, hostPlugin: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-17', // release post "Topaz Gigapixel v1.5.2", Released December 17, 2026 (read 2026-12-24)
  lastUpstreamUpdateSource: 'https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218',
}
