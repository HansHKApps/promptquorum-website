// Local AI App Directory — sonible smart:EQ 4 (layer: AI-powered equalizer plug-in, music and audio mixing)
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: sonible-smarteq-review. No maker outreach, no founder badge.
// Facts read 2026-12-25: sonible.com/products/smarteq4 (features, FAQ, specs, changelog, EUR prices), sonible.com/blog/plugins-with-ai and /everything-new-smarteq4,
// sonible.com/impressum (sonible GmbH, Graz, Austria) and /privacy-policy. help.sonible.com answered 403 (manual not read).
// LOCALITY = local: installed DAW plug-in that processes audio in the host (CPU/RAM requirements published). No page read states in words that the analysis is offline.
// Version 1.2.0 (changelog 2026-10-28) -> not stale.
// No category-comparison block: compare-schema.ts has no segment for music mixing tools.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sonible-smarteq',
  name: 'sonible smart:EQ 4',
  categories: ['music-audio'],
  interfaces: ['plugin'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: ['VST', 'VST3', 'AU', 'AAX', 'iLok'],
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null }, // product page: 4 GB RAM, Intel Core i5 or Apple Silicon, OpenGL 3.2+
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'sonible.com/products/smarteq4',
  storeLinks: {
    web: 'https://www.sonible.com/products/smarteq4/',
  },
  installEffort: 'installer',
  installEvidence: 'sonible.com/products/smarteq4: paid plug-in with a 30-day trial download ("Try") for VST/VST3/AU/AAX on Mac and VST/VST3/AAX on Windows; changelog 1.2.0; checked 2026-12-25 (installer not downloaded)',
  hqCountry: 'AT',
  hqCountrySource: 'https://www.sonible.com/impressum/',
  tagline: {
    en: 'Paid AI-powered equalizer plug-in from sonible for Mac and Windows that analyses audio and builds a filter curve toward a target profile',
    de: 'Kostenpflichtiges KI-Equalizer-Plug-in von sonible für macOS und Windows, das Audio analysiert und eine Filterkurve für ein Zielprofil bildet',
    fr: 'Plug-in d’égalisation payant à IA de sonible pour Mac et Windows, qui analyse le signal et construit une courbe vers un profil cible',
    ja: '音声を解析して目標プロファイルに向けたEQカーブを作る、sonible製の有料AIイコライザープラグイン（Mac／Windows）',
    zh: 'sonible 推出的付费 AI 均衡器插件（Mac/Windows），分析音频并朝目标配置文件生成滤波曲线',
    es: 'Plug-in ecualizador de pago con IA de sonible para Mac y Windows que analiza el audio y crea una curva hacia un perfil objetivo',
    pt: 'Plug-in equalizador pago com IA da sonible para Mac e Windows, que analisa o áudio e monta uma curva rumo a um perfil-alvo',
    ar: 'إضافة معادل مدفوعة بالذكاء الاصطناعي من sonible على Mac وWindows تحلّل الصوت وتبني منحنى نحو ملف هدف',
    ko: '오디오를 분석해 목표 프로필에 맞춘 EQ 커브를 만드는 sonible의 유료 AI 이퀄라이저 플러그인(Mac/Windows)',
  },
  reviewSlug: 'sonible-smarteq-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.2.0',
    versionSourceUrl: 'https://www.sonible.com/products/smarteq4/',
  },
  verdict: 'Best for people who mix many tracks in a Mac or Windows DAW and want a learned filter curve plus a full manual equalizer; limited by closed source, a paid licence, no support for fully sandboxed DAWs, one plug-in type per group and no published statement on offline use.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dawPlugin: true, audioAnalysis: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-28',
  lastUpstreamUpdateSource: 'https://www.sonible.com/products/smarteq4/',
}
