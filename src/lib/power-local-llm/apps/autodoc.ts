// Local AI App Directory — AutoDoc by Duet Display, Inc. (layer: meeting notes app with local transcription and notes)
// Added 2026-12-25 in the app intake batch b21. No maker outreach — independent PromptQuorum entry; no founder badge; not hands-on tested.
// Facts verified 2026-12-25 against: getautodoc.com (home, FAQ, privacy, terms), the DuetDisplay/AutoDoc README, PRIVACY.md, CHANGELOG.md and the
// GitHub release v1.3.6 (published 2026-12-16T15:40:30Z; assets autodoc-1.3.6.dmg, AutoDoc-1.3.6-arm64-mac.zip, autodoc-1.3.6-setup.exe; AGPL-3.0).
// Last upstream update: 2026-12-16 (release v1.3.6 and its commit "AutoDoc 1.3.6 (#117)") -> NOT stale (3-month rule).
// HQ: no company address or country on the privacy, terms or home pages read (the repo footer says "Made by Duet Display, Inc."), so hqCountry is left unset.
// Prices: free; no currency figures.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'autodoc',
  name: 'AutoDoc',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // README + PRIVACY.md: recording, transcription, speaker labels and notes run on-device; network only for model download, updates, optional calendar sync and opt-in analytics
  platforms: ['mac', 'win'], // macOS 14+ on Apple Silicon only; Windows 10+ x64 (README)
  worksWith: ['Ollama', 'Whisper', 'Parakeet'], // README: Ollama runs the notes models; MLX Whisper on Mac, Parakeet TDT 0.6B v3 on Windows
  engine: 'builtin', // AutoDoc downloads and manages its own transcription models and a local Ollama instance
  license: 'AGPL-3.0',
  price: 'free', // site + README: free and open source; FAQ says paid team or enterprise tiers may come later
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // 8 GB minimum, 16 GB+ recommended; GPU optional on Windows (DirectML 4 GB+ VRAM); Apple Silicon required on Mac
  stars: 87, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'getautodoc.com',
  storeLinks: {
    github: 'https://github.com/DuetDisplay/AutoDoc',
    web: 'https://getautodoc.com',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the GitHub release v1.3.6 lists autodoc-1.3.6.dmg (macOS), AutoDoc-1.3.6-arm64-mac.zip and autodoc-1.3.6-setup.exe (Windows); the README install steps are drag to Applications or run the installer, then a one-time model download of about 10 GB (files not downloaded)',
  tagline: {
    en: 'Free open-source meeting notes app for Mac and Windows that records your screen and audio and writes transcripts and notes with local AI on your own computer',
    de: 'Kostenlose Open-Source-App für Meeting-Notizen unter Mac und Windows, die Bildschirm und Ton aufnimmt und Transkripte und Notizen mit lokaler KI auf dem eigenen Rechner erstellt',
    fr: 'Application gratuite et open source de notes de réunion pour Mac et Windows, qui enregistre l’écran et le son et crée transcriptions et notes avec une IA locale sur votre propre ordinateur',
    ja: '画面と音声を録画・録音し、ローカルAIで自分のパソコン上に文字起こしと議事録を作成する、Mac・Windows向けの無料オープンソース議事録アプリ',
    zh: '免费开源的 Mac 和 Windows 会议纪要应用，录制屏幕和音频，并在自己的电脑上用本地 AI 生成文字记录和纪要',
    es: 'App gratuita y de código abierto de notas de reuniones para Mac y Windows que graba la pantalla y el audio y crea transcripciones y notas con IA local en tu propio equipo',
    pt: 'App gratuito e de código aberto de atas de reunião para Mac e Windows que grava a tela e o áudio e cria transcrições e atas com IA local no seu próprio computador',
    ar: 'تطبيق مجاني ومفتوح المصدر لمحاضر الاجتماعات على Mac وWindows، يسجّل الشاشة والصوت وينشئ النصوص المفرَّغة والمحاضر بالذكاء الاصطناعي المحلي على جهازك',
    ko: '화면과 오디오를 녹화하고 내 컴퓨터의 로컬 AI로 전사본과 회의록을 만드는 Mac·Windows용 무료 오픈소스 회의록 앱',
  },
  compare: { languages: 27, cpuUsable: true },
  reviewSlug: 'autodoc-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.3.6',
    versionSourceUrl: 'https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6',
  },
  verdict: 'Best for people who want free, open-source local AI meeting notes on an Apple Silicon Mac or Windows PC and will check the transcript for follow-ups; limited by notes that currently leave out action items, a first download of about 10 GB, English-only use on 8 GB computers and no hands-on testing by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16', // release v1.3.6 published 2026-12-16 (GitHub), read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6',
}
