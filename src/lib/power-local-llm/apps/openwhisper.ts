// Local AI App Directory — OpenWhisper (layer: free MIT-licensed dictation, file transcription and meeting-notes desktop app with local speech engines)
// Added 2026-12-25 from the discovery sweep (not hands-on tested). Review: openwhisper-review. No maker outreach; no founder-review badge.
// Name: NOT the same project as OpenWhispr (OpenWhispr/openwhispr, slug openwhispr) or open-wispr (human37, slug open-wispr).
// Sources read 2026-12-25: openwhisper.app (home, docs: installation, choosing a model, privacy and offline use; robots.txt allows all), github.com/Knuckles92/OpenWhisper
// (README, LICENSE MIT "Copyright (c) 2025 Knuckles92", CHANGELOG, docs/network-and-privacy.md, GitHub API: repo, releases, commits).
// Release v2.9.24 published 2026-12-23 (assets: Windows .exe slim/AllInOne/Client, macOS arm64 .dmg, Linux .deb and .pkg.tar.zst); last commit on main 2026-12-23.
// The home page download buttons still link v2.9.10 (read 2026-12-25); the review says so and points to the releases page.
// HQ: individual maintainer; privacy and imprint paths on the website return the home page (no policy, terms or imprint naming a country) -> flag left unset (not clear).
// Last upstream update: 2026-12-23 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openwhisper',
  name: 'OpenWhisper',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local speech engines keep audio on the computer (privacy page); cleanup, meeting insights, actions and API engines can send text or audio to a service the user picks
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'Parakeet', 'Qwen3-ASR', 'Ollama', 'LM Studio', 'Tailscale'],
  engine: 'both', // bundles the transcribe.cpp runtime and downloads local models; can also use a speech server or text-model server the user runs
  license: 'MIT',
  price: 'free', // free and MIT-licensed per website and repository; paid cloud providers bill at their own rates
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 365, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'openwhisper.app',
  storeLinks: {
    web: 'https://openwhisper.app/',
    github: 'https://github.com/Knuckles92/OpenWhisper',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v2.9.24 (2026-12-23) lists OpenWhisper-Setup-2.9.24.exe, OpenWhisper-2.9.24-macos-arm64.dmg, .deb and .pkg.tar.zst assets; the installation guide says to open the .dmg or run the .exe (unsigned on Windows, signed and notarized on macOS from 2.9.11).',
  tagline: {
    en: 'Free MIT-licensed dictation, file transcription and meeting-notes app for Windows, Mac and Linux with local speech models and optional cloud engines',
    de: 'Kostenlose Diktier-, Transkriptions- und Meeting-Notizen-App unter MIT-Lizenz für Windows, Mac und Linux mit lokalen Sprachmodellen und optionalen Cloud-Engines',
    fr: 'Appli gratuite sous licence MIT de dictée, de transcription et de notes de réunion pour Windows, Mac et Linux, avec modèles vocaux locaux et moteurs cloud optionnels',
    ja: 'ローカル音声モデルと任意のクラウドエンジンで、音声入力・文字起こし・会議メモに使える、Windows・Mac・Linux向けのMITライセンス無料アプリ',
    zh: '采用 MIT 许可证的免费听写、转写与会议笔记应用，支持 Windows、Mac 和 Linux，可用本地语音模型，也可选用云端引擎',
    es: 'App gratuita con licencia MIT de dictado, transcripción y notas de reuniones para Windows, Mac y Linux, con modelos de voz locales y motores en la nube opcionales',
    pt: 'App gratuito com licença MIT de ditado, transcrição e notas de reuniões para Windows, Mac e Linux, com modelos de voz locais e motores em nuvem opcionais',
    ar: 'تطبيق مجاني بترخيص MIT للإملاء والتفريغ وتدوين الاجتماعات على Windows وMac وLinux بنماذج صوتية محلية ومحركات سحابية اختيارية',
    ko: '로컬 음성 모델과 선택형 클라우드 엔진으로 받아쓰기, 전사, 회의 노트를 지원하는 Windows·Mac·Linux용 MIT 라이선스 무료 앱',
  },
  mcpSupport: true, // README and docs: local Agent API and MCP connector (off by default)
  compare: { realtime: true, speakerLabels: true, cpuUsable: true },
  reviewSlug: 'openwhisper-review',
  pqReview: { date: '2026-12-25', version: '2.9.24', versionSourceUrl: 'https://github.com/Knuckles92/OpenWhisper/releases' },
  verdict: 'Best for people who want free open-source dictation and meeting capture on Windows, macOS or Linux and will check which features send text or audio out; limited by an unsigned Windows installer, a macOS build the site labels Preview, and speed and accuracy PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/Knuckles92/OpenWhisper/releases',
}
