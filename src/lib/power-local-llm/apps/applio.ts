// Local AI App Directory — Applio (layer: voice conversion; open-source desktop app and Gradio web UI, MIT).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: applio-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: applio.org (home, /download, /security, /playground, Terms of Use link), docs.applio.org (installation), github.com/IAHispano/Applio
// (README, TERMS_OF_USE.md, requirements, rvc/lib/tools/tts.py, GitHub API, Releases, commits), github.com/IAHispano/Applio-App (GitHub API, Releases, commits).
// Notes:
// - Locality 'local': voice conversion and training run on the user's machine; applio.org/security says "no account, no telemetry, and no cloud dependency for core features"
//   (vendor claim). First-run setup, downloads and the Edge TTS text-to-speech voices need internet access (docs.applio.org installation page; rvc/lib/tools/tts.py imports edge_tts).
// - Two interfaces share one engine: Applio Desktop (separate repo Applio-App, v1.1.1 on 2026-12-09, MIT) and the Python/Gradio app (engine repo, release 3.7.2 on 2026-11-19, MIT).
// - The engine README says Applio will no longer receive frequent updates (security patches, dependency updates, occasional features).
// - Terms of Use (TERMS_OF_USE.md) prohibit harmful, deceptive and unauthorised uses; the official version must be used under them in addition to the MIT licence.
// - HQ: UNSET. Footer "© 2026 IAHispano", independent community project; the Terms of Use and website name no country, address or governing law, and applio.org/privacy returns 404. Owner to decide.
// Last upstream update: 2026-12-19 (newest commit on main of the engine repo; Desktop repo newest commit 2026-12-18, Desktop v1.1.1 on 2026-12-09) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'applio',
  name: 'Applio',
  categories: ['voice-cloning', 'text-to-speech'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['PyTorch', 'Gradio', 'TensorBoard', 'Google Colab', 'Pinokio', 'Edge TTS'],
  engine: 'builtin',
  license: 'MIT', // GitHub API spdx MIT for IAHispano/Applio and IAHispano/Applio-App, read 2026-12-22
  price: 'free', // "Free & open source" (applio.org); Ko-fi donations
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs name NVIDIA CUDA, supported AMD configurations and Apple MPS; no minimum stated
  stars: 4215, // GitHub API (IAHispano/Applio), 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'applio.org',
  storeLinks: {
    web: 'https://applio.org',
    github: 'https://github.com/IAHispano/Applio',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'applio.org/download (Desktop v1.1.1, read 2026-12-22): Windows x64 setup .exe, macOS Apple Silicon and Intel .dmg and portable .zip (not Apple-notarized), Linux AppImage and .deb; first-run setup installs the Python environment and needs internet. A compiled Windows Gradio package is on Hugging Face.',
  compare: { voiceCloning: true }, // trains and applies voice models (voice conversion); languages and CPU use not stated, so left unset
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://github.com/IAHispano/Applio/commits/main',
  pqReview: { date: '2026-12-22', version: '1.1.1', versionSourceUrl: 'https://github.com/IAHispano/Applio-App/releases/tag/v1.1.1' },
  tagline: {
    en: 'Free, open-source (MIT) voice conversion suite for Windows, macOS and Linux that converts audio to another voice, changes your voice in real time and trains custom voice models on your own machine',
    de: 'Kostenlose, quelloffene (MIT) Sprachkonvertierungs-Suite für Windows, macOS und Linux, die Audio in eine andere Stimme umwandelt, Ihre Stimme in Echtzeit verändert und eigene Stimmmodelle auf Ihrem Rechner trainiert',
    fr: 'Suite de conversion vocale gratuite et open source (MIT) pour Windows, macOS et Linux qui convertit un audio vers une autre voix, change votre voix en temps réel et entraîne des modèles de voix personnalisés sur votre machine',
    ja: '音声を別の声に変換し、リアルタイムで声を変え、独自の音声モデルを自分のマシンで学習できる、Windows・macOS・Linux対応の無料オープンソース（MIT）音声変換スイート',
    zh: '免费开源（MIT）的语音转换套件，支持 Windows、macOS 和 Linux，可把音频转换成另一种声音、实时变声，并在你自己的电脑上训练自定义声音模型',
    es: 'Suite de conversión de voz gratuita y de código abierto (MIT) para Windows, macOS y Linux que convierte audio a otra voz, cambia tu voz en tiempo real y entrena modelos de voz propios en tu equipo',
    pt: 'Suíte de conversão de voz gratuita e de código aberto (MIT) para Windows, macOS e Linux que converte áudio para outra voz, muda sua voz em tempo real e treina modelos de voz próprios na sua máquina',
    ar: 'حزمة تحويل صوت مجانية ومفتوحة المصدر (MIT) لأنظمة Windows وmacOS وLinux تحوّل الصوت إلى صوت آخر وتغيّر صوتك لحظيًا وتدرّب نماذج صوت مخصصة على جهازك',
    ko: '오디오를 다른 목소리로 바꾸고, 실시간으로 목소리를 변조하며, 내 컴퓨터에서 맞춤 음성 모델을 학습하는 Windows·macOS·Linux용 무료 오픈소스(MIT) 음성 변환 스위트',
  },
  reviewSlug: 'applio-review',
  lastVerifiedDate: '2026-12-22',
}
