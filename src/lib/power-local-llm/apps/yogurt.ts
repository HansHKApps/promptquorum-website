// Local AI App Directory — Yogurt by Frigade (layer: meeting notetaker)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Facts read 2026-12-25: yogurt.so (/, /privacy updated 2026-12-14, /terms, /security), GitHub README, releases API
// (v0.3.125, 2026-12-25, assets dmg/exe/AppImage). HQ: privacy policy and terms give Frigade, Inc., San Francisco (no impressum page).
// iOS app is a TestFlight beta (iOS 18+); desktop is Apple Silicon mac, 64-bit Windows, 64-bit Linux.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'yogurt',
  name: 'Yogurt',
  categories: ['meeting-notes', 'speech-to-text', 'dictation'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local', // privacy policy: recording, transcription, summaries and Ask run on device; share links are optional encrypted uploads
  platforms: ['mac', 'win', 'linux', 'ios'],
  worksWith: ['Whisper', 'Parakeet'],
  engine: 'builtin', // whisper.cpp and llama.cpp with downloaded models (README)
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // README: at least 8 GB; no graphics card needed
  stars: 5348, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'yogurt.so',
  storeLinks: {
    web: 'https://yogurt.so',
    github: 'https://github.com/FrigadeHQ/yogurt',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.3.125 assets Yogurt-mac-arm64.dmg, Yogurt-windows-x64-setup.exe, Yogurt-linux-x86_64-setup.AppImage (GitHub releases, 2026-12-25)',
  installOn: ['mac', 'win', 'linux'], // iOS is a TestFlight beta
  hqCountry: 'US',
  hqCountrySource: 'https://yogurt.so/privacy',
  tagline: {
    en: 'Free, open-source meeting notes that record without a bot and transcribe and summarize on your own computer',
    de: 'Kostenlose Open-Source-Besprechungsnotizen, die ohne Bot aufzeichnen und auf dem eigenen Rechner transkribieren und zusammenfassen',
    fr: 'Notes de réunion gratuites et open source, sans bot, avec transcription et résumés sur votre ordinateur',
    ja: 'ボット不要で録音し、文字起こしと要約を自分のPCで行う無料のオープンソース会議メモ',
    zh: '免费开源的会议笔记：无需机器人录音，在本机完成转写与总结',
    es: 'Notas de reuniones gratuitas y de código abierto que graban sin bot y transcriben y resumen en tu ordenador',
    pt: 'Notas de reunião gratuitas e de código aberto, sem bot, com transcrição e resumos no seu computador',
    ar: 'ملاحظات اجتماعات مجانية مفتوحة المصدر تسجّل دون روبوت وتنسخ وتلخّص على حاسوبك',
    ko: '봇 없이 녹음하고 내 컴퓨터에서 전사·요약하는 무료 오픈소스 회의 노트',
  },
  reviewSlug: 'yogurt-review',
  pqReview: { version: '0.3.125', date: '2026-12-25', versionSourceUrl: 'https://github.com/FrigadeHQ/yogurt/releases' },
  // Comparison attributes from the README on 2026-12-25; a missing key = not stated there, never false.
  compare: { languages: 99, realtime: true, speakerLabels: true, cpuUsable: true },
  verdict: 'Best for people who want free meeting notes processed on their own computer; watch the optional AI-app access, which has no per-app password, and note that transcription quality was not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // last push 2027-01-01T04:42Z (latest release v0.3.128, 2026-12-29), GitHub API read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/FrigadeHQ/yogurt/releases',
}
