// Local AI App Directory — pure:level (sonible audio plug-in)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: https://www.sonible.com/purelevel/, /products/ page of the same plug-in (changelog: 1.1.0 dated 2026-10-20), sonible.com/impressum,
// /privacy-policy, /legal-declarations, /trials. Price on the page: EUR 39 list, EUR 25 sale.
// The help centre article on online use returned 403 and the manual PDF was not read; activation internet need is unconfirmed.
// HQ: impressum and privacy policy: sonible GmbH, Haydngasse 10/1, 8010 Graz, Austria.
// Last upstream update: 2026-10-20 (maker changelog) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sonible-pure-level',
  name: 'pure:level',
  categories: ['music-audio'],
  interfaces: ['plugin'],
  locality: 'local', // DAW plug-in (VST/AU/AAX) that processes audio in the host; no cloud service is named. The maker does not describe where the AI runs.
  platforms: ['mac', 'win'], // macOS 10.14+, Windows 10 64-bit
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid', // EUR 39 list, EUR 25 sale on 2026-12-25; 30-day trial
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'sonible.com/purelevel',
  storeLinks: {
    web: 'https://www.sonible.com/purelevel/',
  },
  installEffort: 'installer',
  installEvidence: 'sonible trial page: register an email and the download link is sent; product page lists VST/VST3/AU/AAX for macOS and VST/VST3/AAX for Windows; installer file not downloaded; checked 2026-12-25',
  tagline: {
    en: 'AI-powered level rider plug-in from sonible that keeps vocals, dialogue and instruments at a steady level in your DAW without compression',
    de: 'KI-Level-Rider-Plug-in von sonible, das Gesang, Sprache und Instrumente ohne Kompression in der DAW auf gleichem Pegel hält',
    fr: 'Plug-in de nivellement IA de sonible qui garde voix, dialogues et instruments à niveau stable dans la DAW, sans compression',
    es: 'Plug-in con IA de sonible que mantiene voces, diálogo e instrumentos a un nivel estable en la DAW sin compresión',
    pt: 'Plug-in com IA da sonible que mantém vozes, diálogos e instrumentos em nível estável na DAW sem compressão',
    ja: 'ボーカル・セリフ・楽器の音量を圧縮せずにDAW内で安定させる、sonibleのAIレベルライダー',
    zh: 'sonible 的 AI 电平跟随插件，在 DAW 中不做压缩地稳定人声、对白和乐器电平',
    ar: 'إضافة ذكاء اصطناعي من sonible تثبت مستوى الغناء والحوار والآلات داخل DAW دون ضغط',
    ko: '보컬, 대사, 악기의 레벨을 압축 없이 DAW에서 고르게 유지하는 sonible의 AI 플러그인',
  },
  hqCountry: 'AT',
  hqCountrySource: 'https://www.sonible.com/impressum/',
  reviewSlug: 'sonible-pure-level-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.1.0',
    versionSourceUrl: 'https://www.sonible.com/purelevel/',
  },
  verdict: 'Best for people mixing voices or dialogue in a Mac or Windows DAW who want one control instead of volume automation; limited by paid closed source, no Linux or standalone version and undocumented AI; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dawPlugin: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-20', // maker changelog: 1.1.0 dated 2026-10-20, read 2026-12-25
  lastUpstreamUpdateSource: 'https://www.sonible.com/purelevel/',
}
