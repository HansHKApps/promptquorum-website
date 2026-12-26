// Local AI App Directory — sonible smart:chain (layer: AI-assisted channel strip plug-in, music and audio mixing)
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: sonible-smartchain-review. No maker outreach, no founder badge.
// Facts read 2026-12-25: sonible.com/products/smartchain (features, FAQ, specs, changelog, EUR prices), sonible.com/blog/plugins-with-ai,
// sonible.com/impressum (sonible GmbH, Graz, Austria) and /privacy-policy (same controller address). help.sonible.com answered 403 (manual not read).
// LOCALITY = local: installed DAW plug-in that processes audio in the host, zero-latency mode documented. No page read states in words that the analysis is offline,
// and no network behaviour or activation method is documented.
// Version 1.1.0 (changelog 2026-09-28) -> not stale on 2026-12-25; crosses the 3-month line on 2026-12-28 unless a newer release is listed.
// No category-comparison block: compare-schema.ts has no segment for music mixing tools.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sonible-smartchain',
  name: 'sonible smart:chain',
  categories: ['music-audio'],
  interfaces: ['plugin'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: ['VST3', 'AU', 'AAX'],
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid',
  hardware: null, // the product page lists only macOS 11+, no RAM or CPU requirement
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'sonible.com/products/smartchain',
  storeLinks: {
    web: 'https://www.sonible.com/products/smartchain/',
  },
  installEffort: 'installer',
  installEvidence: 'sonible.com/products/smartchain: paid plug-in with a 30-day trial download ("Try") for VST3/AU/AAX on Mac and VST3/AAX on Windows; changelog 1.1.0; checked 2026-12-25 (installer not downloaded)',
  hqCountry: 'AT',
  hqCountrySource: 'https://www.sonible.com/impressum/',
  tagline: {
    en: 'Paid AI-assisted channel strip plug-in from sonible for Mac and Windows that analyses a track and proposes settings for its mixing processors',
    de: 'Kostenpflichtiges KI-gestütztes Channel-Strip-Plug-in von sonible für macOS und Windows, das eine Spur analysiert und Einstellungen für seine Mixing-Prozessoren vorschlägt',
    fr: 'Tranche de console payante assistée par IA de sonible pour Mac et Windows, qui analyse une piste et propose des réglages à ses processeurs de mixage',
    ja: 'トラックを解析してミックス処理の設定を提案する、sonible製の有料AI支援チャンネルストリッププラグイン（Mac／Windows）',
    zh: 'sonible 推出的付费 AI 辅助通道条插件（Mac/Windows），分析音轨并为混音处理器建议参数',
    es: 'Plug-in de tira de canal de pago y asistido por IA de sonible para Mac y Windows que analiza una pista y propone ajustes para sus procesadores de mezcla',
    pt: 'Plug-in pago de channel strip assistido por IA da sonible para Mac e Windows, que analisa uma faixa e sugere ajustes para os processadores de mixagem',
    ar: 'إضافة مدفوعة من sonible لمعالجة القناة بمساعدة الذكاء الاصطناعي على Mac وWindows، تحلّل المسار وتقترح إعدادات لمعالجات المزج',
    ko: '트랙을 분석해 믹싱 프로세서 설정을 제안하는 sonible의 유료 AI 보조 채널 스트립 플러그인(Mac/Windows)',
  },
  reviewSlug: 'sonible-smartchain-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.1.0',
    versionSourceUrl: 'https://www.sonible.com/products/smartchain/',
  },
  verdict: 'Best for mixing in a Mac or Windows DAW when you want assisted starting points across one channel strip with session-wide level balancing; limited by closed source, a paid licence, Gate and De-Esser being off in the zero-latency mode, and no published statement on activation or offline use.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dawPlugin: true, audioAnalysis: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-09-28',
  lastUpstreamUpdateSource: 'https://www.sonible.com/products/smartchain/',
}
