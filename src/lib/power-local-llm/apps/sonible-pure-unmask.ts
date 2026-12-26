// Local AI App Directory — pure:unmask (sonible audio plug-in)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: https://www.sonible.com/pureunmask/, /products/ page of the same plug-in (changelog: 1.1.0 dated 2026-10-20), sonible.com/impressum,
// /privacy-policy, /legal-declarations, /trials. Price on the page: EUR 39 list, EUR 25 sale. Spec asks for OpenGL 3.2+.
// The help centre article on online use returned 403 and the manual PDF was not read; activation internet need is unconfirmed.
// HQ: impressum and privacy policy: sonible GmbH, Haydngasse 10/1, 8010 Graz, Austria.
// Last upstream update: 2026-10-20 (maker changelog) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sonible-pure-unmask',
  name: 'pure:unmask',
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
  url: 'sonible.com/pureunmask',
  storeLinks: {
    web: 'https://www.sonible.com/pureunmask/',
  },
  installEffort: 'installer',
  installEvidence: 'sonible trial page: register an email and the download link is sent; product page lists VST/VST3/AU/AAX for macOS and VST/VST3/AAX for Windows; installer file not downloaded; checked 2026-12-25',
  tagline: {
    en: 'AI-powered unmasking plug-in from sonible that makes spectral room for one track inside another through a sidechain',
    de: 'KI-Unmasking-Plug-in von sonible, das über ein Sidechain spektralen Platz für eine Spur in einer anderen schafft',
    fr: 'Plug-in de démasquage IA de sonible qui libère de la place spectrale pour une piste dans une autre via un sidechain',
    es: 'Plug-in de desenmascarado con IA de sonible que abre espacio espectral para una pista en otra mediante sidechain',
    pt: 'Plug-in de desmascaramento com IA da sonible que abre espaço espectral para uma faixa em outra via sidechain',
    ja: 'サイドチェインで、あるトラックのための帯域の余地を別のトラックに作るsonibleのAIプラグイン',
    zh: 'sonible 的 AI 去掩蔽插件，通过侧链在一条轨道里为另一条让出频谱空间',
    ar: 'إضافة ذكاء اصطناعي من sonible تفسح حيزاً طيفياً لمسار داخل مسار آخر عبر sidechain',
    ko: '사이드체인으로 한 트랙에 다른 트랙을 위한 대역 공간을 만드는 sonible의 AI 플러그인',
  },
  hqCountry: 'AT',
  hqCountrySource: 'https://www.sonible.com/impressum/',
  reviewSlug: 'sonible-pure-unmask-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.1.0',
    versionSourceUrl: 'https://www.sonible.com/pureunmask/',
  },
  verdict: 'Best for people who know which two tracks clash and can route a sidechain in a Mac or Windows DAW; limited by paid closed source, OpenGL 3.2 requirement and undocumented AI; not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { dawPlugin: true, audioAnalysis: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-20', // maker changelog: 1.1.0 dated 2026-10-20, read 2026-12-25
  lastUpstreamUpdateSource: 'https://www.sonible.com/pureunmask/',
}
