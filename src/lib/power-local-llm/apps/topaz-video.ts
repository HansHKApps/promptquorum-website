// Local AI App Directory — Topaz Video (layer: video enhancement desktop app for Windows and Mac; local GPU rendering plus optional cloud rendering, so hybrid).
// Added 2026-12-24 from the owner's Group A list (the list is a pointer only). NOT hands-on tested. No maker outreach, no founder-review badge.
// Formerly Topaz Video AI: the maker's docs keep a "Video AI" legacy tree and the release forum carries Topaz Video AI 7.x and then Topaz Video 1.x posts.
// Sources read 2026-12-24: topazlabs.com/topaz-video (product page and FAQ), topazlabs.com/pricing, docs.topazlabs.com/topaz-video/system-requirements and /cloud-rendering,
// community.topazlabs.com release post "Topaz Video 1.8.0" (2026-12-11), EULA (topazlabs.com/eula, February 2026 PDF), privacy policy PDF (last updated Sept 15, 2025).
// Local vs cloud (maker statements, attributed in the review): FAQ "It runs locally on your GPU"; desktop plans include "Unlimited local rendering"; "Your files never leave your computer" for local rendering.
// Cloud rendering uses Cloud Credits and uploads the video to the maker's rendering servers (finished renders stay up to 7 days); some models are cloud-only (Starlight Precise 2.7, Astra 2 per the product page),
// Starlight Sharp and HQ are not supported locally on Mac per the system requirements. The system requirements page says the app needs the internet after installation for "activation, model downloads, updates, and cloud rendering".
// Prices (pricing page, USD, read 2026-12-24): Topaz Video Personal $299/yr, $39/mo with annual commitment, $59/mo monthly; Pro $699/yr, $74/mo with annual commitment. Subscriptions only; Topaz Studio bundle sold separately.
// Licence: proprietary closed source (EULA, licensed not sold). Personal licence not for Commercial Use by employees of organisations above USD 1 million annual revenue (EULA 3.1.2); Pro for full commercial use.
// HQ: Topaz Labs LLC, 14555 Dallas Parkway, Dallas, Texas (EULA and privacy policy); EULA governed by the laws of the State of Texas -> US.
// Last upstream update: Topaz Video 1.8.0 on 2026-12-11 (maker's community release post) -> 13 days, NOT stale (3-month rule).
// No compare block: editing-upscaling / video-editing have no comparison segment in compare-schema.ts.
// Sibling products Topaz Photo and Topaz Gigapixel are added as separate tiles by other sessions; this tile covers the Topaz Video desktop app only (not Topaz for Web, Topaz for Mobile or Astra).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'topaz-video',
  name: 'Topaz Video',
  categories: ['editing-upscaling', 'video-editing'],
  interfaces: ['desktop'],
  locality: 'hybrid', // per the maker: local rendering on the user's GPU (unlimited in desktop plans) plus credit-based cloud rendering and some cloud-only models
  platforms: ['mac', 'win'], // Windows 10/11, macOS 13+ on M-series chips (docs system requirements); no Linux, Intel Mac or Snapdragon support stated
  worksWith: ['After Effects', 'DaVinci Resolve', 'Premiere Pro'], // plugin or standalone per the product page; Premiere panel listed
  engine: 'builtin', // ships its own enhancement models (Starlight, Proteus, Hyperion and others named by the maker)
  license: 'Proprietary (closed source)', // EULA: software is licensed, not sold; no public source repository
  price: 'paid', // subscriptions only: Personal $299/yr, Pro $699/yr (topazlabs.com/pricing, USD, read 2026-12-24)
  hardware: { ramGb: 16, vramGb: 6, cpuOnly: false, variesByModel: true }, // docs minimum: 16 GB RAM; Windows dedicated GPU 6 GB VRAM (8 GB for some models); Starlight models need more
  stars: null, // closed source, no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'topazlabs.com/topaz-video',
  storeLinks: {
    web: 'https://www.topazlabs.com/topaz-video',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Release post "Topaz Video 1.8.0" (community.topazlabs.com, 2026-12-11) lists a Windows MSI installer and a Mac PKG installer; docs.topazlabs.com/topaz-video/system-requirements lists the OS and hardware floor. Checked 2026-12-24.',
  hqCountry: 'US',
  hqCountrySource: 'https://topazlabs.com/eula', // EULA: Topaz Labs LLC, 14555 Dallas Parkway, Dallas, Texas; governed by Texas law
  tagline: {
    en: 'Desktop video enhancement app for Windows and Mac that, according to the maker, upscales, denoises and adds frames on your own GPU, with optional credit-based cloud rendering; subscriptions from $299 a year',
    de: 'Desktop-App zur Videoverbesserung für Windows und Mac, die laut Hersteller auf Ihrer eigenen GPU hochskaliert, entrauscht und Zwischenbilder ergänzt, mit optionalem Cloud-Rendering gegen Credits; Abos ab 299 $ im Jahr',
    fr: 'Application de bureau d’amélioration vidéo pour Windows et Mac qui, selon l’éditeur, upscale, réduit le bruit et ajoute des images sur votre propre GPU, avec un rendu cloud en option payé en crédits ; abonnements dès 299 $ par an',
    ja: 'WindowsとMac向けの動画画質向上デスクトップアプリです。メーカーによると、アップスケール、ノイズ除去、フレーム補間を自分のGPUで実行でき、クレジット制のクラウドレンダリングも選べます。サブスクリプションは年299ドルから',
    zh: '适用于 Windows 和 Mac 的桌面视频增强应用；据厂商介绍，可在你自己的 GPU 上完成放大、降噪和补帧，并可选用按积分计费的云端渲染；订阅每年 $299 起',
    es: 'App de escritorio para mejorar vídeo en Windows y Mac que, según el fabricante, escala, reduce el ruido y añade fotogramas en tu propia GPU, con renderizado en la nube opcional por créditos; suscripciones desde 299 $ al año',
    pt: 'App de desktop para melhorar vídeo no Windows e no Mac que, segundo o fabricante, amplia, reduz ruído e adiciona quadros na sua própria GPU, com renderização na nuvem opcional por créditos; assinaturas a partir de US$ 299 por ano',
    ar: 'تطبيق مكتبي لتحسين الفيديو على Windows وMac؛ بحسب الشركة المصنّعة يرفع الدقة ويزيل الضجيج ويضيف إطارات على وحدة GPU الخاصة بك، مع عرض سحابي اختياري بنظام الأرصدة؛ اشتراكات تبدأ من 299 دولارًا سنويًا',
    ko: 'Windows와 Mac용 영상 화질 개선 데스크톱 앱입니다. 제조사에 따르면 업스케일, 노이즈 제거, 프레임 추가를 사용자의 GPU에서 처리하며, 크레딧 방식의 클라우드 렌더링도 선택할 수 있습니다. 구독은 연 $299부터',
  },
  reviewSlug: 'topaz-video-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.8.0',
    versionSourceUrl: 'https://community.topazlabs.com/t/topaz-video-1-8-0/106153',
  },
  verdict: 'Best for people who enhance or upscale video on a Windows or Mac desktop and want rendering on their own GPU with optional cloud rendering for some models; limited by subscription-only pricing, cloud-only models and credits, a hardware floor that rises for the Starlight models, and quality and speed that PromptQuorum could not check.',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-11', // Topaz Video 1.8.0 release post, read 2026-12-24
  lastUpstreamUpdateSource: 'https://community.topazlabs.com/t/topaz-video-1-8-0/106153',
}
