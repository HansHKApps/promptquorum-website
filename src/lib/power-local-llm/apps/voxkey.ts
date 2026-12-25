// Local AI App Directory — VoxKey by rodrigouroz (layer: free push-to-talk dictation for Apple Silicon Macs)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: voxkey.rodrigouroz.com, github.com/rodrigouroz/VoxKey (README, LICENSE, SECURITY.md,
// THIRD_PARTY_NOTICES.md, licenses/grammar/TERMS.md, docs/release/0.7.1.md) and the GitHub API.
// HQ: no privacy policy, imprint or other page names a country -> no flag.
// Last upstream update: 2026-10-08 (newest commit on main, a release build-script fix; latest release v0.7.1 is 2026-09-22) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voxkey',
  name: 'VoxKey',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // README + website: speech recognition and optional cleanup run on the Mac; network only for model downloads and update checks
  platforms: ['mac'], // Apple Silicon, macOS 26 or later
  worksWith: null,
  engine: 'builtin', // WhisperKit in the app; optional S1-mini via directly linked llama.cpp
  license: 'MIT', // source code only; model assets have their own terms (the optional GECToR grammar model is noncommercial)
  price: 'free',
  hardware: null,
  stars: 4,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'voxkey.rodrigouroz.com',
  storeLinks: {
    web: 'https://voxkey.rodrigouroz.com',
    github: 'https://github.com/rodrigouroz/VoxKey',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.7.1 asset VoxKey-v0.7.1-arm64.dmg; README: open the DMG and drag into Applications, Developer ID signed and notarized; checked 2026-12-25',
  tagline: {
    en: 'Free, open-source push-to-talk dictation for Apple Silicon Macs that transcribes on the device',
    de: 'Kostenloses, quelloffenes Push-to-talk-Diktat für Macs mit Apple Silicon, das auf dem Gerät transkribiert',
    fr: 'Dictée push-to-talk gratuite et open source pour Mac Apple Silicon, avec transcription sur l’appareil',
    ja: '端末上で文字起こしする、Apple Silicon Mac向けの無料・オープンソース音声入力アプリ',
    zh: '面向 Apple Silicon Mac 的免费开源按键听写工具，在本机完成转写',
    es: 'Dictado push-to-talk gratuito y de código abierto para Mac con Apple Silicon, que transcribe en el equipo',
    pt: 'Ditado push-to-talk gratuito e de código aberto para Macs com Apple Silicon, com transcrição no próprio aparelho',
    ar: 'إملاء «اضغط وتحدث» مجاني ومفتوح المصدر لأجهزة Mac بمعالج Apple Silicon، يفرّغ الكلام على الجهاز',
    ko: '기기에서 음성을 전사하는 Apple Silicon Mac용 무료 오픈소스 푸시투토크 받아쓰기',
  },
  reviewSlug: 'voxkey-review',
  pqReview: { date: '2026-12-25', version: '0.7.1', versionSourceUrl: 'https://github.com/rodrigouroz/VoxKey/releases/tag/v0.7.1' },
  // Comparison (speech-to-text): website/README — text preview appears while you speak. Language count, speaker labels,
  // CPU-only use and a local API server are not stated, so those keys are omitted.
  compare: { realtime: true },
  verdict: 'Best for Apple Silicon users on macOS 26 who want free open-source dictation; limited by English-only optional cleanup with a noncommercial grammar model and a young, pre-1.0 project.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-08', // newest commit on main (GitHub API); latest release v0.7.1 2026-09-22
  lastUpstreamUpdateSource: 'https://github.com/rodrigouroz/VoxKey/commits/main',
}
