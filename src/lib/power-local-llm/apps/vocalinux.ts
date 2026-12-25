// Local AI App Directory — Vocalinux: offline-capable voice dictation for Linux (layer: desktop dictation app)
// Added 2026-12-25. Facts verified 2026-12-25 against vocalinux.com (home, /privacy; /terms and /imprint are 404), the GitHub repo
// VocaHQ/vocalinux (README, AGPL-3.0, Releases incl. v0.19.0 notes, commits). Release v0.19.0 published 2026-12-03; newest code merge
// 2026-12-20 (nightlies are prereleases and not counted as the version). No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vocalinux',
  name: 'Vocalinux',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // privacy page: local engines by default; optional Remote API only to a server the user configures
  platforms: ['linux'],
  worksWith: ['whisper.cpp', 'Whisper', 'Faster Whisper', 'VOSK', 'Parakeet'],
  engine: 'builtin',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1091, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'vocalinux.com',
  storeLinks: {
    github: 'https://github.com/VocaHQ/vocalinux',
    web: 'https://vocalinux.com',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.19.0 (2026-12-03) checked 2026-12-25: .AppImage, .deb, .rpm, .flatpak (x86_64, aarch64) and .snap (amd64) assets; vocalinux.com also offers an install script and AUR',
  tagline: {
    en: 'Free AGPL voice dictation for Linux that types into the focused window with local whisper.cpp, VOSK or Parakeet engines on X11 and Wayland',
    de: 'Kostenlose AGPL-Spracheingabe für Linux, die mit lokalen Engines wie whisper.cpp, VOSK oder Parakeet unter X11 und Wayland ins aktive Fenster tippt',
    fr: 'Dictée vocale AGPL gratuite pour Linux qui écrit dans la fenêtre active avec des moteurs locaux whisper.cpp, VOSK ou Parakeet, sous X11 et Wayland',
    ja: 'whisper.cpp、VOSK、Parakeetのローカルエンジンで、X11やWaylandのアクティブウィンドウに入力する無料のAGPL Linux音声入力',
    zh: '免费的 AGPL Linux 语音听写工具，用本地 whisper.cpp、VOSK 或 Parakeet 引擎在 X11 和 Wayland 下向当前窗口输入',
    es: 'Dictado por voz AGPL gratuito para Linux que escribe en la ventana activa con motores locales whisper.cpp, VOSK o Parakeet en X11 y Wayland',
    pt: 'Ditado por voz AGPL gratuito para Linux que digita na janela ativa com motores locais whisper.cpp, VOSK ou Parakeet no X11 e Wayland',
    ar: 'إملاء صوتي مجاني بترخيص AGPL لنظام Linux يكتب في النافذة النشطة بمحركات محلية مثل whisper.cpp وVOSK وParakeet على X11 وWayland',
    ko: 'whisper.cpp, VOSK, Parakeet 로컬 엔진으로 X11·Wayland의 활성 창에 입력하는 무료 AGPL Linux 음성 받아쓰기',
  },
  compare: { cpuUsable: true }, // README: VOSK for low RAM, Parakeet and Faster Whisper on CPU; read 2026-12-25
  reviewSlug: 'vocalinux-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.19.0',
    versionSourceUrl: 'https://github.com/VocaHQ/vocalinux/releases/latest',
  },
  verdict: 'Best for Linux users who want a free graphical dictation app with several local engines; limited to Linux, with CPU-only distro packages, a lagging Snap channel and a telemetry default in releases before 0.19.0 per the release notes.',
  hqCountry: 'US', // VocaHQ GitHub organisation profile states "United States of America"
  hqCountrySource: 'https://github.com/VocaHQ',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20', // newest substantive commits on main (release v0.19.0 2026-12-03)
  lastUpstreamUpdateSource: 'https://github.com/VocaHQ/vocalinux/commits/main',
}
