// Local AI App Directory — OpenLess (layer: dictation / voice input)
// Added 2026-12-25 (batch app intake). No maker outreach, no founder badge.
// Verified 2026-12-25 against openless.top (robots.txt allows) and github.com/Open-Less/openless (README, USAGE.md, release notes v2.0.4-tauri, Casks).
// No privacy policy or impressum page found (openless.top/privacy 404): no HQ flag.
// Last upstream update: 2026-12-21 (newest commit on the default branch `beta`); newest stable release v2.0.4 2026-12-02.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openless',
  name: 'OpenLess',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // local speech engines or user-chosen cloud speech / language providers
  platforms: ['mac', 'win', 'linux', 'android', 'ios'], // iOS only as an unsigned .ipa the user signs
  worksWith: null,
  engine: 'both',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4359,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'openless.top',
  storeLinks: {
    web: 'https://openless.top',
    github: 'https://github.com/Open-Less/openless',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux', 'android'],
  installEvidence: 'GitHub release v2.0.4-tauri assets: aarch64.dmg, x64.dmg, x64-setup.exe, x64 .msi, x86_64 .deb/.rpm, plus .apk on the install guide; macOS not notarized, Windows unsigned per release notes; read 2026-12-25',
  tagline: {
    en: 'Free, AGPL-licensed voice input that turns speech into polished text at your cursor, with local or cloud speech engines',
    de: 'Kostenlose Spracheingabe unter AGPL, die Gesprochenes als geglätteten Text an den Cursor setzt, mit lokaler oder Cloud-Spracherkennung',
    fr: 'Saisie vocale gratuite sous AGPL qui place au curseur un texte soigné issu de votre voix, avec moteurs locaux ou cloud',
    es: 'Entrada por voz gratuita con licencia AGPL que convierte el habla en texto pulido en el cursor, con motores locales o en la nube',
    pt: 'Entrada por voz gratuita com licença AGPL que transforma a fala em texto polido no cursor, com mecanismos locais ou na nuvem',
    ja: '話した内容を整えてカーソル位置に入力するAGPLの無料音声入力。認識はローカルかクラウドを選択',
    zh: '把语音整理成文字并写到光标处的 AGPL 免费语音输入工具，可选本地或云端识别引擎',
    ar: 'إدخال صوتي مجاني برخصة AGPL يحوّل الكلام إلى نص منقّح عند المؤشر، بمحركات محلية أو سحابية',
    ko: '말한 내용을 다듬어 커서 위치에 입력하는 AGPL 무료 음성 입력 앱. 로컬 또는 클라우드 인식 선택',
  },
  reviewSlug: 'openless-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.0.4',
    versionSourceUrl: 'https://github.com/Open-Less/openless/releases/tag/v2.0.4-tauri',
  },
  compare: {  },
  verdict: 'Best for people who want free, configurable voice input with a local recognition route; limited by non-notarized or unsigned builds, setup work and default settings that should be reviewed.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/Open-Less/openless/commits/beta',
}
