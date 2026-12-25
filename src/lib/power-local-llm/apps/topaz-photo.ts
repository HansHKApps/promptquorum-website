// Local AI App Directory — Topaz Photo (Topaz Labs): Mac and Windows AI photo enhancer, standalone app or plugin; models render on your own computer or optionally in Topaz's cloud
// (layer: desktop app, Images & Video / Editing & upscaling)
// Added 2026-12-24 from the operator's "Group A" list (established commercial apps, no star rule). No maker outreach; no founder-review badge; not hands-on tested; no installer downloaded or run, no account or trial opened.
// Facts read 2026-12-24 from the maker's own pages: topazlabs.com/topaz-photo (what it is, Mac/Windows, standalone or plugin for Photoshop, Lightroom Classic, Capture One, Apple Photos, Affinity Photos,
// "Private local rendering. Your files never leave your computer." and "Unlimited cloud rendering", plans and prices, FAQ: one computer at a time, 2-day refund window), docs.topazlabs.com/topaz-photo/tpai-vs-tp
// (Photo AI discontinued at v4.0.4; Topaz Photo needs an active subscription, authenticates monthly, up to 1 month offline; "Most models render locally"; cloud models; free unlimited cloud rendering, no credits),
// docs.topazlabs.com/topaz-photo/cloud-rendering (optional feature; Dust & Scratch, Super Focus, Standard Max, Wonder can use the cloud; batch not possible for Generative enhancements),
// docs.topazlabs.com/topaz-photo/system-requirements (Windows 10/11, 16 GB RAM, 6 GB VRAM; macOS 13+, generative models macOS 14+, 16 GB RAM), docs.topazlabs.com/sales-account-licensing/before-you-buy/currency
// ("Our prices are in USD, and all purchases are processed in USD"), the Topaz Photo release forum (community.topazlabs.com category 117: v1.8.3 released 2026-12-17; v1.8.2 of 2026-11-19 added a local Wonder 4),
// topazlabs.com/privacy (short summary: account, device and usage data; not sold or shared for targeted advertising; full text not available as readable text) and the terms page (Topaz Labs Inc., Dallas, Texas).
// Last upstream update: 2026-12-17 (v1.8.3 release post) -> 7 days before 2026-12-24 -> NOT stale (3-month rule); crosses 90 days on 2027-03-17.
// Not verified and NOT claimed: AI quality or speed, whether any free trial exists (the pages read mention none), what happens to images rendered in the cloud (retention, training), whether Wonder 4 is cloud-only
// (the pricing page lists it as "cloud access" on Personal; the 2026-11-19 release post says a local version is available), the macOS floor (docs say macOS 13, the product-page FAQ says macOS 12 to 15).
// Prices: USD only, billed in USD by the maker (currency page). Sibling products Topaz Video and Topaz Gigapixel are separate tiles; Topaz Studio is a bundle, not a tile. No affiliate links.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'topaz-photo',
  name: 'Topaz Photo',
  categories: ['editing-upscaling'],
  interfaces: ['desktop'], // standalone desktop app, also a plugin for other editors
  locality: 'hybrid', // Topaz Labs: "Private local rendering. Your files never leave your computer." plus optional cloud rendering for some models (Wonder, Standard Max, Super Focus, Dust & Scratch)
  platforms: ['mac', 'win'], // Mac (Apple Silicon and Intel) and Windows incl. Snapdragon builds, per the downloads page and docs
  worksWith: ['Adobe Photoshop', 'Adobe Lightroom Classic', 'Capture One', 'Apple Photos', 'Affinity Photo'], // product page: plugin or standalone
  engine: 'builtin', // the models ship inside the app (Wonder, Standard Max, Super Focus, RAW Denoise, ...); weights are not published
  license: 'Proprietary (closed source)', // subscription software; no public source repository
  price: 'paid', // subscription only per the pricing page: Personal $25/mo (annual commitment), $199/yr or $39/mo; Pro $50/mo ($599/yr) or $63/mo; no free trial mentioned on the pages read
  hardware: { ramGb: 16, vramGb: 6, cpuOnly: false }, // docs system requirements: 16 GB RAM minimum; Windows 6 GB VRAM minimum; Apple Silicon unified memory
  stars: null, // no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'topazlabs.com',
  storeLinks: {
    web: 'https://www.topazlabs.com/topaz-photo',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence:
    'topazlabs.com/downloads checked 2026-12-24: Topaz Photo "Download now" buttons for Apple Silicon, Intel, Windows and Snapdragon (topazlabs.com/d/photostudio/latest/...); standard desktop installers, no terminal step; an active subscription is needed to use it',
  hqCountry: 'US',
  hqCountrySource: 'https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms', // terms page names Topaz Labs Inc., 5100 Belt Line Rd, Dallas, Texas 75254; the privacy page footer shows the same Dallas address
  tagline: {
    en: 'Subscription AI photo enhancer for Mac and Windows (denoise, sharpen, upscale, recover faces) that, according to Topaz Labs, renders on your own computer or optionally in its cloud; standalone or plugin',
    de: 'KI-Foto-Verbesserer im Abo für Mac und Windows (Entrauschen, Schärfen, Hochskalieren, Gesichter wiederherstellen), der laut Topaz Labs auf Ihrem eigenen Computer oder wahlweise in der Cloud rendert; eigenständig oder als Plug-in',
    fr: 'Amélioration photo par IA sur abonnement pour Mac et Windows (débruitage, netteté, agrandissement, restauration des visages) qui, selon Topaz Labs, s’exécute sur votre ordinateur ou, en option, dans son cloud ; autonome ou en plug-in',
    ja: 'Mac・Windows向けのサブスクリプション型AI写真補正ソフト（ノイズ除去、シャープ化、拡大、顔の復元）。Topaz Labsによれば、お使いのコンピューター上、またはオプションでクラウド上でレンダリングします。単体でもプラグインでも利用可能',
    zh: '适用于 Mac 和 Windows 的订阅制 AI 照片增强软件（降噪、锐化、放大、人脸恢复），据 Topaz Labs 称可在你自己的电脑上渲染，也可选择云端渲染；可独立使用或作为插件',
    es: 'Mejorador de fotos con IA por suscripción para Mac y Windows (reducción de ruido, nitidez, ampliación, recuperación de rostros) que, según Topaz Labs, renderiza en tu propio ordenador o, de forma opcional, en su nube; independiente o como plugin',
    pt: 'Aprimorador de fotos com IA por assinatura para Mac e Windows (redução de ruído, nitidez, ampliação, recuperação de rostos) que, segundo a Topaz Labs, renderiza no seu próprio computador ou, opcionalmente, na nuvem; independente ou como plugin',
    ar: 'برنامج بالاشتراك لتحسين الصور بالذكاء الاصطناعي على Mac وWindows (إزالة الضوضاء والحدّة والتكبير واستعادة الوجوه) يعرض الصور وفق Topaz Labs على حاسوبك أو اختياريًا في سحابتها؛ مستقل أو كإضافة',
    ko: 'Mac·Windows용 구독형 AI 사진 보정 소프트웨어(노이즈 제거, 선명화, 확대, 얼굴 복원)로, Topaz Labs에 따르면 내 컴퓨터에서 또는 선택적으로 클라우드에서 렌더링합니다. 독립 실행 또는 플러그인으로 사용',
  },
  reviewSlug: 'topaz-photo-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.8.3',
    versionSourceUrl: 'https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217',
  },
  verdict:
    'Best for photographers on Mac or Windows who want one subscription app for denoising, sharpening, face recovery and upscaling that Topaz Labs says can render on their own computer, with the option to use its cloud; limits: closed source, subscription only with monthly licence checks, a few generative models that are offered in the cloud, no published statement on what happens to cloud-rendered images, and PromptQuorum did not test anything hands-on.',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, faceTools: true, objectRemoval: true, hostPlugin: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-17', // Topaz Photo v1.8.3 release post, read 2026-12-24
  lastUpstreamUpdateSource: 'https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217',
}
