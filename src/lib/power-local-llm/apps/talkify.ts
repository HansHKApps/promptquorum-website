// Local AI App Directory — Talkify (layer: macOS dictation on Apple's on-device speech engine, MIT, free).
// Added 2026-12-25 (batch intake; not hands-on tested). Review: talkify-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: usetalkify.app, github.com/tornikegomareli/Talkify (README, LICENSE, GitHub API, releases v1.1.0 of
// 2026-12-22, issues #133 and #142). HQ: no privacy policy page or impressum naming a country, flag left unset.
// Last upstream update: 2026-12-22 (release v1.1.0) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'talkify',
  name: 'Talkify',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // recognition, translation and prompt shaping run on the Mac; network only for the update check and an optional model download (README)
  platforms: ['mac'], // macOS 26 on Apple Silicon
  worksWith: ['Apple Speech', 'Whisper'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 608, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'usetalkify.app',
  storeLinks: {
    web: 'https://usetalkify.app',
    github: 'https://github.com/tornikegomareli/Talkify',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.1.0 asset Talkify.dmg; README also offers a Homebrew cask. Checked 2026-12-25.',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/tornikegomareli/Talkify/releases',
  pqReview: { date: '2026-12-25', version: '1.1.0', versionSourceUrl: 'https://github.com/tornikegomareli/Talkify/releases' },
  tagline: {
    en: 'Free MIT dictation app for Apple Silicon Macs on macOS 26 that uses Apple’s on-device speech engine and lives in the notch',
    de: 'Kostenlose MIT-Diktier-App für Apple-Silicon-Macs mit macOS 26, die Apples Spracherkennung auf dem Gerät nutzt und an der Notch sitzt',
    fr: 'Application de dictée MIT gratuite pour Mac Apple Silicon sous macOS 26, basée sur la reconnaissance vocale d’Apple sur l’appareil, logée dans l’encoche',
    es: 'App de dictado MIT gratuita para Mac con Apple Silicon y macOS 26 que usa el motor de voz de Apple en el dispositivo y vive en la muesca',
    pt: 'App de ditado MIT gratuito para Macs Apple Silicon com macOS 26 que usa o mecanismo de voz da Apple no aparelho e fica no notch',
    ja: 'macOS 26のApple Silicon Mac向け無料MITライセンスの音声入力アプリ。Appleのオンデバイス音声認識を使いノッチに常駐',
    zh: '适用于 macOS 26 Apple 芯片 Mac 的免费 MIT 听写应用，使用 Apple 设备端语音引擎，常驻刘海区域',
    ar: 'تطبيق إملاء مجاني برخصة MIT لأجهزة Mac بشرائح Apple Silicon على macOS 26، يستخدم محرك Apple المحلي ويستقر في النتوء',
    ko: 'macOS 26 Apple Silicon Mac용 무료 MIT 받아쓰기 앱으로 Apple 온디바이스 음성 엔진을 쓰고 노치에 자리합니다',
  },
  reviewSlug: 'talkify-review',
  compare: { languages: 10, realtime: true }, // usetalkify.app: 30 locales across 10 languages; live draft with Apple Speech (release notes), 2026-12-25
  verdict: 'Best for Apple Silicon Mac owners on macOS 26 who want free dictation with little setup; dictated text passes briefly through the clipboard, and open user reports mention paste problems.',
  lastVerifiedDate: '2026-12-25',
}
