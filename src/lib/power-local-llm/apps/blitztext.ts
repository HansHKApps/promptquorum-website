// Local AI App Directory — Blitztext (layer: free MIT-licensed dictation app for Mac and iPhone with on-device speech models, plus a Windows beta)
// Added 2026-12-25 from the discovery sweep (not hands-on tested). Review: blitztext-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: blitztext.de (home, FAQ, Windows download page; no robots.txt, 404), github.com/cmagnussen/blitztext-app (README, docs/privacy.md, LICENSE MIT, GitHub API: repo, releases, commits),
// App Store id6762252905 (Blitztext by Blackboat, v1.2.6 2026-12-22, free), blackboat.com/impressum and /datenschutz.
// Mac release 1.21.1 published 2026-12-18; last commit on main 2026-12-25. NOT stale (3-month rule).
// HQ: Blackboat Internet GmbH, Hamburg, Germany (imprint, registry court Hamburg HRB 135201) -> DE.
// locality local: speech recognition on device; writing modes use Apple Intelligence on macOS 26 or an optional model provider the user enters (recognized text only, never audio).
// The Windows beta (v0.1.4, dictation only) has no public code and is not counted as the easy install path.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'blitztext',
  name: 'Blitztext',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local',
  platforms: ['mac', 'ios', 'win'],
  worksWith: ['Parakeet', 'Whisper', 'Apple Intelligence', 'Hugging Face'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free', // free per website; the MIT code covers the Mac app, the Windows beta code is not public
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 316, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'blitztext.de',
  storeLinks: {
    web: 'https://blitztext.de/',
    github: 'https://github.com/cmagnussen/blitztext-app',
    appStore: 'https://apps.apple.com/us/app/blitztext-by-blackboat/id6762252905',
  },
  installEffort: 'installer',
  installOn: ['mac', 'ios'],
  installEvidence: 'Checked 2026-12-25: GitHub release 1.21.1 (2026-12-18) ships Blitztext-macOS-1.21.1-57-download.zip, which the release notes say to unpack and move Blitztext.app to Applications (signed and notarized); the iPhone app is a free App Store download (v1.2.6, 2026-12-22).',
  tagline: {
    en: 'Free MIT-licensed dictation app for Mac and iPhone with on-device speech models, four writing modes and a Windows beta',
    de: 'Kostenlose Diktier-App unter MIT-Lizenz für Mac und iPhone mit Sprachmodellen auf dem Gerät, vier Schreib-Modi und einer Windows-Beta',
    fr: 'Appli de dictée gratuite sous licence MIT pour Mac et iPhone, avec modèles vocaux sur l’appareil, quatre modes d’écriture et une bêta Windows',
    ja: 'MacとiPhone向けのMITライセンス無料音声入力アプリ。端末上の音声モデル、4つの文章モード、Windowsベータを備えます',
    zh: '采用 MIT 许可证的免费 Mac 和 iPhone 听写应用，设备端语音模型、四种写作模式，另有 Windows 测试版',
    es: 'App de dictado gratuita con licencia MIT para Mac e iPhone, con modelos de voz en el dispositivo, cuatro modos de escritura y una beta para Windows',
    pt: 'App de ditado gratuito com licença MIT para Mac e iPhone, com modelos de voz no dispositivo, quatro modos de escrita e uma beta para Windows',
    ar: 'تطبيق إملاء مجاني بترخيص MIT لأجهزة Mac وiPhone بنماذج صوتية على الجهاز وأربعة أوضاع كتابة ونسخة تجريبية لـ Windows',
    ko: '기기 내 음성 모델, 네 가지 글쓰기 모드, Windows 베타를 갖춘 Mac·iPhone용 MIT 라이선스 무료 받아쓰기 앱',
  },
  hqCountry: 'DE',
  hqCountrySource: 'https://www.blackboat.com/impressum',
  compare: { languages: 100, speakerLabels: true },
  reviewSlug: 'blitztext-review',
  pqReview: { date: '2026-12-25', version: '1.21.1', versionSourceUrl: 'https://github.com/cmagnussen/blitztext-app/releases' },
  verdict: 'Best for Mac and iPhone users who want free open-source dictation from a named German company; limited by writing modes that run locally only with Apple Intelligence on macOS 26, a dictation-only Windows beta with closed code, and speed and accuracy PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/cmagnussen/blitztext-app/commits/main',
}
