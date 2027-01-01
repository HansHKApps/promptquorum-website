// Local AI App Directory — TuxTalk: free offline voice dictation for Linux (layer: desktop dictation app)
// Added 2026-12-25. Facts verified 2026-12-26 against tuxtalk.app (home, install, features, privacy, about; robots.txt allows all) and the GitHub repo
// ronb1964/TuxTalk (README, MIT license, release v0.29.0 published 2026-12-22 with asset list and notes, open issues). No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tuxtalk',
  name: 'TuxTalk',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // privacy page: speech model runs on the computer; audio and text never sent anywhere; downloads and update check only
  platforms: ['linux'],
  worksWith: ['Parakeet', 'Whisper'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 85, // GitHub API read 2026-12-26
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'tuxtalk.app',
  storeLinks: {
    github: 'https://github.com/ronb1964/TuxTalk',
    web: 'https://tuxtalk.app',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: GitHub Releases v0.29.0 (2026-12-22) lists an AppImage, a .deb and an .rpm for x86_64; tuxtalk.app also shows a dnf repository and AUR packages',
  tagline: {
    en: 'Free MIT-licensed offline voice dictation for Linux that types into any app with hold-to-talk keys, using local Parakeet or Whisper models on X11 and Wayland',
    de: 'Kostenlose, MIT-lizenzierte Offline-Spracheingabe für Linux, die per Halte-zum-Sprechen-Taste in jede App tippt und lokale Parakeet- oder Whisper-Modelle unter X11 und Wayland nutzt',
    fr: 'Dictée vocale hors ligne gratuite sous licence MIT pour Linux, qui écrit dans n’importe quelle application avec des touches à maintenir et des modèles locaux Parakeet ou Whisper, sous X11 et Wayland',
    ja: 'ホールドして話すキーで任意のアプリに入力する、MITライセンスの無料オフラインLinux音声入力。X11とWaylandでローカルのParakeetまたはWhisperモデルを使用',
    zh: '免费的 MIT 许可离线 Linux 语音听写工具，按住快捷键说话即可输入到任意应用，在 X11 和 Wayland 下使用本地 Parakeet 或 Whisper 模型',
    es: 'Dictado por voz sin conexión, gratuito y con licencia MIT, para Linux: escribe en cualquier app con teclas de mantener para hablar y modelos locales Parakeet o Whisper en X11 y Wayland',
    pt: 'Ditado por voz offline gratuito, com licença MIT, para Linux: digita em qualquer app com teclas de segurar para falar e modelos locais Parakeet ou Whisper no X11 e Wayland',
    ar: 'إملاء صوتي مجاني دون اتصال بترخيص MIT لنظام Linux يكتب في أي تطبيق بمفاتيح الضغط للتحدث ويستخدم نماذج Parakeet أو Whisper المحلية على X11 وWayland',
    ko: '누르고 말하는 키로 모든 앱에 입력하는 MIT 라이선스 무료 오프라인 Linux 음성 받아쓰기, X11·Wayland에서 로컬 Parakeet 또는 Whisper 모델 사용',
  },
  compare: { cpuUsable: true },
  reviewSlug: 'tuxtalk-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.29.0',
    versionSourceUrl: 'https://github.com/ronb1964/TuxTalk/releases/latest',
  },
  verdict: 'Best for Linux users who want free offline dictation with hold-to-talk keys on any desktop; limited to Linux x86_64, needs an admin password once for its keyboard helper, and releases have come about weekly since October.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-27', // test build v0.30.0b1; stable release is v0.29.0 (2026-12-22)
  lastUpstreamUpdateSource: 'https://github.com/ronb1964/TuxTalk/releases/tag/v0.30.0b1',
}
