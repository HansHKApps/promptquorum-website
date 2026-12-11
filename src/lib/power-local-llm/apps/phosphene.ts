// Local AI App Directory — Phosphene (layers: video, image)
// Added 2026-12-11 at the owner's request. Maker: "Mr Bizarro", independent developer.
// Facts verified 2026-12-11 against phosphene.video (home, /benchmarks, /pricing, /privacy updated 2026-12-10, /terms, /contact),
// the GitHub README and the GitHub API for mrbizarro/Phosphene (MIT, 619 stars, created 2026-04-29, not archived, release v5.2.5 2026-12-11).
// Locality = local: rendering runs on the Mac via MLX; prompts and media are not uploaded (maker's claim; no network capture by PromptQuorum).
// Anonymous usage statistics are ON by default. iPhone Remote (Pro) goes through a relay when away from home.
// Model licences differ from the MIT app licence: the Hailuo H3 (MiniMax) licence does not cover the EU, UK, South Korea or the US.
// Not hands-on tested by PromptQuorum. Render times are the maker's.
// HQ: Israel (privacy policy and contact page: "operated by Mr Bizarro (independent developer, Israel)"; terms governed by the laws of Israel).
// Last upstream update: 2026-12-11. Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'phosphene',
  name: 'Phosphene',
  categories: ['video-generation', 'image-generation'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac'], // Apple Silicon M1 or newer; Linux on Apple Silicon is a community port
  worksWith: null,
  engine: 'builtin',
  license: 'MIT', // app code; model weights have their own licences
  price: 'freemium', // free; optional paid Pro
  hardware: { ramGb: 16, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 619, // GitHub API, read 2026-12-11
  addedDate: '2026-12-11',
  status: 'listed',
  uses: ['image'],
  url: 'phosphene.video',
  storeLinks: {
    github: 'https://github.com/mrbizarro/phosphene',
    web: 'https://phosphene.video',
  },
  installEffort: 'installer',
  installEvidence: 'phosphene.video/download offers a Mac app "Signed and notarized by Apple"; GitHub README: "Mac app (recommended)", Pinokio as second path (read 2026-12-11); models download after setup',
  hqCountry: 'IL',
  hqCountrySource: 'https://phosphene.video/privacy/',
  tagline: {
    en: 'Free, open-source (MIT) Mac app that makes AI video with sound, images, songs and speech locally on Apple Silicon, with an optional paid Pro plan',
    de: 'Kostenlose Open-Source-App (MIT) für den Mac, die KI-Videos mit Ton, Bilder, Songs und Sprache lokal auf Apple Silicon erzeugt, mit optionalem Pro-Abo',
    fr: 'Application Mac libre et gratuite (MIT) qui crée vidéos IA avec son, images, chansons et voix en local sur Apple Silicon, avec une offre Pro facultative',
    ja: 'Apple Silicon Mac上で音声付きAI動画・画像・楽曲・読み上げをローカル生成する無料のオープンソース（MIT）アプリ。有料のProプランは任意',
    zh: '免费开源（MIT）的 Mac 应用，在 Apple Silicon 上本地生成带声音的 AI 视频、图片、歌曲和语音，另有可选付费 Pro 套餐',
    es: 'App para Mac gratuita y de código abierto (MIT) que crea vídeo con IA y sonido, imágenes, canciones y voz en local en Apple Silicon, con plan Pro opcional',
    pt: 'App para Mac gratuito e de código aberto (MIT) que cria vídeo com IA e som, imagens, músicas e voz localmente no Apple Silicon, com plano Pro opcional',
    ar: 'تطبيق Mac مجاني ومفتوح المصدر (MIT) ينشئ فيديو بالذكاء الاصطناعي مع الصوت وصورًا وأغاني وكلامًا محليًا على Apple Silicon، مع خطة Pro اختيارية',
    ko: 'Apple Silicon Mac에서 소리가 있는 AI 영상, 이미지, 노래, 음성을 로컬로 만드는 무료 오픈소스(MIT) 앱으로, 유료 Pro 요금제는 선택 사항입니다',
  },
  // image-video-generation segment, from README/site 2026-12-11: video generation, image editing, local HTTP/MCP API, runs from 16 GB. Node editor not stated.
  compare: { videoGeneration: true, inpainting: true, apiServer: true },
  reviewSlug: 'phosphene-review',
  pqReview: {
    date: '2026-12-11',
    version: '5.2.5',
    versionSourceUrl: 'https://github.com/mrbizarro/Phosphene/releases',
  },
  verdict: 'Best for Apple Silicon Mac owners who want free local video with sound plus images and songs in one app; limited to Macs, large model downloads, long render times on smaller chips, usage statistics on by default, a Hailuo H3 model licence that excludes the EU, UK, South Korea and the US, and speed and privacy claims PromptQuorum has not verified.',
  lastVerifiedDate: '2026-12-11',
  lastUpstreamUpdate: '2026-12-11',
  lastUpstreamUpdateSource: 'https://github.com/mrbizarro/Phosphene/releases',
}
