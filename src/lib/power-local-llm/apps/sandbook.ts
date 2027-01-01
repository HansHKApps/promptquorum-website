// Local AI App Directory — Sandbook (offline text-to-speech reader for iPhone, iPad, Mac)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: sandbook.app, sandbook.app/privacy, sandbook.app/whats-new, the App Store listing id6745732885 and
// Apple's iTunes lookup (version 1.1.8, released 2026-12-23T21:19Z, seller SmashMelon LLC, free).
// No HQ flag: the privacy policy names no company or country, sandbook.app/terms is a 404, no imprint found.
// Last upstream update: 2026-12-26 (App Store version 1.1.9, read 2027-01-01) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sandbook',
  name: 'Sandbook',
  categories: ['text-to-speech'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // maker + privacy policy: speech model bundled, voices generated on the device; network only to fetch a web page you add, plus anonymous crash/diagnostic data
  platforms: ['ios', 'ipados', 'mac'], // iOS/iPadOS 18.2+ (A12+), macOS 15.2+ on Apple silicon
  worksWith: null,
  engine: 'builtin', // Kokoro-82M bundled
  license: 'Closed source', // no app repository found; the Kokoro-82M model is open
  price: 'free', // no subscription, in-app purchase, trial or ads (maker + listing)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // requirement is stated as chip generation (A12 / M1), not RAM
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'sandbook.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/app/id6745732885',
    web: 'https://sandbook.app',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6745732885 (free; iPhone, iPad, Mac), version 1.1.9 dated 2026-12-26 per iTunes lookup, checked 2027-01-01',
  tagline: {
    en: 'Free text-to-speech reader for iPhone, iPad and Mac that reads books, PDFs and articles with voices generated on the device',
    de: 'Kostenlose Vorlese-App für iPhone, iPad und Mac, die Bücher, PDFs und Artikel mit auf dem Gerät erzeugten Stimmen liest',
    fr: "Lecteur vocal gratuit pour iPhone, iPad et Mac qui lit livres, PDF et articles avec des voix produites sur l'appareil",
    es: 'Lector de texto a voz gratuito para iPhone, iPad y Mac que lee libros, PDF y artículos con voces generadas en el dispositivo',
    pt: 'Leitor de texto para fala gratuito para iPhone, iPad e Mac que lê livros, PDFs e artigos com vozes geradas no aparelho',
    ja: '本・PDF・記事を端末上で生成した声で読み上げる、iPhone・iPad・Mac向けの無料アプリ',
    zh: '免费的 iPhone、iPad、Mac 朗读应用，用设备端生成的语音读书籍、PDF 和文章',
    ar: 'قارئ صوتي مجاني لأجهزة iPhone وiPad وMac يقرأ الكتب وملفات PDF والمقالات بأصوات تُولَّد على الجهاز',
    ko: '기기에서 생성한 음성으로 책, PDF, 기사를 읽어 주는 무료 iPhone·iPad·Mac 앱',
  },
  reviewSlug: 'sandbook-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.1.9',
    versionSourceUrl: 'https://apps.apple.com/app/id6745732885',
  },
  // Comparison attributes: only the voice-language count is stated; cloning, streaming, CPU-only and API server are not (unset, never false).
  compare: { languages: 6 },
  verdict: 'Best for Apple device owners who want a free reader with on-device voices and can live without sync and with six voice languages; limited by possible pauses on older chips at high speed with the screen locked, no Android or Windows version and no published source; voice quality and offline use were not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-26', // App Store currentVersionReleaseDate (v1.1.9), read 2027-01-01
  lastUpstreamUpdateSource: 'https://apps.apple.com/app/id6745732885',
}
