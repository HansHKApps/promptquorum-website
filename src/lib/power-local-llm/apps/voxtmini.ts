// Local AI App Directory — VoxtMini (layer: Mac voice input, local-first models on MLX, Apache-2.0 source, free).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: voxtmini-review. 2026-12-28: maker correction (York, ActNow, relayed by the owner) applied: release 0.1.2 of 2026-12-25; founder-reviewed on the owner's instruction.
// Sources read 2026-12-22: github.com/hehehai/VoxtMini (README, docs/how-it-works.md, CHANGELOG.md, LICENSE Apache-2.0, GitHub API, Releases v0.1.0 on 2026-12-15, commits); re-read 2026-12-28: release v0.1.2 of 2026-12-25 (v0.1.1 of 2026-12-24), CHANGELOG.md),
// actnow.dev/voxtmini (home), actnow.dev/download/voxtmini, actnow.dev/legal/privacy, actnow.dev/legal/terms.
// Notes:
// - Local models are the default (Qwen3-ASR, Whisper, Qwen3.5, Hy-MT2 on MLX; Apple Speech / Apple Intelligence on macOS 26). Remote services (OpenAI, Anthropic, Gemini, DeepSeek, ...)
//   or Ollama / LM Studio on the Mac are chosen per feature, so locality is 'hybrid' with a documented local mode.
// - Free, no account for the app itself; the actnow.dev download page asks for a free ActNow account, GitHub Releases has the same disk image directly.
// - The project says: no account, no analytics, no VoxtMini server; feedback goes to actnow.dev only when sent; update checks and model downloads use the network. Not a PromptQuorum claim.
// - HQ: the terms name "ActionNow, LLC" but no country, address or governing law; the privacy policy names no country either -> flag UNSET (not clear), listed in the report.
// - Predecessor Voxt (Swift) lives on elsewhere as SGLang Omni Voxt; VoxtMini is the successor in the same repository. Same maker publishes AudioSmith, Dicta, Refto (separate tiles).
// Last upstream update: 2026-12-28 (newest commit on main, GitHub API 2026-12-28; latest release v0.1.2 on 2026-12-25) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voxtmini',
  name: 'VoxtMini',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local MLX models are the default; remote services or Ollama/LM Studio are chosen per feature; model downloads and update checks use the network
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio', 'Whisper', 'MLX'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 16, vramGb: null, cpuOnly: false, variesByModel: true }, // docs/how-it-works.md: Apple silicon, 16 GB comfortable for the recommended pair, 8 GB with the fast models
  stars: 963, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'actnow.dev/voxtmini',
  storeLinks: {
    web: 'https://actnow.dev/voxtmini',
    github: 'https://github.com/hehehai/VoxtMini',
  },
  installEffort: 'installer',
  installEvidence: 'Notarised Apple silicon disk image VoxtMini.0.1.2.arm64.dmg on the GitHub release v0.1.2 (2026-12-25; release notes: "signed and notarized") and on actnow.dev/download/voxtmini (free ActNow account); needs macOS 15 or later (docs/how-it-works.md). Checked 2026-12-28.',
  compare: { languages: 3, realtime: true }, // docs/how-it-works.md: dictation in English, Chinese and Japanese; live text while speaking with the Qwen3-ASR models (2026-12-22)
  lastUpstreamUpdate: '2026-12-29', // GitHub API 2026-12-29: newest commit on main (0.1.3: no double paste in VS Code; the caret stays while typing; no GitHub release or maker page for 0.1.3 yet); latest release v0.1.2 of 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/hehehai/VoxtMini/commits/main',
  pqReview: { date: '2026-12-29', version: '0.1.2', versionSourceUrl: 'https://github.com/hehehai/VoxtMini/releases' },
  tagline: {
    en: 'Free Mac voice input with local-first models on MLX, Apache-2.0 source; transcribe, translate and rewrite in any app, remote services optional',
    de: 'Kostenlose Spracheingabe für den Mac mit lokal-zuerst-Modellen auf MLX, Apache-2.0-Quellcode; transkribieren, übersetzen und umschreiben in jeder App, Remote-Dienste optional',
    fr: 'Saisie vocale gratuite pour Mac avec modèles locaux d’abord sur MLX, code Apache-2.0 ; transcrire, traduire et réécrire dans toute appli, services distants facultatifs',
    ja: 'ローカル優先のMLXモデルを使う無料のMac用音声入力アプリ。ソースはApache-2.0。任意のアプリで文字起こし・翻訳・書き換えができ、リモートサービスは任意です',
    zh: '免费的 Mac 语音输入应用，默认使用 MLX 上的本地模型，源码 Apache-2.0；可在任意应用中转录、翻译和改写，远程服务可选',
    es: 'Entrada de voz gratuita para Mac con modelos locales primero en MLX, código Apache-2.0; transcribe, traduce y reescribe en cualquier app, servicios remotos opcionales',
    pt: 'Entrada de voz gratuita para Mac com modelos locais primeiro em MLX, código Apache-2.0; transcreva, traduza e reescreva em qualquer app, serviços remotos opcionais',
    ar: 'إدخال صوتي مجاني لماك بنماذج محلية أولًا على MLX وشيفرة Apache-2.0؛ نسخ وترجمة وإعادة صياغة في أي تطبيق، والخدمات البعيدة اختيارية',
    ko: '로컬 우선 MLX 모델을 쓰는 무료 Mac 음성 입력 앱. 소스는 Apache-2.0이며 어떤 앱에서나 받아쓰기·번역·다시 쓰기가 가능하고 원격 서비스는 선택입니다',
  },
  reviewSlug: 'voxtmini-review',
  founderReviewedDate: '2026-12-28', // maker (York, ActNow) sent a correction 2026-12-28 (release 0.1.2 of 25 December), applied; badge set on the owner's instruction
  lastVerifiedDate: '2026-12-29',
}
