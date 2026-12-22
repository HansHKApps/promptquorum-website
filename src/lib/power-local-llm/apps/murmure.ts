// Local AI App Directory — Murmure (layer: free offline dictation for Windows/macOS/Linux, on-device Parakeet model, AGPL-3.0).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: murmure-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/Kieirra/murmure (README, LICENSE, PRIVACY_POLICY.md, GitHub API, Releases 2.1.0 on 2026-12-07, commits),
// murmure.app (home), docs.murmure.app/about.
// Notes:
// - Pasted shortlist said 1,165 stars: stale; the repo has 1,190 (GitHub API 2026-12-22). Licence AGPL-3.0 (model CC BY 4.0). "No business model" per docs About page.
// - Model: Parakeet ultra (Moondream fine-tune of NVIDIA Parakeet TDT 0.6B v3), int8, CPU only; 25 European languages, no CJK. No meetings/diarization, no mobile app.
// - Optional Prompt Mode (Ollama or OpenAI-compatible server), Voice Mode, Smart Speech Mic, local HTTP API on 127.0.0.1; update check at launch via GitHub, can be turned off.
// - HQ: privacy policy, docs About and website name no company, address or country; flag left unset (owner decision for similar tiles: none). Report it.
// Last upstream update: 2026-12-18 (last substantive commit; release 2.1.0 on 2026-12-07) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'murmure',
  name: 'Murmure',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // transcription on-device (CPU); Prompt Mode optional with Ollama or a server the user configures
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Ollama', 'Cursor', 'Claude Code'],
  engine: 'builtin',
  license: 'AGPL-3.0 (model CC BY 4.0)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: false },
  stars: 1190, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'murmure.app',
  storeLinks: {
    web: 'https://www.murmure.app',
    github: 'https://github.com/Kieirra/murmure',
  },
  installEffort: 'installer',
  installEvidence: 'Installers on the GitHub release 2.1.0 (.msi, setup.exe, .dmg for Apple Silicon and Intel, .deb, .AppImage, .rpm, Arch package), `winget install Kieirra.Murmure`, install script for Debian-based Linux. Checked 2026-12-22.',
  compare: { languages: 25, speakerLabels: false, cpuUsable: true, apiServer: true }, // README/docs 2026-12-22: 25 European languages; no diarization; runs on CPU; optional local HTTP API
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/Kieirra/murmure/commits/main',
  pqReview: { date: '2026-12-22', version: '2.1.0', versionSourceUrl: 'https://github.com/Kieirra/murmure/releases' },
  tagline: {
    en: 'Free AGPL-3.0 dictation app for Windows, macOS and Linux with an on-device Parakeet model on the CPU; 25 European languages, no telemetry',
    de: 'Kostenlose AGPL-3.0-Diktier-App für Windows, macOS und Linux mit lokalem Parakeet-Modell auf der CPU; 25 europäische Sprachen, keine Telemetrie',
    fr: 'Appli de dictée gratuite AGPL-3.0 pour Windows, macOS et Linux avec modèle Parakeet local sur le processeur ; 25 langues européennes, sans télémétrie',
    ja: 'CPUで動く端末内Parakeetモデルを使う、Windows・macOS・Linux向けの無料AGPL-3.0音声入力アプリ。欧州25言語、テレメトリーなし',
    zh: '适用于 Windows、macOS 和 Linux 的免费 AGPL-3.0 听写应用，本机 CPU 运行 Parakeet 模型；25 种欧洲语言，无遥测',
    es: 'App de dictado gratuita AGPL-3.0 para Windows, macOS y Linux con modelo Parakeet local en la CPU; 25 idiomas europeos, sin telemetría',
    pt: 'App de ditado gratuito AGPL-3.0 para Windows, macOS e Linux com modelo Parakeet local na CPU; 25 idiomas europeus, sem telemetria',
    ar: 'تطبيق إملاء مجاني بترخيص AGPL-3.0 لويندوز وmacOS ولينكس بنموذج Parakeet محلي على المعالج؛ 25 لغة أوروبية ودون قياس عن بُعد',
    ko: 'CPU에서 기기 내 Parakeet 모델을 쓰는 Windows·macOS·Linux용 무료 AGPL-3.0 받아쓰기 앱. 유럽 25개 언어, 원격 측정 없음',
  },
  reviewSlug: 'murmure-review',
  lastVerifiedDate: '2026-12-22',
}
