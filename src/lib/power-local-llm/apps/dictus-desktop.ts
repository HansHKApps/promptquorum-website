// Local AI App Directory — Dictus Desktop by PIVI Solutions (layer: desktop dictation)
// Added 2026-12-25 at the operator's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: github.com/getdictus/dictus-desktop (README, LICENSE, docs/PRIVACY.md, source at tag v0.3.1,
// releases, issues), getdictus.com (home, privacy of 17 Dec 2026, terms) and pivi.solutions/mentions-legales (SARL, Paris).
// Fork of Handy (cjpais/Handy). Last upstream update: 2026-12-18 (merged feature/fix pull requests on main); latest release v0.3.1, 2026-11-19 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dictus-desktop',
  name: 'Dictus Desktop',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // docs/PRIVACY.md: speech recognition on the device; post-processing off by default and can use a chosen cloud provider; update check and model downloads use the network
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'Parakeet', 'Ollama', 'LM Studio'],
  engine: 'builtin', // ships its own speech and llama.cpp runtime; models downloaded in the app
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; GPU recommended for Whisper Medium and larger, Parakeet V3 runs on CPU
  stars: 29, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'getdictus.com',
  storeLinks: {
    web: 'https://getdictus.com',
    github: 'https://github.com/getdictus/dictus-desktop',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.3.1 (2026-11-19) checked 2026-12-25: Dictus_0.3.1_aarch64.dmg, _x64.dmg, _x64-setup.exe, _arm64-setup.exe, .msi, .AppImage, .deb, .rpm; README says the Windows installer is not code-signed',
  hqCountry: 'FR',
  hqCountrySource: 'https://pivi.solutions/mentions-legales',
  tagline: {
    en: 'Free MIT-licensed desktop dictation that transcribes on your computer with Whisper or Parakeet and pastes the text into the app you are using',
    de: 'Kostenlose Diktier-App unter MIT-Lizenz, die mit Whisper oder Parakeet auf Ihrem Rechner transkribiert und den Text in die aktive Anwendung einfügt',
    fr: 'Dictée de bureau gratuite sous licence MIT, qui transcrit sur votre ordinateur avec Whisper ou Parakeet et colle le texte dans l’application active',
    es: 'Dictado de escritorio gratuito con licencia MIT que transcribe en tu equipo con Whisper o Parakeet y pega el texto en la aplicación que usas',
    pt: 'Ditado para desktop gratuito com licença MIT que transcreve no seu computador com Whisper ou Parakeet e cola o texto no aplicativo em uso',
    ja: 'WhisperまたはParakeetでPC上で文字起こしし、使用中のアプリにテキストを貼り付ける、MITライセンスの無料デスクトップ音声入力アプリ',
    zh: '采用 MIT 许可证的免费桌面听写工具，在电脑上用 Whisper 或 Parakeet 转写，并把文字粘贴到当前应用',
    ar: 'أداة إملاء مكتبية مجانية بترخيص MIT تحوّل الكلام إلى نص على حاسوبك بنماذج Whisper أو Parakeet وتلصقه في التطبيق الذي تستخدمه',
    ko: 'Whisper 또는 Parakeet로 컴퓨터에서 받아쓰고 사용 중인 앱에 텍스트를 붙여 넣는 MIT 라이선스 무료 데스크톱 받아쓰기 앱',
  },
  reviewSlug: 'dictus-desktop-review',
  compare: { cpuUsable: true }, // README: Parakeet V3 is CPU-only; other attributes not stated for the released version, read 2026-12-25
  pqReview: {
    date: '2026-12-25',
    version: '0.3.1',
    versionSourceUrl: 'https://github.com/getdictus/dictus-desktop/releases/latest',
  },
  verdict: 'Best for people who want a free, open-source push-to-talk dictation tool with speech recognition on their own computer; limited by a released version (0.3.1) that writes dictated text to its log, an unsigned Windows installer and a young project.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18', // merged feature and fix pull requests on main, read 2026-12-25; latest release v0.3.1 2026-11-19
  lastUpstreamUpdateSource: 'https://github.com/getdictus/dictus-desktop/commits/main',
}
