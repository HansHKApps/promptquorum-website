// Local AI App Directory — ChordVox (layer: desktop dictation with local speech engines, AGPL-3.0 community source, paid Pro tier).
// Added 2026-12-25 (batch intake; not hands-on tested). Review: chordvox-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: chordvox.com (home, privacy updated 2026-12-12, terms updated 2026-08-31), github.com/GravityPoet/ChordVox
// (README, LICENSE, NOTICE, GitHub API, release v1.5.147 of 2026-12-18, commits, issues).
// Notes: NOTICE says it derives from the MIT-licensed OpenWhispr project. Pricing page shows CNY only. HQ: privacy policy and terms name
// no country or company, flag left unset. Privacy policy §5 (diagnostics on by default) differs from the README ("opt-in").
// Last upstream update: 2026-12-24 (substantive commit on main; release v1.5.147 on 2026-12-18) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chordvox',
  name: 'ChordVox',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local speech engines by default; cloud transcription and cloud AI polish are opt-in
  platforms: ['mac', 'win', 'linux'], // macOS 14+ Apple Silicon, Windows 10/11 x64, Linux x64 (README)
  worksWith: ['Whisper', 'Parakeet', 'llama.cpp'],
  engine: 'builtin',
  license: 'AGPL-3.0 (community source); paid Pro licence',
  price: 'freemium', // Free; Pro CNY 21/month, CNY 188/year, CNY 258 lifetime (chordvox.com, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 182, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'chordvox.com',
  storeLinks: {
    web: 'https://chordvox.com',
    github: 'https://github.com/GravityPoet/ChordVox',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.5.147 assets ChordVox-1.5.147-arm64.dmg, ChordVox-Setup-1.5.147.exe, x86_64.AppImage, .deb, .rpm; README download table. Checked 2026-12-25.',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/GravityPoet/ChordVox/commits/main',
  pqReview: { date: '2026-12-25', version: '1.5.147', versionSourceUrl: 'https://github.com/GravityPoet/ChordVox/releases' },
  tagline: {
    en: 'Desktop dictation for Mac, Windows and Linux with local speech engines; AI polish and your own models are in the paid Pro tier',
    de: 'Desktop-Diktat für Mac, Windows und Linux mit lokalen Sprach-Engines; KI-Überarbeitung und eigene Modelle gibt es im kostenpflichtigen Pro-Tarif',
    fr: 'Dictée sur Mac, Windows et Linux avec moteurs vocaux locaux ; la retouche par IA et vos propres modèles relèvent de l’offre Pro payante',
    es: 'Dictado de escritorio para Mac, Windows y Linux con motores de voz locales; el pulido con IA y tus modelos van en el plan Pro de pago',
    pt: 'Ditado para Mac, Windows e Linux com mecanismos de voz locais; o polimento por IA e os seus modelos ficam no plano Pro pago',
    ja: 'ローカル音声エンジンを備えたMac・Windows・Linux向け音声入力アプリ。AI整形や独自モデルは有料のPro版',
    zh: '支持 Mac、Windows 和 Linux 的桌面听写工具，使用本地语音引擎；AI 润色与自带模型属于付费 Pro 版',
    ar: 'إملاء لسطح المكتب على ماك وويندوز ولينكس بمحركات صوت محلية؛ تحسين النص بالذكاء الاصطناعي ونماذجك ضمن خطة Pro المدفوعة',
    ko: '로컬 음성 엔진을 쓰는 Mac·Windows·Linux용 받아쓰기 앱. AI 다듬기와 자체 모델은 유료 Pro 요금제',
  },
  reviewSlug: 'chordvox-review',
  compare: { languages: 58, cpuUsable: true }, // README 2026-12-25: "58+ speech languages"; engines "run directly on your CPU/GPU"
  verdict: 'Best for desktop users on Mac, Windows or Linux who want free local dictation and will switch diagnostics off if they do not want error reports sent; AI polish and local language models need the paid Pro tier.',
  lastVerifiedDate: '2026-12-25',
}
