// Local AI App Directory — HoldSpeak: push-to-talk dictation in the macOS menu bar (layer: desktop dictation app, speech-to-text)
// Added 2026-12-25. Facts read 2026-12-25 against holdspeak.app (home, privacy.html), the GitHub repo timmal/HoldSpeak (README, SECURITY.md,
// docs/parakeet-vs-whisper.md, LICENSE MIT), the GitHub API (releases, commits) and the v0.6.0 release notes. No hands-on testing by PromptQuorum.
// Latest release v0.6.0 published 2026-11-18 (HoldSpeak-0.6.0.dmg), newest default-branch commit the same day ("release: v0.6.0").
// No company, address or country on the site, privacy page or GitHub profile -> hqCountry unset. No founder badge, no maker outreach.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'holdspeak',
  name: 'HoldSpeak',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // local Parakeet/Whisper by default; Gemini and OpenAI transcription are opt-in with the user's own key; model download and update check use the network
  platforms: ['mac'], // Apple Silicon only (README "Install")
  worksWith: ['Parakeet', 'Whisper', 'Gemini API', 'OpenAI API'],
  engine: 'builtin',
  license: 'MIT', // repo LICENSE; Parakeet Ultra model weights are CC-BY-4.0
  price: 'free', // app free; optional cloud engines are billed by Google/OpenAI to the user's key
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // Apple Silicon M1+; no RAM figure stated
  stars: 7, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'holdspeak.app',
  storeLinks: {
    github: 'https://github.com/timmal/HoldSpeak',
    web: 'https://holdspeak.app',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.6.0 (2026-11-18) checked 2026-12-25: HoldSpeak-0.6.0.dmg; README: drag to Applications, self-signed so the first launch needs "Open Anyway" (file not downloaded)',
  tagline: {
    en: 'Free, MIT-licensed Mac menu bar dictation: hold a key, speak, and local Parakeet or Whisper types the text into the focused field',
    de: 'Kostenloses Diktat für die Mac-Menüleiste (MIT-Lizenz): Taste halten, sprechen, lokales Parakeet oder Whisper tippt den Text ins aktive Feld',
    fr: 'Dictée gratuite (licence MIT) dans la barre des menus du Mac : maintenez une touche, parlez, Parakeet ou Whisper saisit le texte en local',
    ja: 'キーを押しながら話すと、ローカルのParakeetやWhisperが入力欄に文字を打ち込む、MITライセンスの無料Macメニューバー音声入力',
    zh: '免费、MIT 许可的 Mac 菜单栏听写工具：按住按键说话，本地 Parakeet 或 Whisper 把文字输入到当前输入框',
    es: 'Dictado gratuito (licencia MIT) en la barra de menús del Mac: mantén una tecla, habla y Parakeet o Whisper local escribe el texto',
    pt: 'Ditado gratuito (licença MIT) na barra de menus do Mac: segure uma tecla, fale e o Parakeet ou Whisper local digita o texto',
    ar: 'إملاء مجاني برخصة MIT في شريط قوائم Mac: اضغط مفتاحًا وتحدث، فيكتب Parakeet أو Whisper المحلي النص في الحقل النشط',
    ko: '키를 누른 채 말하면 로컬 Parakeet 또는 Whisper가 입력창에 글을 쳐 주는 MIT 라이선스 무료 Mac 메뉴 막대 받아쓰기',
  },
  reviewSlug: 'holdspeak-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.6.0',
    versionSourceUrl: 'https://github.com/timmal/HoldSpeak/releases/latest',
  },
  compare: { languages: 99 }, // README: Whisper Turbo covers 99 languages (Parakeet: 25)
  verdict: 'Best for Apple Silicon Mac users who want free, open-source push-to-talk dictation that runs locally by default; limited by a self-signed, not notarized installer, a very small and young project, no other platforms, and speed and accuracy figures the maker measured on synthetic speech.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-18', // release v0.6.0 and newest default-branch commit (GitHub API, read 2026-12-25)
  lastUpstreamUpdateSource: 'https://github.com/timmal/HoldSpeak/releases',
}
