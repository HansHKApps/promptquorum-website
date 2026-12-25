// Local AI App Directory — SpeechPulse (layer: desktop voice typing and transcription)
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: speechpulse-review. No maker outreach, no founder badge.
// Facts read 2026-12-25: speechpulse.com home, /updates/, /download/, /buy/, /help/, /refunds/, /privacy/, /terms/.
// Latest entries on /updates/: 10.24.1 macOS 2026-11-28, Windows 2026-11-16. Price $99+tax per platform, $159+tax bundle, one time.
// LOCALITY = local: offline speech recognition on the computer; optional cloud speech and LLM APIs.
// HQ: AVBEAM address in Sri Lanka in the footer of the privacy policy page; no impressum page.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'speechpulse',
  name: 'SpeechPulse',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: ['Whisper', 'Parakeet'],
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // CPU works; maker recommends an NVIDIA GPU for medium/large models (min 4 GB VRAM for large)
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'speechpulse.com',
  storeLinks: {
    web: 'https://speechpulse.com',
  },
  installEffort: 'installer',
  installEvidence: 'speechpulse.com/download/ offers Windows and macOS installers, version 10.24.1, with a 30-day free trial',
  hqCountry: 'LK',
  hqCountrySource: 'https://speechpulse.com/privacy/',
  tagline: {
    en: 'Voice typing and file transcription for Windows and Apple Silicon Macs with Whisper on your computer; one-time purchase',
    de: 'Spracheingabe und Dateitranskription für Windows und Apple-Silicon-Macs mit Whisper auf dem eigenen Rechner; Einmalkauf',
    fr: 'Saisie vocale et transcription de fichiers sur Windows et Mac Apple Silicon avec Whisper en local ; achat unique',
    ja: 'Whisperを端末内で使うWindowsとApple Silicon Mac向けの音声入力・文字起こし。買い切り',
    zh: '在本机用 Whisper 进行语音输入和文件转写的 Windows 与 Apple Silicon Mac 软件，一次性购买',
    es: 'Dictado y transcripción de archivos en Windows y Mac con Apple Silicon usando Whisper en tu equipo; pago único',
    pt: 'Digitação por voz e transcrição de arquivos no Windows e em Macs Apple Silicon com Whisper no computador; compra única',
    ar: 'كتابة بالصوت وتفريغ ملفات على Windows وأجهزة Mac بمعالجات Apple Silicon بنماذج Whisper على جهازك، بشراء لمرة واحدة',
    ko: 'Whisper를 내 컴퓨터에서 쓰는 Windows·Apple Silicon Mac용 음성 입력과 파일 받아쓰기. 일회 구매',
  },
  reviewSlug: 'speechpulse-review',
  pqReview: {
    date: '2026-12-25',
    version: '10.24.1',
    versionSourceUrl: 'https://speechpulse.com/updates/',
  },
  compare: { languages: 99, realtime: true, speakerLabels: true, cpuUsable: true },
  verdict: 'Best for Windows or Apple Silicon Mac users who want one-time-purchase voice typing with offline recognition; limited by closed source, no refunds and an NVIDIA GPU being advisable for large models.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-28',
  lastUpstreamUpdateSource: 'https://speechpulse.com/updates/',
}
