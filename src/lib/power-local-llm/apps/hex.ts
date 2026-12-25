// Local AI App Directory — Hex by Anomaly (layer: local voice dictation / meeting transcription)
// Added 2026-12-25 (batch intake). No maker outreach; no founder badge.
// Facts read 2026-12-25 from anoma.ly/hex (+ llms.txt, llms-full.txt, platform pages, changelog), anoma.ly/terms and
// github.com/anomalyco/hex (README, SECURITY.md, releases, commits). Not tested by PromptQuorum.
// Last upstream update: commits on `dev` 2026-12-25; latest stable release v3.9.1 2026-12-19 -> not stale.
// HQ: anoma.ly/terms gives Anomaly Innovations, Inc., San Francisco, CA, United States.
// Name collision: other products are also called Hex; this entry is anomalyco/hex only.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hex',
  name: 'Hex',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop', 'mobile', 'cli'],
  exposesApi: false, // authenticated local transcription API only, not OpenAI/Ollama-compatible
  locality: 'local', // speech recognition on device; optional OpenCode rewrite / Remote Dictation lab can send data out
  platforms: ['mac', 'win', 'linux', 'ios', 'android'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // Windows/Linux pages: GPU via Vulkan or CPU; Mac needs Apple silicon
  stars: 11856,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'anoma.ly/hex',
  storeLinks: {
    web: 'https://anoma.ly/hex/',
    github: 'https://github.com/anomalyco/hex',
  },
  installEffort: 'installer',
  installEvidence: 'v3.9.1 release assets hex-3.9.1-macos-arm64.dmg, hex-setup-3.9.1-windows-x64.exe/-arm64.exe, .deb/.rpm; anoma.ly/hex lists an App Store build and an Android APK; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://anoma.ly/terms',
  tagline: {
    en: 'Free, MIT-licensed push-to-talk dictation that transcribes on your device, with optional meeting transcripts',
    de: 'Kostenloses Push-to-Talk-Diktieren unter MIT-Lizenz, das auf dem Gerät transkribiert, optional mit Meeting-Transkripten',
    fr: 'Dictée gratuite sous licence MIT qui transcrit sur l’appareil, avec transcriptions de réunions en option',
    es: 'Dictado gratuito con licencia MIT que transcribe en el dispositivo, con transcripción de reuniones opcional',
    pt: 'Ditado gratuito com licença MIT que transcreve no aparelho, com transcrição de reuniões opcional',
    ja: '端末上で文字起こしする、無料・MITライセンスの音声入力アプリ。会議の文字起こしにも対応',
    zh: '在本机转写的免费听写工具，采用 MIT 许可证，可选会议转写',
    ar: 'إملاء مجاني برخصة MIT ينسخ الكلام على جهازك، مع نسخ اختياري للاجتماعات',
    ko: '기기에서 받아쓰는 MIT 라이선스 무료 음성 입력 앱, 회의 전사 선택 가능',
  },
  reviewSlug: 'hex-review',
  pqReview: { date: '2026-12-25', version: '3.9.1', versionSourceUrl: 'https://github.com/anomalyco/hex/releases/tag/v3.9.1' },
  // speech-to-text segment: realtime = default English model writes while you talk (README); CPU use per Windows/Linux pages;
  // local API per README. speakerLabels omitted (diarization is a Labs trial).
  compare: { realtime: true, cpuUsable: true, apiServer: true },
  verdict: 'Best for people who want free local dictation across Mac, Windows, Linux and phones with optional scripting; limited by scripts that run unsandboxed, extras that can send text or audio to other services, and accuracy and speed PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // latest commit on dev; v3.9.1 released 2026-12-19
  lastUpstreamUpdateSource: 'https://github.com/anomalyco/hex/commits/dev',
}
