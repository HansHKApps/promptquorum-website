// Local AI App Directory — AudioBud (layer: Windows push-to-talk dictation, speech-to-text; detached fork of Handy)
// Added 2026-12-25. Facts read 2026-12-25 from audiobud.amditis.tech (+ privacy, terms, roadmap), github.com/jamditis/audiobud
// (README, LICENSE, SYSTEM_REQUIREMENTS.md, platform-support.md, release v0.6.5 assets, issue #357) and the Microsoft Store manifest
// (package XPFF8HFMD98GND: version 0.4.4, publisher Joe Amditis). No maker outreach; no founder badge. No hands-on testing.
// Platforms: Windows only. The site/README describe an Apple Silicon macOS release candidate, but no DMG is published (issue #357).
// HQ US: the README states the maintainer's code-signing subject (L=Bloomfield, S=nj, C=US); privacy policy and terms name no country; no impressum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'audiobud',
  name: 'AudioBud',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // privacy policy: audio/transcripts stay on the device; optional post-processing (off by default) can call cloud providers
  platforms: ['win'],
  worksWith: ['Whisper', 'Parakeet', 'Ollama'], // Ollama: default base URL of the custom post-processing endpoint in settings.rs
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // SYSTEM_REQUIREMENTS.md: 4 GB minimum, acceleration none (CPU) works
  stars: 6, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'audiobud.amditis.tech',
  storeLinks: {
    github: 'https://github.com/jamditis/audiobud',
    web: 'https://audiobud.amditis.tech',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.6.5 (2026-10-22): AudioBud_0.6.5_x64-setup.exe, x64_en-US.msi, portable-webview-setup.exe; Microsoft Store listing (0.4.4); checked 2026-12-25',
  tagline: {
    en: 'Free, MIT-licensed Windows dictation app that transcribes your speech on the PC and types it into the active window; a fork of Handy',
    de: 'Kostenlose Windows-Diktier-App unter MIT-Lizenz, die Sprache auf dem PC transkribiert und ins aktive Fenster schreibt; ein Fork von Handy',
    fr: 'Application de dictée Windows gratuite sous licence MIT qui transcrit la voix sur le PC et la saisit dans la fenêtre active ; un fork de Handy',
    es: 'App de dictado para Windows, gratuita y con licencia MIT, que transcribe en el PC y escribe en la ventana activa; un fork de Handy',
    pt: 'App de ditado para Windows, gratuito e sob licença MIT, que transcreve no PC e digita na janela ativa; um fork do Handy',
    ja: 'PC上で音声を文字起こしし、手前のウィンドウに入力する、MITライセンスの無料Windows音声入力アプリ（Handyのフォーク）',
    zh: '采用 MIT 许可证的免费 Windows 听写应用，在电脑上转写语音并输入到当前窗口；Handy 的分支',
    ar: 'تطبيق إملاء مجاني لويندوز برخصة MIT يفرّغ الكلام على الحاسوب ويكتبه في النافذة النشطة؛ تفرّع من Handy',
    ko: 'PC에서 음성을 받아써 현재 창에 입력하는 MIT 라이선스의 무료 Windows 받아쓰기 앱 (Handy의 포크)',
  },
  compare: { cpuUsable: true }, // SYSTEM_REQUIREMENTS.md: CPU-only works but is slower; other attributes not stated, read 2026-12-25
  reviewSlug: 'audiobud-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.6.5',
    versionSourceUrl: 'https://github.com/jamditis/audiobud/releases/latest',
  },
  verdict: 'Best for Windows users who want free push-to-talk dictation with transcription on their own PC and a signed installer; limited by no published Mac download, no Linux support, a Microsoft Store package that is older than the GitHub release, and accuracy and speed PromptQuorum did not test.',
  hqCountry: 'US',
  hqCountrySource: 'https://github.com/jamditis/audiobud#verify-your-download',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-22', // release v0.6.5; later main commits are CI/dependency only
  lastUpstreamUpdateSource: 'https://github.com/jamditis/audiobud/releases/tag/v0.6.5',
}
