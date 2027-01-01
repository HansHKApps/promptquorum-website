// Local AI App Directory — TypeWhisper (open-source dictation app for Mac, Windows, iPhone, iPad and Android with local speech engines and optional cloud engines; hybrid)
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-26: typewhisper.com (home /en/, /en/pricing, /en/changelog, /en/privacy (last updated December 2026), /en/legal-notice, /en/docs incl. mac and windows installation, ios installation, android engines-and-models; robots.txt allows all), GitHub TypeWhisper org (API: typewhisper-mac v1.9.0 stable published 2026-12-22, GPL-3.0).
// Local/cloud (maker statements, attributed in the review): privacy policy "By default, data is processed entirely on your device"; cloud or custom endpoints receive only the data of requests the user routes to them; no telemetry by default.
// Prices (pricing page, EUR, vendor-billed): GPLv3 core free; Commercial Individual from €5/mo, Team from €19/mo, Enterprise from €199/mo (pay what you want from the listed price); Lifetime amount not visible in the page text read.
// HQ: legal notice (/en/legal-notice) names Marco Hillger, Friedenstr. 72, 15738 Zeuthen, Germany as responsible for the site and the project -> DE. The privacy policy names no country.
// Last upstream update: 2026-12-23 (Windows 1.3.1 on the changelog; macOS 1.9.0 stable 2026-12-22) -> NOT stale (3-month rule).
// Compare block left out: the speech-to-text segment of the voice-audio comparison does not list TypeWhisper by name.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'typewhisper',
  name: 'TypeWhisper',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // local engines (WhisperKit, Parakeet, whisper.cpp) run on the device per the maker; cloud engines and language-model providers are opt-in with the user's own keys
  platforms: ['mac', 'win', 'ios', 'android'],
  worksWith: ['Whisper', 'Parakeet', 'Obsidian', 'MCP'],
  engine: 'builtin', // ships local engines downloaded inside the app (WhisperKit, Parakeet TDT v3, Apple SpeechAnalyzer, whisper.cpp add-on on Windows)
  license: 'GPL-3.0 (core); optional Commercial license',
  price: 'freemium', // GPLv3 core free; Commercial from €5/month (typewhisper.com/en/pricing, 2026-12-26)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // Mac docs: 8 GB RAM minimum, 16 GB+ recommended; macOS 14+
  stars: 2001,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'typewhisper.com',
  storeLinks: {
    web: 'https://www.typewhisper.com/en/',
    appStore: 'https://apps.apple.com/us/app/typewhisper-app/id6759319267',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.typewhisper.android',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'ios', 'android'],
  installEvidence: 'Checked 2026-12-26: Mac DMG TypeWhisper-v1.9.0.dmg or brew cask from the docs, Windows via Microsoft Store or GitHub installer, iPhone and iPad via App Store, Android via Google Play; first launch downloads a speech model inside the app',
  hqCountry: 'DE',
  hqCountrySource: 'https://www.typewhisper.com/en/legal-notice/',
  tagline: {
    en: 'Open-source dictation app for Mac, Windows, iPhone and Android with local speech engines and optional cloud engines; GPLv3 core, paid Commercial license for sync and more',
    de: 'Open-Source-Diktier-App für Mac, Windows, iPhone und Android mit lokalen Sprach-Engines und optionalen Cloud-Engines; GPLv3-Kern, kostenpflichtige Commercial-Lizenz für Sync und mehr',
    fr: 'Appli de dictée open source pour Mac, Windows, iPhone et Android avec moteurs vocaux locaux et moteurs cloud en option ; noyau GPLv3, licence Commercial payante pour la synchro et plus',
    es: 'App de dictado de código abierto para Mac, Windows, iPhone y Android con motores de voz locales y motores en la nube opcionales; núcleo GPLv3, licencia Commercial de pago para sincronización y más',
    pt: 'App de ditado de código aberto para Mac, Windows, iPhone e Android com motores de voz locais e motores na nuvem opcionais; núcleo GPLv3, licença Commercial paga para sincronização e mais',
    ja: 'Mac、Windows、iPhone、Android向けのオープンソース音声入力アプリ。ローカル音声エンジンとオプションのクラウドエンジンに対応。コアはGPLv3、同期などは有料のCommercialライセンス',
    zh: '适用于 Mac、Windows、iPhone 和 Android 的开源听写应用，支持本地语音引擎和可选云引擎；核心为 GPLv3，同步等功能需付费 Commercial 许可',
    ar: 'تطبيق إملاء مفتوح المصدر لأنظمة Mac وWindows وiPhone وAndroid بمحركات صوت محلية ومحركات سحابية اختيارية؛ النواة بترخيص GPLv3 وترخيص Commercial مدفوع للمزامنة وغيرها',
    ko: 'Mac, Windows, iPhone, Android용 오픈소스 받아쓰기 앱. 로컬 음성 엔진과 선택형 클라우드 엔진을 지원하며 코어는 GPLv3, 동기화 등은 유료 Commercial 라이선스',
  },
  compare: { apiServer: true, },
  reviewSlug: 'typewhisper-review',
  pqReview: { date: '2027-01-01', version: '1.9.2', versionSourceUrl: 'https://www.typewhisper.com/en/changelog/' },
  verdict: 'Best for people who want one open-source dictation app across Mac, Windows, iPhone and Android and start with local engines; sync and learning from corrections need a Commercial license from €5 a month, and the GitHub Windows installer is unsigned.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2',
}
