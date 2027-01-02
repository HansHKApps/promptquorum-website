// Local AI App Directory — Shotcut by Meltytech (layer: desktop video editor with local speech-to-text and text-to-speech)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Sources (read 2026-12-25): shotcut.org (download page "Current Version: 26.11.15", features, FAQ, release notes, blog),
// github.com/mltframework/shotcut (GPL-3.0, release v26.11.15 of 2026-11-16, commits on master up to 2026-12-22),
// forum.shotcut.org/tos (MeltyTech, LLC; California law), Microsoft Store 9PLNFFL3P6LR (paid copy by Meltytech with free trial;
// the download from shotcut.org is free). Speech to Text uses whisper.cpp; Text to Speech needs a separate Docker image.
// Last upstream update: 2026-12-22 (commit on master) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'shotcut',
  name: 'Shotcut',
  categories: ['video-editing'],
  interfaces: ['desktop'],
  locality: 'local', // editing, whisper.cpp speech-to-text and the Docker-based text-to-speech run on the computer; downloads for models and updates
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Whisper', 'Kokoro'],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'free', // free download on shotcut.org; an optional paid Microsoft Store copy exists
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // shotcut.org FAQ: 4 GB for SD/HD work, more for 4K
  stars: 16130,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'image'],
  url: 'www.shotcut.org',
  storeLinks: {
    web: 'https://www.shotcut.org',
    github: 'https://github.com/mltframework/shotcut',
  },
  installEffort: 'installer',
  installEvidence: 'shotcut.org/download offers a Windows .exe installer, a macOS .dmg and a Linux AppImage for version 26.11.15; checked 2026-12-25 (files not downloaded)',
  installOn: ['win', 'mac', 'linux'],
  tagline: {
    en: 'Free open-source video editor for Windows, macOS and Linux with speech-to-text that runs on your computer',
    de: 'Kostenloser Open-Source-Videoeditor für Windows, macOS und Linux mit Spracherkennung auf dem eigenen Rechner',
    fr: 'Éditeur vidéo gratuit et open source pour Windows, macOS et Linux, avec transcription vocale sur votre ordinateur',
    es: 'Editor de vídeo gratuito y de código abierto para Windows, macOS y Linux, con transcripción de voz en tu equipo',
    pt: 'Editor de vídeo gratuito e de código aberto para Windows, macOS e Linux, com transcrição de fala no seu computador',
    ja: '音声の文字起こしを自分のPCで実行できる、Windows・macOS・Linux向けの無料オープンソース動画編集ソフト',
    zh: '免费开源视频编辑器，支持 Windows、macOS 和 Linux，语音转文字在本机运行',
    ar: 'محرر فيديو مجاني ومفتوح المصدر لأنظمة Windows وmacOS وLinux مع تحويل الكلام إلى نص على جهازك',
    ko: '음성 인식 자막을 내 컴퓨터에서 처리하는 Windows·macOS·Linux용 무료 오픈소스 동영상 편집기',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://forum.shotcut.org/tos', // MeltyTech, LLC runs the forum; California law and San Francisco courts
  reviewSlug: 'shotcut-review',
  pqReview: { date: '2027-01-01', version: '26.11.15', versionSourceUrl: 'https://www.shotcut.org/download/' },
  compare: { timeline: true, captions: true, voiceover: true, batch: true },
  verdict: 'Best for people who want a free, open-source desktop editor with automatic subtitles generated on their own computer; limited by a text-to-speech feature that needs Docker and a large separate image, and by speed and quality PromptQuorum has not tested.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31', // GitHub API read 2027-01-01: last commit on master 2026-12-31T18:34Z; latest release v26.11.15 published 2026-11-16
  lastUpstreamUpdateSource: 'https://github.com/mltframework/shotcut/commits/master',
}
