// Local AI App Directory — WhisPaste: hotkey dictation with local Whisper/Parakeet engines (layer: desktop dictation app)
// Added 2026-12-25. Facts verified 2026-12-25 against whispaste.de (home, download, engines, privacy, impressum), the GitHub repo
// whispaste/whispaste (README, NETWORK.md, MIT, Releases) and the Mac App Store listing. Release v1.5.8 2026-12-12; App Store version
// date 2026-12-13. HQ: impressum names Silvio Lindstedt and Maik Gräfendorf GbR, Stendal, Germany. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'whispaste',
  name: 'WhisPaste',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // local Whisper/Parakeet; cloud engines are optional
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'Parakeet', 'OpenAI-compatible APIs', 'Ollama', 'LM Studio'],
  engine: 'builtin',
  license: 'MIT',
  price: 'freemium', // GitHub/Homebrew/Scoop/Snap free; one-time paid in Microsoft Store and Mac App Store; optional cloud subscription
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 107, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'whispaste.de',
  storeLinks: {
    web: 'https://whispaste.de',
    github: 'https://github.com/whispaste/whispaste',
    appStore: 'https://apps.apple.com/app/id6795319409',
  },
  installEffort: 'installer',
  installEvidence: 'whispaste.de/download and GitHub Releases v1.5.8 (2026-12-12) checked 2026-12-25: Windows Setup.exe (unsigned), macOS DMG (Apple Silicon), Linux AppImage/.deb, Microsoft Store and Mac App Store',
  tagline: {
    en: 'MIT-licensed hotkey dictation app for Windows, macOS and Linux that transcribes on your computer with Whisper or Parakeet and pastes the text',
    de: 'Diktier-App unter MIT-Lizenz für Windows, macOS und Linux, die per Tastenkombination mit Whisper oder Parakeet lokal transkribiert und den Text einfügt',
    fr: 'Application de dictée sous licence MIT pour Windows, macOS et Linux qui transcrit sur votre ordinateur avec Whisper ou Parakeet et colle le texte',
    ja: 'WhisperかParakeetでパソコン内で文字起こしし貼り付ける、Windows・macOS・Linux向けMITライセンスの音声入力アプリ',
    zh: '面向 Windows、macOS、Linux 的 MIT 许可语音输入应用，用 Whisper 或 Parakeet 在本机转写并粘贴文字',
    es: 'App de dictado con licencia MIT para Windows, macOS y Linux que transcribe en tu equipo con Whisper o Parakeet y pega el texto',
    pt: 'App de ditado com licença MIT para Windows, macOS e Linux que transcreve no seu computador com Whisper ou Parakeet e cola o texto',
    ar: 'تطبيق إملاء بترخيص MIT لأنظمة Windows وmacOS وLinux يفرّغ الكلام على حاسوبك بنموذج Whisper أو Parakeet ويلصق النص',
    ko: 'Whisper나 Parakeet으로 내 컴퓨터에서 받아쓰고 글을 붙여 넣는 Windows, macOS, Linux용 MIT 라이선스 음성 입력 앱',
  },
  hqCountry: 'DE',
  hqCountrySource: 'https://whispaste.de/impressum',
  compare: { languages: 99, cpuUsable: true },
  reviewSlug: 'whispaste-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.5.8',
    versionSourceUrl: 'https://github.com/whispaste/whispaste/releases/latest',
  },
  verdict: 'Best for people who want hotkey dictation with local Whisper or Parakeet plus history and file import; usage statistics and crash reports are on until switched off, GitHub Windows files are unsigned and PromptQuorum did not check accuracy.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://apps.apple.com/app/id6795319409',
}
