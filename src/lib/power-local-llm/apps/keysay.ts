// Local AI App Directory — KeySay (layer: iPhone voice keyboard with on-device speech models)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: keysay.app (home, /keysay-vs-apple-dictation, /offline-dictation-iphone, /is-iphone-dictation-private, privacy policy effective 2026-10-26),
// the App Store listing id6762168533 (US, DE, FR, ES, JP, BR, KR storefronts for in-app prices) and the iTunes lookup API (version 1.80, currentVersionReleaseDate 2026-11-23).
// HQ: the store seller is MARINER COMPUTING, LLC; the privacy policy gives no address or country and there is no imprint -> no flag.
// Last upstream update: App Store version 1.80 on 2026-11-23 -> 33 days before the entry date, NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'keysay',
  name: 'KeySay',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['mobile'],
  locality: 'local', // speech recognition runs on the iPhone per the maker; only the optional Phonon-2 download and the Apple purchase check use the network
  platforms: ['ios'],
  stars: null,
  worksWith: ['Whisper', 'Phonon-2', 'Apple Intelligence'],
  engine: 'builtin', // Whisper is built into the app; Phonon-2 is a model downloaded inside it
  license: 'Proprietary (closed source; no source repository found)',
  price: 'freemium', // free daily allowance (5 minutes a day per the site); unlimited is $9.99 one-time or $1.99 monthly (US App Store, 2026-12-26)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false },
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio'],
  url: 'keysay.app',
  storeLinks: {
    web: 'https://keysay.app',
    appStore: 'https://apps.apple.com/us/app/keysay-private-dictation/id6762168533',
  },
  installEffort: 'installer',
  installOn: ['ios'],
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6762168533, version 1.80, free, iOS 17+, 198.7 MB) installs the app and the keyboard with no terminal step; the keyboard is added in Settings and needs Allow Full Access.',
  tagline: {
    en: 'iPhone voice keyboard that, per its maker, turns speech into text with local Whisper models; free daily minutes, then a one-time purchase',
    de: 'iPhone-Sprachtastatur, die laut Hersteller Sprache mit lokalen Whisper-Modellen in Text umwandelt; kostenlose Tagesminuten, danach Einmalkauf',
    es: 'Teclado de voz para iPhone que, según su creador, convierte la voz en texto con modelos Whisper locales; minutos diarios gratis y después pago único',
    fr: 'Clavier vocal pour iPhone qui, selon son éditeur, transforme la voix en texte avec des modèles Whisper locaux ; minutes gratuites par jour, puis achat unique',
    ja: 'メーカーによれば、ローカルのWhisperモデルで音声を文字にするiPhone用音声キーボード。毎日の無料分のあとは買い切り',
    pt: 'Teclado de voz para iPhone que, segundo o fabricante, converte fala em texto com modelos Whisper locais; minutos grátis por dia e depois compra única',
    ar: 'لوحة مفاتيح صوتية لـ iPhone تحوّل الكلام إلى نص، بحسب صانعها، بنماذج Whisper محلية؛ دقائق مجانية يومياً ثم شراء لمرة واحدة',
    zh: '据其开发者称，用本地 Whisper 模型把语音转成文字的 iPhone 语音键盘；每天有免费时长，之后一次性购买',
    ko: '제작사에 따르면 로컬 Whisper 모델로 음성을 텍스트로 바꾸는 iPhone 음성 키보드. 하루 무료 시간 뒤에는 한 번 결제',
  },
  reviewSlug: 'keysay-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.80',
    versionSourceUrl: 'https://apps.apple.com/us/app/keysay-private-dictation/id6762168533',
  },
  verdict: 'Best for iPhone owners who want a voice keyboard that, per its maker, keeps speech recognition on the phone and who accept Allow Full Access, a daily free limit and a closed-source app; limited by English-only store text, no independent accuracy or privacy check and no stated headquarters.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-11-23', // App Store version 1.80, currentVersionReleaseDate 2026-11-23, read 2026-12-26
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6762168533',
}
