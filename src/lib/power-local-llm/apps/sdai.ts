// Local AI App Directory — SDAI by ShiftHackZ / Dmitriy Moroz (layer: mobile image generation client with on-device engines)
// Added 2026-12-25. Not hands-on tested; no maker outreach; no founder badge. Review: sdai-review.
// Sources read 2026-12-25: github.com/ShiftHackZ/SDAI-KMP (README, releases, commits), sdai.moroz.cc (/privacy.html, /providers/*),
// Apple iTunes lookup id6778314183 (1.4.0, free, iOS 17.0+, 17+).
// HQ: unset (privacy policy names a developer, no country). GitHub release 1.4.1 2026-12-31 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sdai',
  name: 'SDAI',
  categories: ['image-generation'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['android', 'ios'],
  worksWith: ['AUTOMATIC1111', 'SwarmUI', 'Easy Diffusion'],
  engine: 'both',
  license: 'AGPL-3.0',
  price: 'free', // no ads; optional donations/tips; hosted providers bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 1319,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'sdai.moroz.cc',
  storeLinks: {
    web: 'https://sdai.moroz.cc',
    github: 'https://github.com/ShiftHackZ/SDAI-KMP',
    appStore: 'https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app',
  },
  installEffort: 'installer',
  installEvidence: 'App Store id6778314183 (1.4.0, free, iOS 17.0+); Google Play, F-Droid and GitHub Releases 1.4.1 APKs (2026-12-31); read 2027-01-01',
  tagline: {
    en: 'Open-source Android and iOS app that generates images with on-device models, your own image server or hosted APIs',
    de: 'Open-Source-App für Android und iOS, die Bilder mit Modellen auf dem Gerät, dem eigenen Server oder Cloud-APIs erzeugt',
    fr: 'Application open source Android et iOS qui génère des images avec des modèles embarqués, votre serveur ou des API cloud',
    ja: '端末内モデル、自分の画像サーバー、クラウドAPIで画像を生成するオープンソースのAndroid・iOSアプリ',
    zh: '可用手机本地模型、自建图像服务器或云端 API 生成图像的开源 Android 和 iOS 应用',
    es: 'Aplicación de código abierto para Android e iOS que genera imágenes con modelos en el dispositivo, tu servidor o API en la nube',
    pt: 'App de código aberto para Android e iOS que gera imagens com modelos no aparelho, no seu servidor ou por APIs na nuvem',
    ar: 'تطبيق مفتوح المصدر لنظامي Android وiOS يولّد الصور بنماذج على الجهاز أو بخادمك أو بواجهات سحابية',
    ko: '기기 내 모델, 내 이미지 서버, 클라우드 API로 이미지를 만드는 오픈 소스 Android·iOS 앱',
  },
  reviewSlug: 'sdai-review',
  pqReview: { date: '2027-01-01', version: '1.4.1', versionSourceUrl: 'https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1' },
  compare: { inpainting: true, videoGeneration: false, nodeWorkflow: false },
  verdict: 'Best for people who want one phone app for their own image server plus on-device experiments; limited by early-stage local engines, different features per platform and an unofficial ChatGPT sign-in option.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1',
}
