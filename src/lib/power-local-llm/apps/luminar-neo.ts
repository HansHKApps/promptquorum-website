// Local AI App Directory — Luminar Neo (Skylum): Mac and Windows photo editor with AI tools; per Skylum most editing runs on the computer, three generative AI features need an internet connection (hybrid)
// (layer: desktop app, Images & Video / Photo editing & upscaling)
// Added 2026-12-24 from the owner's Group A list (link skylum.com/luminar). No maker outreach; no founder-review badge; not hands-on tested. Review: luminar-neo-review.
// Product line: Luminar Neo (maker pages also say "Luminar", "Luminar for Desktop" and "Luminar on desktop"). Luminar Mobile (iPhone/iPad/Android) and Luminar on Web are separate Skylum products and are NOT covered.
// Sources read 2026-12-24: skylum.com/luminar (features, "One-time purchase", macOS 13+/Windows 10 1909+), skylum.com/luminar/pricing (EUR, Holiday Sale labels, one-time plans, one year of AI tools, renewals),
// skylum.com/luminar-vs-lightroom ("Works fully offline—no internet or cloud connection required, except for 3 generative AI features"; FAQ "Luminar runs entirely on your computer and doesn't rely on cloud services or an internet connection for editing"),
// skylum.com/quick-photo-editor (FAQ "Luminar works offline"), skylum.com/whats-new/luminar-neo (Luminar 1.29.3, 22 Dec 2026), support.skylum.com (system requirements, getting-started overview: internet to activate,
// difference between subscription/Prime/X Membership), skylum.com/legal (privacy policy effective 6 May 2026: Shinyfields Limited, Limassol, Cyprus; AI Assistant "No data is transmitted to external services or third-party platforms";
// external AI photo editing features are powered by third-party generative AI providers), skylum.com/legal-eula (governed by the laws of New York; generative AI features may run on "Skylum's or third-party cloud servers"),
// iTunes lookup id1584373150 (Mac App Store "Luminar: Photo Editor", seller Skylum Software USA, Inc., version 1.29.10, 2026-12-23, macOS 13.0+, free to download with in-app purchases).
// The maker does not say which three generative features need the internet, and does not name the AI models. Not claimed: speed, quality, network behaviour.
// Prices: EUR as shown on the pricing page on 2026-12-24 (labelled as a sale by the maker); no USD/JPY/BRL/KRW local prices were found (the Japanese and Portuguese pricing pages returned 404; the Korean page shows EUR).
// HQ: Shinyfields Limited, 4 Spyrou Kyprianou, Limassol, Cyprus (privacy policy, data controller) -> CY. The EULA names New York as governing law and the policy lists a US contact address; the registered office is Cyprus.
// Last upstream update: 2026-12-23 (Mac App Store build 1.29.10); maker release notes page: Luminar 1.29.3, 2026-12-22 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'luminar-neo',
  name: 'Luminar Neo',
  categories: ['editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'hybrid', // Skylum: works fully offline except for 3 generative AI features; the EULA says generative features may run on Skylum's or third-party cloud servers
  platforms: ['mac', 'win'], // macOS 13.0+ (Intel i5 8th gen or Apple M1-M4) and Windows 10 1909+ 64-bit (support: system requirements); Luminar Mobile and Luminar on Web are separate products
  worksWith: ['Adobe Photoshop', 'Adobe Lightroom Classic', 'Apple Photos'], // support.skylum.com: "Luminar for Desktop with other software" (plug-in and extension modes)
  engine: 'builtin', // the AI ships inside the program; Skylum does not name the models
  license: 'Closed source', // proprietary commercial software
  price: 'paid', // one-time purchase plans (EUR 114.99 / 154.99 / 174.99 on the maker's pricing page, 2026-12-24, sale labels) with one year of AI tools included; renewal EUR 39 / 49 / 69 a year
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // support: 8 GB RAM minimum (16+ GB recommended); OpenGL 3.3 or later graphics on Windows; no VRAM figure
  stars: null, // no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'skylum.com',
  storeLinks: {
    web: 'https://skylum.com/luminar',
    appStore: 'https://apps.apple.com/us/app/luminar-photo-editor/id1584373150',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'skylum.com/luminar, support.skylum.com system requirements and the Mac App Store listing id1584373150 (3.3 GB, free to download, in-app purchases) checked 2026-12-24: a desktop installer or store build for macOS 13+ and Windows 10 1909+ (64-bit; the ARM Windows installer comes from the Microsoft Store); activation needs a Skylum account and an internet connection; no terminal step',
  hqCountry: 'CY',
  hqCountrySource: 'https://skylum.com/legal', // privacy policy: Shinyfields Limited (trading as Skylum), registered address in Limassol, Cyprus, named as data controller
  tagline: {
    en: 'Mac and Windows photo editor with AI tools; per Skylum it works offline except for 3 generative AI features; one-time purchase plans',
    de: 'Foto-Editor für Mac und Windows mit KI-Werkzeugen; laut Skylum offline nutzbar, außer 3 generativen KI-Funktionen; Einmalkauf-Tarife',
    fr: 'Éditeur photo pour Mac et Windows avec outils d’IA ; selon Skylum, utilisable hors ligne sauf 3 fonctions d’IA générative ; formules en achat unique',
    ja: 'AIツールを備えたMac・Windows向けの写真編集ソフト。Skylumによると、生成AIの3機能を除きオフラインで利用可能。買い切りプラン',
    zh: '适用于 Mac 和 Windows 的 AI 照片编辑软件；据 Skylum 称，除 3 项生成式 AI 功能外可离线使用；买断制方案',
    es: 'Editor de fotos para Mac y Windows con herramientas de IA; según Skylum funciona sin conexión salvo 3 funciones de IA generativa; planes de pago único',
    pt: 'Editor de fotos para Mac e Windows com ferramentas de IA; segundo a Skylum, funciona offline, exceto 3 recursos de IA generativa; planos de pagamento único',
    ar: 'محرر صور لأجهزة Mac وWindows بأدوات ذكاء اصطناعي؛ بحسب Skylum يعمل دون اتصال عدا 3 ميزات للذكاء الاصطناعي التوليدي؛ خطط دفع لمرة واحدة',
    ko: 'AI 도구를 갖춘 Mac·Windows용 사진 편집기. Skylum에 따르면 생성형 AI 3가지 기능을 제외하고 오프라인으로 사용할 수 있으며 일회성 구매 요금제를 제공합니다',
  },
  reviewSlug: 'luminar-neo-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.29.3', // Skylum release notes page entry "Luminar 1.29.3", 22 December 2026
    versionSourceUrl: 'https://skylum.com/whats-new/luminar-neo',
  },
  verdict:
    'Best for Mac and Windows photographers who want one RAW editor with AI tools that Skylum says work offline, bought as a one-time plan; limits: closed source, activation needs an internet connection, three generative AI features need a connection and, per the privacy policy, send the photo to third-party AI providers, AI tools and generative features are included for one year and then need Luminar Prime, and PromptQuorum did not test anything hands-on.',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, backgroundRemoval: true, faceTools: true, objectRemoval: true, batch: true, hostPlugin: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-23', // Mac App Store build 1.29.10 (iTunes lookup currentVersionReleaseDate); maker release notes page lists Luminar 1.29.3 on 2026-12-22
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/luminar-photo-editor/id1584373150',
}
