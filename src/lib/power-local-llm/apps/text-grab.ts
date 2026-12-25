// Local AI App Directory — Text Grab: offline screen OCR for Windows (layer: desktop OCR utility)
// Added 2026-12-25. Facts verified 2026-12-25 against textgrab.net (home, docs getting-started, privacy, ocr-engines),
// joefinapps.wordpress.com (privacy policy, about), the GitHub repo TheJoeFin/Text-Grab (README, MIT LICENSE, Releases)
// and the Microsoft Store listing 9mznkqj7sl0b. Release v4.17.1 published 2026-12-06. Country from the maker's own
// "about" page statement; privacy policy states none. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'text-grab',
  name: 'Text Grab',
  categories: ['ocr-document-parsing', 'speech-to-text'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // docs/privacy: recognition on the PC; network only for language data and speech models
  platforms: ['win'],
  worksWith: ['Whisper', 'Tesseract'],
  engine: 'builtin',
  license: 'MIT',
  price: 'freemium', // signed GitHub build free; Microsoft Store version paid and has more features
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // Windows AI features need a Copilot+ PC
  stars: 5148, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'audio'],
  url: 'textgrab.net',
  storeLinks: {
    github: 'https://github.com/TheJoeFin/Text-Grab',
    web: 'https://textgrab.net',
  },
  installEffort: 'installer',
  installEvidence: 'Microsoft Store listing 9mznkqj7sl0b; GitHub release v4.17.1 (2026-12-06) Text-Grab.exe; `winget install text-grab`; checked 2026-12-25',
  tagline: {
    en: 'Windows screen OCR that runs on your PC, with an edit window and Whisper transcription; translation needs the Store version on a Copilot+ PC',
    de: 'Bildschirm-OCR für Windows auf dem eigenen PC mit Bearbeitungsfenster und Whisper-Transkription; Übersetzen braucht Store-Version und Copilot+ PC',
    fr: 'OCR d’écran pour Windows exécuté sur votre PC, avec fenêtre d’édition et transcription Whisper ; la traduction exige la version Store et un PC Copilot+',
    ja: 'PC内で動くWindows向け画面OCR。編集ウィンドウとWhisper文字起こしを搭載し、翻訳にはStore版とCopilot+ PCが必要',
    zh: '在本机运行的 Windows 屏幕 OCR，带编辑窗口和 Whisper 转写；翻译需商店版和 Copilot+ PC',
    es: 'OCR de pantalla para Windows que funciona en tu PC, con ventana de edición y transcripción Whisper; traducir exige la versión Store y un PC Copilot+',
    pt: 'OCR de tela para Windows que roda no seu PC, com janela de edição e transcrição Whisper; tradução exige a versão da Store e um PC Copilot+',
    ar: 'OCR للشاشة على Windows يعمل على حاسوبك مع نافذة تحرير وتفريغ Whisper؛ الترجمة تتطلب نسخة المتجر وحاسوب Copilot+',
    ko: 'PC에서 실행되는 Windows 화면 OCR. 편집 창과 Whisper 받아쓰기를 갖췄으며 번역은 스토어 버전과 Copilot+ PC 필요',
  },
  compare: { inputFormats: 'Screen captures, images, PDF', ocr: true, realtime: true, cpuUsable: true }, // docs, read 2026-12-25
  reviewSlug: 'text-grab-review',
  pqReview: {
    date: '2026-12-25',
    version: '4.17.1',
    versionSourceUrl: 'https://github.com/TheJoeFin/Text-Grab/releases/latest',
  },
  verdict: 'Best for Windows users who want offline screen OCR with strong clean-up tools; translation and Local AI features need the Store version on a Copilot+ PC, and accuracy claims are untested by PromptQuorum.',
  hqCountry: 'US',
  hqCountrySource: 'https://joefinapps.wordpress.com/about/',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-06',
  lastUpstreamUpdateSource: 'https://github.com/TheJoeFin/Text-Grab/releases',
}
