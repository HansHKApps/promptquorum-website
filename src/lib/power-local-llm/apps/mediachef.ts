// Local AI App Directory — MediaChef: desktop FFmpeg + whisper.cpp converter and transcriber (layer: desktop speech-to-text app)
// Added 2026-12-25. Facts verified 2026-12-25 against mediachef.app and the GitHub repo Kom1sh/mediachef (README, GPL-3.0, Releases,
// commits). v1.0.3 released 2026-12-22. HQ: the maintainer's own site egorprotasov.ru, linked from the project as author, states
// Rostov-on-Don; no privacy policy or impressum exists for the app. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mediachef',
  name: 'MediaChef',
  categories: ['speech-to-text', 'subtitles-dubbing', 'dictation'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'whisper.cpp', 'FFmpeg'],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 5, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'mediachef.app',
  storeLinks: {
    web: 'https://mediachef.app',
    github: 'https://github.com/Kom1sh/mediachef',
  },
  installEffort: 'installer',
  installEvidence: 'mediachef.app and GitHub Releases v1.0.3 (2026-12-22) checked 2026-12-25: macOS Apple Silicon .dmg/.zip, Windows x64 setup.exe, Linux x86_64 AppImage/.deb; unsigned per site and README',
  tagline: {
    en: 'Free GPL-3.0 desktop app that converts video and audio with FFmpeg and creates transcripts and subtitles with Whisper on your computer',
    de: 'Kostenlose Desktop-App unter GPL-3.0, die Video und Audio mit FFmpeg konvertiert und mit Whisper Transkripte und Untertitel auf Ihrem Rechner erstellt',
    fr: 'Application de bureau gratuite GPL-3.0 qui convertit vidéo et audio avec FFmpeg et crée transcriptions et sous-titres avec Whisper sur votre ordinateur',
    ja: 'FFmpegで動画と音声を変換し、Whisperで文字起こしと字幕をパソコン内で作るGPL-3.0の無料デスクトップアプリ',
    zh: '免费的 GPL-3.0 桌面应用，用 FFmpeg 转换音视频，并用 Whisper 在本机生成转写和字幕',
    es: 'App de escritorio gratuita GPL-3.0 que convierte vídeo y audio con FFmpeg y crea transcripciones y subtítulos con Whisper en tu equipo',
    pt: 'App de desktop gratuito GPL-3.0 que converte vídeo e áudio com FFmpeg e cria transcrições e legendas com Whisper no seu computador',
    ar: 'تطبيق مكتبي مجاني بترخيص GPL-3.0 يحوّل الفيديو والصوت بأداة FFmpeg وينشئ النصوص والترجمات بنموذج Whisper على حاسوبك',
    ko: 'FFmpeg로 영상과 음성을 변환하고 Whisper로 내 컴퓨터에서 받아쓰기와 자막을 만드는 GPL-3.0 무료 데스크톱 앱',
  },
  compare: { cpuUsable: true },
  reviewSlug: 'mediachef-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.0.3',
    versionSourceUrl: 'https://github.com/Kom1sh/mediachef/releases/latest',
  },
  verdict: 'Best for people who want common media conversions and local transcripts without FFmpeg commands; a young project with unsigned builds, CPU transcription by default on Windows and accuracy PromptQuorum did not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/Kom1sh/mediachef/releases/latest',
}
