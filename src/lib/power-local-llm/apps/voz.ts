// Local AI App Directory — Voz (layer: stt; on-device speech-recognition SDK + model weights by Desert Ant Labs, also callable from the Desert Ant CLI `da voz`).
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: voz-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: huggingface.co/desert-ant-labs/voz (model card: 25 languages, licence "other: desert-ant-labs-source-available", weights v0.7.0,
// last modified 2026-12-20), github.com/Desert-Ant-Labs/desert-ant-core (README, docs/models/voz.md, docs/setup.md, GitHub API: release v7.0.3 of 2026-12-20,
// last push 2026-12-20, licence NOASSERTION = custom source-available), github.com/Desert-Ant-Labs/desert-ant-cli (README: `da voz talk.mp4 -t`; release v1.1.8 of 2026-12-22),
// desertant.com (maker site), license.desertant.com and /terms (free tier "100,000 monthly licenses", Production Use needs an API key, License Check data, Dutch law, Amsterdam courts),
// desertant.com/privacy (controller Desert Ant Labs B.V., registered seat Amsterdam, the Netherlands; supervisory authority Autoriteit Persoonsgegevens).
// WHAT: a developer SDK (Swift, Kotlin, JavaScript) plus compressed NVIDIA Parakeet TDT 0.6B v3 weights; not a consumer app. Users without code can use the CLI (`da voz`).
// LOCALITY = local: model downloaded on first use (Hugging Face and Desert Ant servers), transcription on device; a licence check sends an install ID, app ID, model and SDK versions, platform and API key, "never inputs, outputs or users' content" (terms section 8).
// HQ FLAG NL: privacy policy names the controller Desert Ant Labs B.V. with registered seat Amsterdam, the Netherlands.
// Stale-project warning is OFF (release 2026-12-20).
// compare (verified 2026-12-22 against docs/models/voz.md): languages 25 ("Voz supports 25 languages"); cpuUsable true ("On Android, Linux and Windows, Voz runs on the CPU, or on a GPU that passed the accuracy bar").
// Not set on purpose: realtime (batch window-by-window plus a "Live sessions" API, not verified), speakerLabels (separate model "Who"), apiServer (SDK, no server for Voz verified).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voz',
  name: 'Voz',
  categories: ['speech-to-text', 'sdks-libraries'],
  interfaces: ['library', 'cli'], // Swift/Kotlin/JavaScript SDK; CLI `da voz` via the separate Desert Ant CLI — READMEs read 2026-12-22
  locality: 'local',
  platforms: ['ios', 'ipados', 'mac', 'android', 'win', 'linux', 'web'], // model card "iOS, macOS, tvOS, visionOS, Android, Linux, Windows, Browser"; iPadOS via "iPhone, iPad, Mac" in docs/models/voz.md
  worksWith: ['NVIDIA Parakeet TDT 0.6B v3', 'Core ML', 'Swift', 'Kotlin', 'JavaScript', 'Desert Ant CLI'],
  engine: 'library',
  license: 'Source-available (Desert Ant Labs licence)',
  price: 'freemium', // free for development and up to 100,000 monthly licenses; above that paid per licence (license.desertant.com/terms section 3)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: false }, // CPU path documented on Android/Linux/Windows; browser needs 1.2 GB free memory, Apple devices use the Neural Engine — docs/models/voz.md read 2026-12-22
  stars: 488, // github.com/Desert-Ant-Labs/desert-ant-core (shared by all Desert Ant models), GitHub API 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'desertant.com',
  storeLinks: [
    { kind: 'web', url: 'https://desertant.com' },
    { kind: 'github', url: 'https://github.com/Desert-Ant-Labs/desert-ant-core' },
  ],
  installEffort: 'terminal-setup', // SDK: Swift Package / Gradle / npm dependency; CLI: `brew install desert-ant-labs/tap/desertant` then `da voz`; no installer app for Voz alone — READMEs read 2026-12-22
  installOn: ['mac', 'linux', 'win'],
  installEvidence: 'Model card and docs/models/voz.md: Swift package, Gradle dependency ai.desertant:voz, npm i @desert-ant-labs/voz; Desert Ant CLI README: brew install desert-ant-labs/tap/desertant or curl/PowerShell install script, then `da voz talk.mp4 -t`. No consumer installer for Voz. Read 2026-12-22.',
  tagline: {
    en: 'On-device speech recognition SDK with word timestamps in 25 European languages for Apple, Android, Windows, Linux and the browser',
    de: 'SDK für Spracherkennung auf dem Gerät mit Wortzeitstempeln in 25 europäischen Sprachen für Apple, Android, Windows, Linux und den Browser',
    fr: 'SDK de reconnaissance vocale sur l’appareil avec horodatage des mots en 25 langues européennes pour Apple, Android, Windows, Linux et le navigateur',
    ja: 'ヨーロッパ系25言語に対応し、単語タイムスタンプを返すオンデバイス音声認識SDK（Apple、Android、Windows、Linux、ブラウザ対応）',
    zh: '设备端语音识别 SDK，支持 25 种欧洲语言并提供词级时间戳，适用于 Apple、Android、Windows、Linux 和浏览器',
    es: 'SDK de reconocimiento de voz en el dispositivo con marcas de tiempo por palabra en 25 idiomas europeos para Apple, Android, Windows, Linux y el navegador',
    pt: 'SDK de reconhecimento de voz no dispositivo com marcas de tempo por palavra em 25 idiomas europeus para Apple, Android, Windows, Linux e navegador',
    ar: 'حزمة SDK للتعرّف على الكلام على الجهاز مع طوابع زمنية للكلمات بـ 25 لغة أوروبية لأجهزة Apple وAndroid وWindows وLinux والمتصفح',
    ko: 'Apple, Android, Windows, Linux, 브라우저에서 쓸 수 있는, 25개 유럽 언어와 단어 타임스탬프를 지원하는 온디바이스 음성 인식 SDK',
  },
  hqCountry: 'NL',
  hqCountrySource: 'https://desertant.com/privacy',
  reviewSlug: 'voz-review',
  pqReview: { date: '2026-12-22', version: '7.0.3', versionSourceUrl: 'https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.0.3' },
  // Comparison attributes: each value verified against docs/models/voz.md on 2026-12-22; a missing key = not stated there, never false.
  compare: { languages: 25, cpuUsable: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-20', // GitHub API: release v7.0.3 published 2026-12-20, last push 2026-12-20 (same day), read 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/Desert-Ant-Labs/desert-ant-core/releases/tag/v7.0.3',
}
