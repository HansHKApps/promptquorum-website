// Local AI App Directory — Tero Subtitler (layer: free open-source subtitle editor for Windows/macOS/Linux with optional on-device Whisper.cpp / Faster-Whisper transcription; Google Translate and ElevenLabs are online extras).
// Added 2026-12-24 from the owner's request (not hands-on tested). Review: tero-subtitler-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: uruworks.net (official site, named as homepage in the GitHub repo), github.com/URUWorks/TeroSubtitler (README, LICENSE = Mozilla Public License 2.0, GitHub API: not archived,
// 15 open issues, created 2023-04-03), GitHub Releases (1.0.2.3 published 2026-09-18, 1.0.2.2 2026-04-09, 1.0.2.1 2026-04-07, 1.0.2.0 2025-12-21, rolling "nightly" 1.0.2.4 2026-12-22; every release is flagged
// pre-release on GitHub, so releases/latest returns nothing), commit history (human commits by URUWorks on 2026-12-24), handbook.uruworks.net (English/Spanish, one page: Installation, Audio to text, Auto translate,
// Text to speech and dubbing, Settings > Tools), github.com/URUWorks/UW_WhisperCPP (maker's whisper.cpp build repo).
// Notes:
// - Slug is tero-subtitler (the repo and site write "TeroSubtitler" / "Tero Subtitler"; the tile name uses the spaced form).
// - Locality hybrid (label as the maker's pages state): Audio to text uses Whisper.cpp ("Runs on the processor") or Faster-Whisper (NVIDIA GPU), optional helper programs the wizard downloads, plus models downloaded in the app
//   (handbook, Audio to text). Auto translate uses Google Translate and "an Internet connection is required"; Text to speech and Dubbing "use the ElevenLabs voice service" with the user's API key (handbook).
//   No privacy policy, terms or imprint exist on uruworks.net, the README or the handbook, so the maker states no data-handling policy beyond those descriptions.
// - Licence: GitHub API and LICENSE file = MPL-2.0; README badge MPL 2.0; the website says "open source" and "free" without naming the licence. Price: free (website); donations via PayPal, Ko-fi, GitHub Sponsors.
// - Releases: stable assets of 1.0.2.3 = ts1023_win64.exe (installer), ts1023_windows.zip, ts1023_macOS.zip, ts1023_linux_gtk.zip; nightly assets add macOS .pkg, universal and legacy-Intel zips, Linux gtk2/gtk3/qt5/qt6 for x86_64 and aarch64.
// - HQ: no privacy policy, terms, imprint or address names a country. The GitHub account URUWorks lists the location "Uruguay" in its profile, which is not one of the primary pages the owner rule accepts -> flag left unset. Report it.
// Last upstream update: 2026-12-24 (newer of nightly release 2026-12-22 and last push to main 2026-12-24 00:28 UTC; human commits by URUWorks the same day) -> NOT stale (3-month rule). The latest numbered release 1.0.2.3 is from 2026-09-18.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tero-subtitler',
  name: 'Tero Subtitler',
  categories: ['subtitles-dubbing', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // Whisper.cpp / Faster-Whisper transcription runs on the computer per the handbook; auto-translate (Google Translate) and text to speech / dubbing (ElevenLabs) are online
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Whisper', 'whisper.cpp', 'Faster-Whisper', 'FFmpeg', 'mpv', 'yt-dlp', 'Tesseract', 'ElevenLabs'],
  engine: 'external', // the editor itself has no model; the speech engines are separate helper programs and models the wizard or Settings > Tools downloads
  license: 'MPL-2.0',
  price: 'free', // website: "free", one licence for all users; donations optional
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM/VRAM figure stated; Whisper.cpp runs on the processor, Faster-Whisper uses NVIDIA GPUs; models from about 75 MB to 3 GB (handbook)
  stars: 476, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'uruworks.net',
  storeLinks: {
    web: 'https://uruworks.net',
    github: 'https://github.com/URUWorks/TeroSubtitler',
  },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'GitHub release 1.0.2.3 (2026-09-18, flagged pre-release) ships ts1023_win64.exe (Windows installer), ts1023_windows.zip, ts1023_macOS.zip and ts1023_linux_gtk.zip; handbook: Windows installer or portable zip, macOS app to move into Applications, Linux archive to extract and run, with a first-run wizard that downloads the optional helper programs. Checked 2026-12-24.',
  compare: { cpuUsable: true, speakerLabels: true }, // handbook 2026-12-24: Whisper.cpp "Runs on the processor"; "Identify the speakers" needs the Faster-Whisper engine
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/URUWorks/TeroSubtitler/commits/main',
  pqReview: { date: '2026-12-24', version: '1.0.2.3', versionSourceUrl: 'https://github.com/URUWorks/TeroSubtitler/releases' },
  tagline: {
    en: 'Free open-source subtitle editor for Windows, macOS and Linux; per its handbook, the optional Whisper audio-to-text engines run on your computer, while auto-translate and text to speech are online',
    de: 'Kostenloser Open-Source-Untertiteleditor für Windows, macOS und Linux; laut Handbuch laufen die optionalen Whisper-Engines für Audio zu Text auf Ihrem Rechner, Übersetzung und Sprachausgabe online',
    fr: 'Éditeur de sous-titres libre et gratuit pour Windows, macOS et Linux ; selon son manuel, les moteurs Whisper facultatifs de l’audio vers le texte tournent sur votre ordinateur, la traduction et la synthèse vocale en ligne',
    ja: 'Windows・macOS・Linux対応の無料オープンソース字幕エディタ。ハンドブックによると、音声をテキストにするWhisperエンジン（任意）はPC上で動作し、自動翻訳と音声合成はオンライン',
    zh: '适用于 Windows、macOS 和 Linux 的免费开源字幕编辑器；据其手册，可选的 Whisper 语音转文字引擎在你的电脑上运行，自动翻译和文字转语音则在线进行',
    es: 'Editor de subtítulos gratuito y de código abierto para Windows, macOS y Linux; según su manual, los motores Whisper opcionales de audio a texto se ejecutan en tu equipo y la traducción automática y la voz son en línea',
    pt: 'Editor de legendas gratuito e de código aberto para Windows, macOS e Linux; segundo o manual, os motores Whisper opcionais de áudio para texto rodam no seu computador e a tradução automática e a voz são online',
    ar: 'محرّر ترجمات مجاني ومفتوح المصدر لأنظمة Windows وmacOS وLinux؛ وفق دليله تعمل محرّكات Whisper الاختيارية لتحويل الصوت إلى نص على حاسوبك، بينما الترجمة التلقائية وتحويل النص إلى كلام عبر الإنترنت',
    ko: 'Windows, macOS, Linux용 무료 오픈소스 자막 편집기로, 핸드북에 따르면 선택형 Whisper 음성-텍스트 엔진은 내 컴퓨터에서 실행되고 자동 번역과 음성 합성은 온라인으로 처리됩니다',
  },
  reviewSlug: 'tero-subtitler-review',
  verdict: 'Best for subtitlers who want an open-source editor, free according to its website, with timeline, waveform and quality checks plus optional Whisper audio-to-text on their own computer, as the handbook describes; limited by separate engine and model downloads, auto-translate and text to speech that the handbook says are online, releases that GitHub flags as pre-release, no privacy policy and no named company or country that PromptQuorum could find, and transcription quality that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
}
