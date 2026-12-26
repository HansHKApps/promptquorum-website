// Local AI App Directory — DeLive: desktop transcription workspace for system audio (layer: desktop speech-to-text app)
// Added 2026-12-25. Facts verified 2026-12-25 against delive.me, docs.delive.me (providers, getting started, data, security) and the
// GitHub repo XimilalaXiang/DeLive (README, Apache-2.0, Releases, commits, issue #12). Stable release v2.3.1 2026-12-15;
// v2.4.0-beta.4 (prerelease) 2026-12-16. Not built for cheating or covert recording: visible captions and a user-started recording.
// HQ: no privacy policy or impressum (delive.me/privacy only returns the landing page), so no flag. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'delive',
  name: 'DeLive',
  categories: ['speech-to-text', 'meeting-notes'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local engines: whisper.cpp, FunASR/SenseVoice, OpenAI-compatible; 11 further backends are cloud services
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['whisper.cpp', 'FunASR', 'SenseVoice', 'OpenAI-compatible APIs', 'MCP'],
  engine: 'both',
  license: 'Apache-2.0',
  price: 'free', // app is free; cloud providers bill their own accounts
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 263, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'delive.me',
  storeLinks: {
    web: 'https://delive.me',
    github: 'https://github.com/XimilalaXiang/DeLive',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v2.3.1 (2026-12-15) checked 2026-12-25: DeLive-2.3.1-x64.exe, -portable.exe, -mac-arm64.dmg, -mac-x64.dmg, -linux-x86_64.AppImage, -linux-amd64.deb; macOS builds unsigned per the release notes',
  tagline: {
    en: 'Free Apache-2.0 desktop app that transcribes system audio and files with cloud or local speech engines and reviews the text with AI',
    de: 'Kostenlose Desktop-App unter Apache-2.0, die Systemton und Dateien mit Cloud- oder lokalen Sprach-Engines transkribiert und den Text mit KI auswertet',
    fr: 'Application de bureau gratuite Apache-2.0 qui transcrit le son du système et des fichiers avec des moteurs cloud ou locaux et analyse le texte avec l’IA',
    ja: 'システム音声とファイルをクラウドまたはローカルの認識エンジンで文字起こしし、AIで見直せるApache-2.0の無料デスクトップアプリ',
    zh: '免费的 Apache-2.0 桌面应用，用云端或本地语音引擎转写系统声音和文件，并用 AI 整理文字',
    es: 'App de escritorio gratuita Apache-2.0 que transcribe audio del sistema y archivos con motores en la nube o locales y revisa el texto con IA',
    pt: 'App de desktop gratuito Apache-2.0 que transcreve áudio do sistema e arquivos com motores na nuvem ou locais e revisa o texto com IA',
    ar: 'تطبيق مكتبي مجاني بترخيص Apache-2.0 يفرّغ صوت النظام والملفات بمحركات سحابية أو محلية ويراجع النص بالذكاء الاصطناعي',
    ko: '시스템 소리와 파일을 클라우드 또는 로컬 음성 엔진으로 받아쓰고 AI로 검토하는 Apache-2.0 무료 데스크톱 앱',
  },
  compare: {  }, // speaker labels and live streaming depend on cloud providers, so left unstated; apiServer is a transcript API, not a transcription API
  reviewSlug: 'delive-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.3.1',
    versionSourceUrl: 'https://github.com/XimilalaXiang/DeLive/releases',
  },
  verdict: 'Best for people who want capture, captions and AI review of system audio in one app; limited to three non-streaming engines if nothing may leave the computer, with unsigned macOS builds and accuracy PromptQuorum did not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/XimilalaXiang/DeLive/releases',
}
