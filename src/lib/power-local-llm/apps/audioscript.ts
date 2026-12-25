// Local AI App Directory — AudioScript: offline live subtitles and meeting transcription (layer: desktop speech-to-text app)
// Added 2026-12-25. Facts verified 2026-12-25 against audioscript.looplooptech.com (page, FAQ, llms.txt) and the GitHub repo
// niyongsheng/AudioScript (README, MIT licence, Releases, commits, issue #17). Release v0.8.0 2026-12-18; newest default-branch
// commit 2026-12-21. Not built for cheating or covert recording: visible overlay and a user-started session, no hide-from-screen-share
// feature documented. HQ: no privacy policy or impressum names a country, so no flag. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'audioscript',
  name: 'AudioScript',
  categories: ['speech-to-text', 'meeting-notes', 'subtitles-dubbing'],
  interfaces: ['desktop'],
  locality: 'local', // README: recognition, translation and speaker separation on device; network for model downloads, updates, opt-out analytics and crash reports
  platforms: ['mac', 'win', 'linux'], // macOS 14.2+ Apple Silicon only, Windows 10+ x64, Ubuntu 24 x64
  worksWith: ['sherpa-onnx', 'CTranslate2', 'OPUS-MT'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 541, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'audioscript.looplooptech.com',
  storeLinks: {
    web: 'https://audioscript.looplooptech.com',
    github: 'https://github.com/niyongsheng/AudioScript',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.8.0 (2026-12-18) checked 2026-12-25: AudioScript_0.8.0_aarch64.dmg/.pkg, _x64-setup.exe, _x64_en-US.msi, _amd64.deb, _amd64.AppImage; installers unsigned per the official FAQ',
  tagline: {
    en: 'Free MIT desktop app that shows live bilingual subtitles for system audio, app audio or your microphone, with on-device recognition and translation',
    de: 'Kostenlose MIT-Desktop-App mit zweisprachigen Live-Untertiteln für Systemton, App-Ton oder Mikrofon; Erkennung und Übersetzung laufen auf dem Gerät',
    fr: 'Application de bureau MIT gratuite qui affiche des sous-titres bilingues en direct pour le son du système, d’une application ou du micro, traités sur l’appareil',
    ja: 'システム音声・アプリ音声・マイクに二言語のライブ字幕を表示する、端末内処理のMITライセンス無料デスクトップアプリ',
    zh: '免费的 MIT 桌面应用，为系统声音、应用声音或麦克风显示双语实时字幕，识别与翻译在本机完成',
    es: 'App de escritorio MIT gratuita con subtítulos bilingües en vivo para el audio del sistema, de una app o del micrófono, procesados en el equipo',
    pt: 'App de desktop MIT gratuito com legendas bilíngues ao vivo do áudio do sistema, de um app ou do microfone, processadas no aparelho',
    ar: 'تطبيق مكتبي مجاني بترخيص MIT يعرض ترجمة فورية بلغتين لصوت النظام أو التطبيقات أو الميكروفون مع معالجة على الجهاز',
    ko: '시스템 소리, 앱 소리, 마이크에 두 언어 실시간 자막을 표시하며 인식과 번역을 기기에서 처리하는 MIT 무료 데스크톱 앱',
  },
  compare: { languages: 29, realtime: true, speakerLabels: true, cpuUsable: true }, // site/README 2026-12-25: "29+ languages", streaming subtitles, offline voice separation after a meeting, maker latency measured on CPU
  reviewSlug: 'audioscript-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.8.0',
    versionSourceUrl: 'https://github.com/niyongsheng/AudioScript/releases/latest',
  },
  verdict: 'Best for people who want free live bilingual subtitles that the project says are processed on their own computer, especially between Chinese and English; limited by unsigned installers, optional downloads for other languages, opt-out analytics and quality claims PromptQuorum did not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/niyongsheng/AudioScript/commits/main',
}
