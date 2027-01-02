// Local AI App Directory — OSTT (kristoferlund/ostt), speech-to-text for the terminal on Linux and macOS.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: repository README, release 0.0.40, ostt.ai, ostt.ai/macos, ostt-macos-dictate README.
// No privacy policy or imprint page found on ostt.ai.
// Last upstream update: release 0.0.40 (2026-12-08) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ostt',
  name: 'OSTT',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['cli'],
  locality: 'hybrid', // local models by default; cloud providers with the user's own key are optional
  platforms: ['linux', 'mac'],
  worksWith: ['Parakeet', 'Whisper', 'Moonshine', 'Voxtral'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 324,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['audio'],
  url: 'ostt.ai',
  storeLinks: {
    web: 'https://ostt.ai',
    github: 'https://github.com/kristoferlund/ostt',
  },
  installEffort: 'one-command',
  installEvidence: 'README: curl -fsSL https://ostt.ai/install | bash, or Homebrew; release 0.0.40 has .deb, .rpm and tar.gz assets; checked 2027-01-02 (not run)',
  tagline: {
    en: 'Free speech-to-text for the terminal on Linux and macOS: dictate from a hotkey with models on your own machine',
    de: 'Kostenlose Spracherkennung im Terminal für Linux und macOS: Diktat per Taste mit Modellen auf dem eigenen Rechner',
    fr: 'Reconnaissance vocale gratuite dans le terminal sous Linux et macOS : dictée par raccourci, modèles en local',
    es: 'Voz a texto gratis en el terminal de Linux y macOS: dicta con un atajo y modelos en tu equipo',
    pt: 'Voz para texto grátis no terminal do Linux e macOS: dite por atalho com modelos no próprio computador',
    ja: 'LinuxとmacOSの端末で使える無料の音声認識。手元のモデルでショートカット音声入力',
    zh: 'Linux 与 macOS 终端里的免费语音转文字工具，快捷键听写，模型在本机运行',
    ar: 'تحويل مجاني للكلام إلى نص في طرفية Linux وmacOS: أملِ باختصار بنماذج على جهازك',
    ko: 'Linux와 macOS 터미널용 무료 음성 인식: 내 컴퓨터의 모델로 단축키 받아쓰기',
  },
  reviewSlug: 'ostt-review',
  pqReview: {
    date: '2027-01-02',
    version: '0.0.40',
    versionSourceUrl: 'https://github.com/kristoferlund/ostt/releases/tag/v0.0.40',
  },
  compare: { realtime: true, cpuUsable: true },
  verdict: 'Best for Linux and Mac users who want scriptable hotkey dictation with local models; it is a terminal tool, and cloud models or AI processing send your words out.',
  processingLanguages: [{ kind: 'speech', codes: ['en', 'sv', 'da', 'no', 'fi'], andMore: true, sourceUrl: 'https://github.com/kristoferlund/ostt', readDate: '2027-01-02' }],
  smallestLlm: { basis: 'not-applicable', model: 'moonshine-streaming-tiny', downloadSize: '49 MiB', sourceUrl: 'https://github.com/kristoferlund/ostt', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-08',
  lastUpstreamUpdateSource: 'https://github.com/kristoferlund/ostt/releases/tag/v0.0.40',
  hqCountry: 'SE',
  hqCountrySource: 'https://github.com/kristoferlund', // maintainer's own GitHub profile: Gnesta, Sweden
}
