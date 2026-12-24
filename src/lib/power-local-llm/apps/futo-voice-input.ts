// Local AI App Directory — FUTO Voice Input (layer: Android speech-to-text app / voice keyboard add-on, on-device Whisper, Parakeet and asr4all models, source-available FUTO Source First License 1.0).
// Added 2026-12-24 from the owner's request (not hands-on tested). Review: futo-voice-input-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: voiceinput.futo.tech (official site; voiceinput.futo.org redirects to it), the privacy policy (voiceinput.futo.org/VoiceInput/PrivacyPolicy, "Last updated June 19, 2024. Valid as of v1.3.4"),
// github.com/futo-org/voice-input (README, LICENSE.md = FUTO Source First License 1.0, CHANGELOG.md, GitHub API, tags, app/build.gradle, AndroidManifest.xml; described as the issue tracker and source mirror of
// gitlab.futo.org/keyboard/voiceinput, which the site links as "Source Code"), the Google Play listing org.futo.voiceinput ("Updated on Nov 16, 2026"; data safety "No data collected", "No data shared with third parties"),
// pay2.futo.org (FUTO Pay: "FUTO Keyboard VoiceInput" licence $7, "A license to use FUTO Keyboard & VoiceInput"), keyboard.futo.tech (FUTO Keyboard page), futo.tech (maker's site, address footer).
// Notes:
// - Official website = https://voiceinput.futo.tech/ (the owner's list URL). The repo is storeLinks.github; the Play listing is storeLinks.googlePlay.
// - Local/cloud (maker statements, attributed in the review): site "designed to work entirely on-device with no data stored"; Play listing "All processing is done completely offline on your device, and your recordings are NEVER saved or sent anywhere";
//   privacy policy 1.3 "Microphone data is always processed on your device and will never be transmitted elsewhere"; the app contacts the network for update checks (standalone build, every 2 days), model downloads (at your choice),
//   payment (at your choice) and crash reports (at your choice). Label local.
// - Licence: FUTO Source First License 1.0 (LICENSE.md, licensor FUTO Holdings, Inc.): use/modify only for non-commercial purposes, distribute only free of charge for non-commercial purposes, payment functionality must not be removed.
//   GitHub API reports licence "Other"/NOASSERTION. Stated exactly as source-available with non-commercial limits; never labelled open source.
// - Price: free to download and use; an optional one-time licence is offered (privacy policy 3.1 "You may choose to pay for the app if you find it useful"; site "Help Us Keep Running! Purchase a FUTO Voice Input license for a one-time payment,
//   also valid for FUTO Keyboard"; FUTO Pay lists $7). The pages read state no feature lock for unpaid use, so price = free with the optional licence described in the review.
// - Models: README "Whisper, Parakeet, asr4all are currently supported, with more coming"; keyboard site names Nemotron next to asr4all as needing the separate Voice Input app. README language list for Whisper: 17 languages.
// - Requirements: app/build.gradle minSdk 24 (Android 7.0), targetSdk 36. No RAM figure stated.
// - HQ: futo.tech footer address "1044 Liberty Park Drive, Austin, TX 78746, United States of America"; the licence names FUTO Holdings, Inc. The Voice Input privacy policy itself names no country. Flag US from the maker's own site (futo.tech).
// - Status note (README): development has largely shifted to FUTO Keyboard, which has voice input built in; Voice Input stays available for use with other keyboards. Reported in the review as the maker's statement.
// Last upstream update: 2026-11-19 (last push to github.com/futo-org/voice-input; tag v2.1 commit 2026-11-12; Google Play "Updated on" 2026-11-16) -> 35 days before 2026-12-24 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'futo-voice-input',
  name: 'FUTO Voice Input',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['mobile'],
  locality: 'local', // on-device processing per the maker (site, Play listing, privacy policy 1.3); network only for update checks, optional model downloads, optional payment and optional crash reports
  platforms: ['android'],
  worksWith: ['Whisper', 'Parakeet', 'asr4all', 'FUTO Keyboard', 'HeliBoard'],
  engine: 'builtin', // ships its own whisper.cpp-based on-device speech engine and downloads models inside the app
  license: 'FUTO Source First License 1.0 (source-available, non-commercial use limits)',
  price: 'free', // free to use per the pages read; optional one-time licence ($7 on FUTO Pay, 2026-12-24) also valid for FUTO Keyboard
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; Android 7.0+ (minSdk 24 in app/build.gradle)
  stars: 380, // GitHub API, 2026-12-24 (futo-org/voice-input source mirror)
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio'],
  url: 'voiceinput.futo.tech',
  storeLinks: {
    web: 'https://voiceinput.futo.tech/',
    github: 'https://github.com/futo-org/voice-input',
    googlePlay: 'https://play.google.com/store/apps/details?id=org.futo.voiceinput',
  },
  installEffort: 'installer',
  installEvidence: 'Google Play listing org.futo.voiceinput (updated 2026-11-16); the official site also offers a standalone APK (about 70 MB) and an F-Droid repository download, latest version v2.1 (375). Checked 2026-12-24.',
  compare: { languages: 17 }, // README language list for the Whisper models (17 languages, 2026-12-24); realtime, speaker labels and API server are not stated
  hqCountry: 'US',
  hqCountrySource: 'https://futo.tech/',
  lastUpstreamUpdate: '2026-11-19',
  lastUpstreamUpdateSource: 'https://github.com/futo-org/voice-input/commits/master',
  pqReview: { date: '2026-12-24', version: '2.1', versionSourceUrl: 'https://voiceinput.futo.tech/' },
  tagline: {
    en: 'Android speech-to-text app that works with other keyboards and apps; according to the maker it runs speech models entirely on the phone, source-available under the FUTO Source First License',
    de: 'Android-App für Spracheingabe, die mit anderen Tastaturen und Apps zusammenarbeitet; laut Hersteller laufen die Sprachmodelle vollständig auf dem Handy, Quellcode einsehbar unter der FUTO Source First License',
    fr: 'Appli Android de saisie vocale compatible avec d’autres claviers et applications ; selon l’éditeur, les modèles vocaux tournent entièrement sur le téléphone, code source consultable sous la FUTO Source First License',
    ja: '他のキーボードやアプリと連携するAndroid用の音声入力アプリ。開発元によると音声モデルはすべて端末上で動作し、ソースコードはFUTO Source First Licenseで公開されています',
    zh: '可与其他键盘和应用配合使用的 Android 语音输入应用；据开发方称，语音模型完全在手机上运行，源代码按 FUTO Source First License 公开',
    es: 'App de entrada de voz para Android que funciona con otros teclados y apps; según el fabricante, los modelos de voz se ejecutan por completo en el teléfono, con código fuente disponible bajo la FUTO Source First License',
    pt: 'App de entrada de voz para Android que funciona com outros teclados e apps; segundo o fabricante, os modelos de voz rodam inteiramente no celular, com código-fonte disponível sob a FUTO Source First License',
    ar: 'تطبيق إدخال صوتي لأندرويد يعمل مع لوحات مفاتيح وتطبيقات أخرى؛ وبحسب الشركة المطوّرة تعمل نماذج الكلام بالكامل على الهاتف، والشيفرة المصدرية متاحة بموجب FUTO Source First License',
    ko: '다른 키보드·앱과 함께 쓰는 Android 음성 입력 앱으로, 개발사에 따르면 음성 모델이 전적으로 휴대폰에서 실행되며 소스 코드는 FUTO Source First License로 공개되어 있습니다',
  },
  reviewSlug: 'futo-voice-input-review',
  verdict: 'Best for Android users who want speech-to-text that, according to the maker, runs on the phone and plugs into keyboards such as FUTO Keyboard or HeliBoard; limited by Android only, no iPhone, Gboard and Samsung Keyboard not supported, the maker saying development has shifted to FUTO Keyboard, a privacy policy dated 2024, a source-available licence with non-commercial limits, and no hands-on testing by PromptQuorum.',
  lastVerifiedDate: '2026-12-24',
}
