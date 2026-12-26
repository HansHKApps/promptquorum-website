// LocalPix — offline-capable AI image generator and photo editor for iPhone and iPad (Stable Diffusion models on the Neural Engine per the maker; free with rewarded ads, Pro paid; closed source).
// Added 2026-12-26 (round 25, App Store group). Review: localpix-review. No maker outreach; no founder-review badge. Not hands-on tested.
// Sources read 2026-12-26: localpix.art (home, /privacy updated 2026-10-29, /terms; robots.txt allows all agents), App Store listing id6805993769 and iTunes lookup.
// Notes:
// - Official website = https://localpix.art (App Store seller URL points to it).
// - Local (maker statements, attributed in the review): privacy policy "All image generation and AI photo editing runs locally"; models downloaded from Hugging Face on first use; Firebase analytics, AdMob rewarded ads and RevenueCat purchases are separate services.
// - Prices (App Store in-app purchases, US): Lifetime $29.99, Family $44.99, weekly $4.99; local storefront prices are in the review.
// - HQ: privacy policy and terms name no company, address or country (personal contact email) -> no flag.
// - Last upstream update: 2026-10-31 (iTunes lookup currentVersionReleaseDate of 1.0.2) -> NOT stale (56 days on 2026-12-26).
// - No compare block: the app is not named in the image-video-generation segment of compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'localpix',
  name: 'LocalPix',
  categories: ['image-generation', 'editing-upscaling'],
  interfaces: ['mobile'],
  locality: 'local', // maker: image generation and photo editing run on the device after a model download; analytics, ads and purchases use outside services
  platforms: ['ios', 'ipados'], // App Store: iPhone and iPad, iOS/iPadOS 18 or later
  worksWith: ['Stable Diffusion', 'Core ML'],
  engine: 'builtin', // seven Stable Diffusion-based models converted with Core ML run inside the app (website FAQ)
  license: 'Proprietary (closed source)', // Apple standard EULA per the terms; model licences are CreativeML Open RAIL
  price: 'freemium', // free download with rewarded ads; Pro Lifetime or weekly plan
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // website: iPhone 12 (A14) or newer recommended, M-series iPad; no RAM figure
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['image'],
  url: 'localpix.art',
  storeLinks: {
    web: 'https://localpix.art',
    appStore: 'https://apps.apple.com/us/app/localpix-ai-photo-generator/id6805993769',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: App Store listing id6805993769 (free, about 19 MB, iOS 18 or later); style models of about 1 GB each download inside the app.',
  tagline: {
    en: 'iPhone and iPad image generator that, per the maker, runs seven Stable Diffusion models on the device after a download; free version shows rewarded ads, Pro is paid',
    de: 'Bildgenerator für iPhone und iPad, der laut Hersteller nach einem Download sieben Stable-Diffusion-Modelle auf dem Gerät ausführt; Gratis-Version mit Belohnungswerbung, Pro kostenpflichtig',
    fr: 'Générateur d’images pour iPhone et iPad qui, selon l’éditeur, exécute sept modèles Stable Diffusion sur l’appareil après un téléchargement ; version gratuite avec pubs avec récompense, Pro payant',
    ja: '開発元によると、ダウンロード後に7つのStable Diffusionモデルを端末上で実行するiPhone・iPad向け画像生成アプリ。無料版はリワード広告付き、Proは有料',
    zh: '面向 iPhone 和 iPad 的图像生成应用，据开发者称下载后在设备上运行七个 Stable Diffusion 模型；免费版含激励广告，Pro 需付费',
    es: 'Generador de imágenes para iPhone y iPad que, según su creador, ejecuta siete modelos de Stable Diffusion en el dispositivo tras una descarga; versión gratuita con anuncios con recompensa, Pro de pago',
    pt: 'Gerador de imagens para iPhone e iPad que, segundo o criador, executa sete modelos Stable Diffusion no dispositivo após um download; versão grátis com anúncios com recompensa, Pro pago',
    ar: 'مولّد صور لأجهزة iPhone وiPad ينفّذ بحسب المطوّر سبعة نماذج Stable Diffusion على الجهاز بعد التنزيل؛ النسخة المجانية بإعلانات مكافِئة ونسخة Pro مدفوعة',
    ko: '개발자에 따르면 다운로드 후 Stable Diffusion 모델 7개를 기기에서 실행하는 iPhone·iPad용 이미지 생성 앱. 무료 버전은 보상형 광고 포함, Pro는 유료',
  },
  reviewSlug: 'localpix-review',
  pqReview: { date: '2026-12-26', version: '1.0.2', versionSourceUrl: 'https://itunes.apple.com/lookup?id=6805993769' },
  mcpSupport: false,
  verdict: 'Best for iPhone and iPad owners on iOS 18 or later who want an image generator that, per its maker, works offline after a model download and needs no account; limited by rewarded ads in the free version, a paid Pro for unlimited use, 512 x 512 images, several outside analytics, ad and purchase services listed in its privacy policy, closed source, and speed and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-10-31',
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6805993769',
}
