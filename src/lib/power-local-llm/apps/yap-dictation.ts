// Local AI App Directory — Yap by Frigade (layer: free open-source Mac dictation app that pastes text into the focused app; speech recognition through Apple's on-device Speech framework).
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: yap-dictation-review. No maker outreach; no founder-review badge.
// Slug is yap-dictation (not "yap") because "yap" is also an everyday word and the name of other projects; the app's own name stays "Yap".
// Sources read 2026-12-24: frigade.com/yap (official site, named as homepage in the repo; headline, feature sections, requirements, download buttons, "MIT licensed" footer),
// github.com/FrigadeHQ/yap (README, LICENSE "Copyright (c) 2026 Frigade, Inc." MIT, GitHub API, releases v0.1.0-v0.1.17, commits), frigade.com/privacy (address), frigade.com/terms (governing law).
// Notes:
// - Official website = https://frigade.com/yap (repo homepage field; repo and README link back to it). Repo = storeLinks.github. Not the unrelated projects named "yap".
// - Local/cloud (maker statements, attributed in the review): website "Transcription runs on your Mac with Apple's Speech framework", "Audio stays on your Mac", no account, no API key, no telemetry;
//   README: ships no model (uses SpeechAnalyzer/SpeechTranscriber models that macOS ships and manages), no network code, history stored locally in SwiftData; if SpeechAnalyzer cannot handle a language
//   on device, dictation stops rather than sending audio anywhere; Intel Macs were dropped on purpose; version 0.1.4 or earlier (Intel) "will send API calls to Apple". Label local.
// - Stars: GitHub API 494 on 2026-12-24 (owner's list said 480). Created 2026-07-23.
// - Price/licence: free ("Free to use"), MIT (LICENSE file and README badge agree; GitHub API license MIT).
// - Platform: macOS 26 (Tahoe) or later, Apple Silicon only; released builds signed and notarized (README). Install: Yap.dmg on the release (1.1 MB), website "Download for macOS", Homebrew (README documents a cask command).
// - HQ: US. frigade.com/terms: governed by the laws of the State of Delaware; Frigade Inc., 945 Market St., E5, San Francisco, CA 94103 (terms, privacy policy, site footer).
// Last upstream update: 2026-11-19 (release v0.1.17 and last push to main, both 2026-11-19 21:42 UTC) -> NOT stale (3-month rule). Checked 2026-12-24.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'yap-dictation',
  name: 'Yap',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // website + README: transcription runs on the Mac through Apple's Speech framework; no account, no API key, no telemetry; versions 0.1.4 and earlier (Intel) sent calls to Apple
  platforms: ['mac'], // macOS 26 (Tahoe) or later, Apple Silicon only
  worksWith: ['Apple Speech', 'Homebrew'],
  engine: 'builtin', // ships no model of its own: calls SpeechAnalyzer/SpeechTranscriber, the on-device speech models macOS ships and manages
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // no RAM requirement stated; README: about 60 MB idle memory, 4 MB app; Apple Silicon and macOS 26 required
  stars: 494, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio'],
  url: 'frigade.com/yap',
  storeLinks: {
    web: 'https://frigade.com/yap',
    github: 'https://github.com/FrigadeHQ/yap',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.1.17 (2026-11-19) checked 2026-12-24: Yap.dmg asset (about 1.1 MB); frigade.com/yap offers a "Download for macOS" button and README says released builds are signed and notarized; README also documents a Homebrew install; macOS 26 on Apple Silicon.',
  hqCountry: 'US',
  hqCountrySource: 'https://frigade.com/terms', // terms: governed by the laws of the State of Delaware; Frigade Inc., 945 Market St., E5, San Francisco, CA 94103 (also in the privacy policy and site footer)
  tagline: {
    en: 'Free, open-source Mac dictation app that, according to the maker, transcribes with Apple’s on-device Speech framework and pastes the text into the app you are using; macOS 26, Apple Silicon',
    de: 'Kostenlose, quelloffene Mac-Diktier-App, die laut Hersteller mit Apples Speech-Framework auf dem Gerät transkribiert und den Text in die gerade genutzte App einfügt; macOS 26, Apple Silicon',
    fr: 'Application de dictée gratuite et open source pour Mac, qui, selon l’éditeur, transcrit avec le framework Speech d’Apple sur l’appareil et colle le texte dans l’application utilisée ; macOS 26, Apple Silicon',
    ja: '開発元によるとAppleのオンデバイス音声認識フレームワークで文字起こしし、使用中のアプリにテキストを貼り付ける、無料のオープンソースMac用音声入力アプリ。macOS 26、Apple silicon対応',
    zh: '免费开源的 Mac 听写应用，据开发者称使用 Apple 的设备端 Speech 框架转录，并将文字粘贴到当前使用的应用中；需要 macOS 26 和 Apple 芯片',
    es: 'App de dictado gratuita y de código abierto para Mac que, según el creador, transcribe con el framework Speech de Apple en el dispositivo y pega el texto en la app que usas; macOS 26, Apple Silicon',
    pt: 'App de ditado gratuito e de código aberto para Mac que, segundo o criador, transcreve com o framework Speech da Apple no dispositivo e cola o texto no app em uso; macOS 26, Apple Silicon',
    ar: 'تطبيق إملاء مجاني ومفتوح المصدر لنظام Mac يفرّغ الكلام بحسب المطوّر بإطار Speech من Apple على الجهاز ويلصق النص في التطبيق الذي تستخدمه؛ يتطلب macOS 26 ومعالج Apple Silicon',
    ko: '개발사에 따르면 Apple의 온디바이스 Speech 프레임워크로 받아쓰기를 변환해 사용 중인 앱에 텍스트를 붙여 넣는 무료 오픈소스 Mac 받아쓰기 앱. macOS 26, Apple Silicon 필요',
  },
  // realtime = true: the README describes a live waveform and a running partial transcript while you speak. Languages, speaker labels, CPU use and API server are not stated: left unset (never "false").
  compare: { realtime: true },
  reviewSlug: 'yap-dictation-review',
  pqReview: {
    date: '2026-12-24',
    version: '0.1.17',
    versionSourceUrl: 'https://github.com/FrigadeHQ/yap/releases',
  },
  verdict: 'Best for Mac users on macOS 26 and Apple Silicon who want a free, open-source hotkey dictation tool that, according to the maker, uses Apple’s on-device speech recognition and no network; limited by macOS 26 and Apple Silicon as the minimum, a language set that depends on the models macOS provides, a young project (first release July 2026, version 0.1.x), and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-11-19', // release v0.1.17 and last push to main (GitHub API, read 2026-12-24)
  lastUpstreamUpdateSource: 'https://github.com/FrigadeHQ/yap/releases',
}
