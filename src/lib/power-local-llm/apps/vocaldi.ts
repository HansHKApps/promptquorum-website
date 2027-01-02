// Local AI App Directory — Vocaldi: on-device dictation and read-aloud for the Mac (layer: desktop dictation)
// Added 2027-01-01. Facts read 2027-01-01 from vocaldi.com (home, download, how-it-works, pricing, privacy, terms) and the maker's release feed
// updates/appcast.xml + releases/latest.json (version 0.1.91, pubDate/releaseDate 2026-12-09, with release notes). Paid beta. No hands-on testing.
// HQ AU: privacy policy and terms name an Australian sole trader. Interface languages: not stated, so menuLanguages is unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vocaldi',
  name: 'Vocaldi',
  categories: ['dictation', 'speech-to-text', 'text-to-speech'],
  interfaces: ['desktop'],
  locality: 'local', // speech processing on the Mac; network for model download, licence, updates, optional diagnostics
  platforms: ['mac'], // macOS 14+, Apple Silicon
  worksWith: ['Parakeet', 'Kokoro'],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'paid', // US$29.99 once, 2 Macs, 7-day trial (vocaldi.com/pricing, 2027-01-01)
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null }, // download page: 16 GB memory recommended
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'vocaldi.com',
  storeLinks: { web: 'https://www.vocaldi.com' },
  installEffort: 'installer',
  installEvidence: 'vocaldi.com/download/Vocaldi-latest.dmg redirected to Vocaldi-0.1.91.dmg (downloads.narrato.tech, 152.5 MB); drag to Applications; checked 2027-01-01',
  tagline: {
    en: "Paid-beta Mac app for on-device dictation and read-aloud, with Parakeet and Kokoro and a one-time licence",
    de: "Mac-App (Bezahl-Beta) für Diktat und Vorlesen auf dem Gerät, mit Parakeet und Kokoro und Einmallizenz",
    fr: "Application Mac en bêta payante pour dicter et faire lire en local, avec Parakeet et Kokoro et une licence à paiement unique",
    ja: "ParakeetとKokoroを使い、Mac本体で音声入力と読み上げを行う買い切りの有料ベータ版アプリ",
    zh: "付费测试版 Mac 应用，用 Parakeet 和 Kokoro 在本机听写和朗读，一次性授权",
    es: "App de Mac en beta de pago para dictar y leer en voz alta en el equipo, con Parakeet y Kokoro y licencia de pago único",
    pt: "App de Mac em beta paga para ditar e ler em voz alta no aparelho, com Parakeet e Kokoro e licença de pagamento único",
    ar: "تطبيق Mac تجريبي مدفوع للإملاء والقراءة بصوت عالٍ على الجهاز بنموذجي Parakeet وKokoro وترخيص بدفعة واحدة",
    ko: "Parakeet과 Kokoro로 Mac에서 직접 받아쓰고 읽어 주는 1회 결제 유료 베타 앱",
  },
  reviewSlug: 'vocaldi-review',
  compare: { languages: 25 }, // download/how-it-works pages: Parakeet dictation in 25 languages
  pqReview: { date: '2027-01-01', version: '0.1.91', versionSourceUrl: 'https://www.vocaldi.com/updates/appcast.xml' },
  verdict: 'Best for Apple Silicon Mac users who want dictation and read-aloud on the device with a one-time price; it is a closed-source paid beta, keeps dictation recordings by default and PromptQuorum has not tested it.',
  lastVerifiedDate: '2027-01-01',
  hqCountry: 'AU',
  hqCountrySource: 'https://www.vocaldi.com/privacy',
  lastUpstreamUpdate: '2026-12-09', // release 0.1.91: appcast pubDate and releases/latest.json releaseDate
  lastUpstreamUpdateSource: 'https://www.vocaldi.com/updates/appcast.xml',
  processingLanguages: [
    { kind: 'speech', count: '25', sourceUrl: 'https://www.vocaldi.com/how-it-works', readDate: '2027-01-01' },
    { kind: 'voices', count: '9', codes: ['en', 'es', 'fr', 'it', 'pt', 'hi', 'ja', 'zh'], sourceUrl: 'https://www.vocaldi.com/', readDate: '2027-01-01' },
  ],
  smallestLlm: { basis: 'not-applicable', model: 'Kokoro 82M', paramSize: '82M', sourceUrl: 'https://www.vocaldi.com/how-it-works', readDate: '2027-01-01' },
}
