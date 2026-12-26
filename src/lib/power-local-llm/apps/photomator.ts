// Local AI App Directory — Photomator: photo editor for Mac, iPhone, iPad and Apple Vision Pro with machine-learning tools (Auto Enhance, Super Resolution, Denoise, Smart Deband, Repair, selections, ML Crop, Match Colors)
// (layer: native Apple app, Images & Video / Editing & upscaling + photo library)
// Added 2026-12-24 from the owner's list (Group A, established commercial apps). No maker outreach; no founder-review badge; not hands-on tested.
// Sources read 2026-12-24: pixelmator.com/photomator (feature list, "Photomator uses machine learning ...", "takes full advantage of ... SwiftUI, Apple silicon, Core ML, Core Image, and Metal",
// "One license for Mac, iPad, iPhone, and Apple Vision Pro", footer "Corporate Address: Apple Inc., One Apple Park Way, Cupertino, CA 95014", "Copyright © 2025 Apple Inc."; the /buy/ link 301-redirects to the App Store),
// support.pixelmator.com (user guide "AI editing tools", FAQ general questions: "Photomator requires macOS Ventura or later on Mac, and iOS and iPadOS 17 or later"; "App Store and purchases":
// "The subscription and lifetime license offer identical features and tools"; "Manage your Photomator subscription": monthly, yearly and one-time options, 7-day free trial mentioned), and the App Store listings
// apps.apple.com/{us,de,fr,es,jp,br,kr}/app/photomator-photo-editor/id1444636541 (version 3.4.15, dated 2026-08-27; compatibility iOS/iPadOS 17.0+, macOS 13.0+, visionOS 1.0+; US listing seller "Apple";
// privacy label "Data Not Linked to You": Purchases, Diagnostics; listing text "Photomator uses powerful Apple technologies like Metal, Core ML, and Core Image").
// Local/cloud: the maker's pages name Core ML and Apple silicon but do NOT say in so many words where each ML feature is processed, and they name no cloud-based AI feature; the tile therefore says
// 'local' as the maker's Core ML wording implies, and the review states exactly that and lists "where each ML tool is processed" and "offline use" as not verified.
// Prices (App Store in-app purchases, read 2026-12-24, per storefront, standard tier): US $7.99/month, $29.99/year, $119.99 lifetime; DE/FR/ES EUR 8.99, 34.99, 119.99; JP JPY 1,200, 4,500, 20,000;
// BR BRL 39.90, 149.90, 799.90; KR KRW 11,000, 44,000, 199,000. The listings also show further price points (a lifetime offer and other yearly tiers); the review quotes only the standard tier and says so.
// Last upstream update: 2026-08-27 (version 3.4.15, App Store version history) -> 119 days before 2026-12-24 -> QUIET (more than 90 days): stale warning ON (tile, drawer and review).
// HQ: US. The Photomator page itself states "Corporate Address: Apple Inc., One Apple Park Way, Cupertino, CA 95014"; Apple's site terms (apple.com/legal/internet-services/terms/site.html) name California law.
// Sibling product Pixelmator Pro is added by a separate run; no shared page.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'photomator',
  name: 'Photomator',
  categories: ['editing-upscaling', 'photo-libraries'],
  interfaces: ['desktop', 'mobile'], // native app for Mac, iPhone, iPad and Apple Vision Pro
  locality: 'local', // maker: built on Core ML and Apple silicon; ML tools listed (Auto Enhance, Super Resolution, Denoise, Smart Deband, Repair, selections, ML Crop, Match Colors); the maker names no cloud AI feature, but does not state per feature where it runs
  platforms: ['mac', 'ios', 'ipados'], // plus Apple Vision Pro (visionOS 1.0+); the tile OS list has no visionOS key
  worksWith: ['Apple Photos', 'iCloud Drive', 'Apple silicon', 'Core ML', 'Metal'], // pixelmator.com/photomator, App Store listing
  engine: 'builtin', // the ML tools ship inside the app; the maker does not name the models
  license: 'Closed source', // proprietary commercial software, no public repository
  price: 'paid', // free App Store download with in-app purchases: monthly, yearly or one-time lifetime licence (US $7.99 / $29.99 / $119.99 on 2026-12-24); a 7-day trial is mentioned on the maker's support page
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // the maker states OS minimums only (macOS 13, iOS/iPadOS 17, visionOS 1), no RAM figure
  stars: null, // no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image'],
  url: 'pixelmator.com/photomator',
  storeLinks: {
    web: 'https://www.pixelmator.com/photomator/',
    appStore: 'https://apps.apple.com/us/app/photomator-photo-editor/id1444636541',
  },
  installEffort: 'installer',
  installOn: ['mac', 'ios'], // the validator OS list has no ipados key
  installEvidence: 'App Store listing checked 2026-12-24: free download, version 3.4.15 (825.2 MB), compatibility iPhone iOS 17.0+, iPad iPadOS 17.0+, Mac macOS 13.0+, Apple Vision visionOS 1.0+; pixelmator.com/photomator/buy/ redirects to the App Store listing; no direct download from the maker site; purchases are in-app',
  hqCountry: 'US',
  hqCountrySource: 'https://www.pixelmator.com/photomator/', // page footer: "Corporate Address: Apple Inc., One Apple Park Way, Cupertino, CA 95014"
  tagline: {
    en: 'Photo editor for Mac, iPhone, iPad and Vision Pro whose machine-learning tools (Auto Enhance, Super Resolution, Denoise, selections) are built on Core ML and Apple silicon, per the maker; one licence for all devices',
    de: 'Foto-Editor für Mac, iPhone, iPad und Vision Pro, dessen ML-Werkzeuge (Auto-Optimierung, Super Resolution, Denoise, Auswahlen) laut Hersteller auf Core ML und Apple Silicon aufbauen; eine Lizenz für alle Geräte',
    fr: 'Éditeur photo pour Mac, iPhone, iPad et Vision Pro dont les outils de machine learning (Auto Enhance, Super Resolution, Denoise, sélections) reposent sur Core ML et Apple silicon, selon l’éditeur ; une licence pour tous les appareils',
    ja: 'Mac、iPhone、iPad、Vision Pro向けの写真編集アプリ。機械学習ツール（Auto Enhance、Super Resolution、Denoise、被写体選択など）はメーカーによるとCore MLとApple siliconを基盤とし、1つのライセンスで全デバイスに対応します',
    zh: '适用于 Mac、iPhone、iPad 和 Vision Pro 的照片编辑应用；据开发者介绍，其机器学习工具（Auto Enhance、Super Resolution、Denoise、选区等）基于 Core ML 和 Apple 芯片；一个许可证可用于所有设备',
    es: 'Editor de fotos para Mac, iPhone, iPad y Vision Pro cuyas herramientas de aprendizaje automático (Auto Enhance, Super Resolution, Denoise, selecciones) se basan, según el fabricante, en Core ML y Apple silicon; una licencia para todos los dispositivos',
    pt: 'Editor de fotos para Mac, iPhone, iPad e Vision Pro cujas ferramentas de aprendizado de máquina (Auto Enhance, Super Resolution, Denoise, seleções) usam, segundo o fabricante, Core ML e Apple silicon; uma licença para todos os dispositivos',
    ar: 'محرر صور لأجهزة Mac وiPhone وiPad وVision Pro تعتمد أدوات التعلم الآلي فيه (Auto Enhance وSuper Resolution وDenoise والتحديدات) وفق الجهة المطوّرة على Core ML وشرائح Apple؛ ترخيص واحد لكل الأجهزة',
    ko: 'Mac, iPhone, iPad, Vision Pro용 사진 편집 앱. 제작사에 따르면 머신러닝 도구(Auto Enhance, Super Resolution, Denoise, 선택 도구)는 Core ML과 Apple 실리콘을 기반으로 하며, 라이선스 하나로 모든 기기에서 사용할 수 있습니다',
  },
  reviewSlug: 'photomator-review',
  pqReview: {
    date: '2026-12-24',
    version: '3.4.15',
    versionSourceUrl: 'https://apps.apple.com/us/app/photomator-photo-editor/id1444636541',
  },
  verdict:
    'Best for Mac, iPhone and iPad photographers who want one RAW-capable editor with ML-assisted selections, denoising, upscaling and cropping that the maker says are built on Core ML and Apple silicon, under one licence for all devices. Limits: closed source and Apple platforms only, the maker does not state per feature where ML runs or whether the app works offline, the newest App Store version is dated 27 August 2026 (more than 90 days old), and PromptQuorum did not test anything hands-on.',
  compare: { upscaling: true, denoise: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-08-27', // App Store version history: 3.4.15, "Aug 27" (datetime 2026-08-27), read 2026-12-24
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/photomator-photo-editor/id1444636541',
}
