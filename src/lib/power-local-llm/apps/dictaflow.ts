// Local AI App Directory — DictaFlow by SmartBids.ai Corp. (layer: dictation app, speech-to-text)
// Added 2026-12-25 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from dictaflow.io (home, privacy.html updated 2026-08-14, terms.html updated 2026-05-23, release-notes.html,
// facts.html reviewed 2026-11-17, platforms.html, mac/, offline-dictation-mac.html, offline-dictation-windows.html, android/),
// the App Store lookup (iOS 1.2.60, 2026-12-06; seller SmartBids.ai Corp.) and Google Play (updated 2026-12-05). Not hands-on tested.
// Windows versions on the release-notes page conflict (2.7.15 listed, 2.7.2 tagged "Latest Windows", both undated).
// Owner decision 2026-12-25: list as HYBRID (cloud transcription by default; Local Offline on supported devices).
// Last upstream update: 2026-12-15 (Mac 2.1.121 release notes) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dictaflow',
  name: 'DictaFlow',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // privacy policy names OpenAI, Deepgram and Groq; optional Local Offline on supported devices
  platforms: ['win', 'mac', 'ios', 'ipados', 'android'],
  worksWith: ['OpenAI API', 'Deepgram', 'Groq'],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'freemium', // Free 2,000 cloud words per 30 days; Pro $9/month or $84/year on the web ($7/month); US App Store $8.99 / $79.99; 2026-12-25
  hardware: null, // Windows Local Offline needs a 64-bit Intel or AMD PC and a model of roughly 500 MB; no RAM figure stated
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'dictaflow.io',
  storeLinks: {
    web: 'https://dictaflow.io',
    appStore: 'https://apps.apple.com/app/id6760958271',
    googlePlay: 'https://play.google.com/store/apps/details?id=ai.dictaflow.android',
  },
  installEffort: 'installer',
  installEvidence: 'dictaflow.io/platforms.html: Mac DMG from dictaflow.io, Windows app in the Microsoft Store (9P0RGDDL9N1J), App Store and Google Play listings; checked 2026-12-25',
  tagline: {
    en: 'Hold-to-talk dictation for Windows, Mac, iPhone and Android; cloud transcription by default, offline mode on supported devices',
    de: 'Diktieren per Tastendruck für Windows, Mac, iPhone und Android; standardmäßig in der Cloud, offline auf unterstützten Geräten',
    fr: 'Dictée par touche maintenue pour Windows, Mac, iPhone et Android ; transcription cloud par défaut, hors ligne sur appareils compatibles',
    es: 'Dictado manteniendo una tecla en Windows, Mac, iPhone y Android; transcripción en la nube por defecto, sin conexión en equipos compatibles',
    pt: 'Ditado segurando uma tecla em Windows, Mac, iPhone e Android; transcrição na nuvem por padrão, offline em aparelhos compatíveis',
    ja: 'Windows・Mac・iPhone・Android向けの押して話す音声入力。標準はクラウド文字起こし、対応端末ではオフラインも可',
    zh: '适用于 Windows、Mac、iPhone 和 Android 的按住说话听写；默认云端转写，支持的设备可离线',
    ar: 'إملاء بالضغط المستمر على Windows وMac وiPhone وAndroid؛ النسخ سحابي افتراضيًا ودون اتصال على الأجهزة المدعومة',
    ko: 'Windows·Mac·iPhone·Android용 누르고 말하기 받아쓰기. 기본은 클라우드 전사, 지원 기기는 오프라인 가능',
  },
  hqCountry: 'CA',
  hqCountrySource: 'https://dictaflow.io/privacy.html',
  reviewSlug: 'dictaflow-review',
  pqReview: { date: '2026-12-25', version: '2.1.121', versionSourceUrl: 'https://dictaflow.io/release-notes.html' }, // Mac build
  // Comparison attributes from dictaflow.io on 2026-12-25; a missing key = not stated there, never false.
  compare: { languages: 100 }, // home page: cloud models support more than 100 languages
  verdict: 'Best for people who want one hold-to-talk dictation account on Windows, Mac and phones, including typing into remote desktops; limited by cloud transcription by default, offline dictation on desktop being a Pro feature, and no Linux app.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15',
  lastUpstreamUpdateSource: 'https://dictaflow.io/release-notes.html',
}
