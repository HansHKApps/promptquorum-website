// Local AI App Directory — Blurt (layer: desktop dictation and screen-capture input for AI agents, MIT, free).
// Added 2026-12-25 (batch intake; not hands-on tested). Review: blurt-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: blurt.work (home and /en/), github.com/AGIHunt/blurt (README, docs/faq.md, LICENSE, release v1.4.1 of
// 2026-12-20, commits, issues #151 and #196). Phone apps (iOS, Android) are remote controls only, so not listed in platforms.
// HQ: no privacy policy page or impressum; the Hong Kong relay is not a head office, flag left unset.
// Last upstream update: 2026-12-23 (substantive commit on main) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'blurt',
  name: 'Blurt',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // speech recognition local by default; cloud speech, cloud polish and translation are opt-in (docs/faq.md)
  platforms: ['mac', 'win', 'linux'], // macOS 13+, Windows 10 1903+/11, Ubuntu 24.04+ / Debian 13+
  worksWith: ['Claude Code', 'Cursor', 'Whisper'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 570, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'blurt.work',
  storeLinks: {
    web: 'https://blurt.work',
    github: 'https://github.com/AGIHunt/blurt',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.4.1 assets Blurt.dmg, Blurt_1.4.1_x64-setup.exe, amd64 .deb and .AppImage. Checked 2026-12-25.',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/AGIHunt/blurt/commits/main',
  pqReview: { date: '2026-12-25', version: '1.4.1', versionSourceUrl: 'https://github.com/AGIHunt/blurt/releases' },
  tagline: {
    en: 'Free MIT voice input for Mac, Windows and Linux with on-device dictation, plus screenshots and screen recordings you hand to coding agents',
    de: 'Kostenlose MIT-Spracheingabe für Mac, Windows und Linux mit Diktat auf dem Gerät, dazu Screenshots und Bildschirmaufnahmen für Coding-Agenten',
    fr: 'Saisie vocale MIT gratuite pour Mac, Windows et Linux avec dictée sur l’appareil, plus captures et enregistrements d’écran pour agents de code',
    es: 'Entrada por voz MIT gratuita para Mac, Windows y Linux con dictado en el equipo, más capturas y grabaciones para agentes de código',
    pt: 'Entrada por voz MIT gratuita para Mac, Windows e Linux com ditado no aparelho, além de capturas e gravações para agentes de código',
    ja: 'Mac・Windows・Linux向け無料MITの音声入力。端末内の音声認識に加え、コーディングエージェントに渡すスクリーンショットや画面録画',
    zh: '免费 MIT 语音输入工具，支持 Mac、Windows、Linux，本机听写，并可把截图和录屏交给编程 Agent',
    ar: 'إدخال صوتي مجاني برخصة MIT لماك وويندوز ولينكس بإملاء على الجهاز، مع لقطات وتسجيلات شاشة لوكلاء البرمجة',
    ko: 'Mac·Windows·Linux용 무료 MIT 음성 입력 도구. 기기 내 받아쓰기와 코딩 에이전트에 넘기는 스크린샷·화면 녹화',
  },
  reviewSlug: 'blurt-review',
  compare: { languages: 30, realtime: true, cpuUsable: true }, // docs 2026-12-25: Qwen3-ASR 30 languages; words show while you talk; CPU recognition on Windows/Linux
  verdict: 'Best for people who work with coding agents and want free on-device dictation with screenshot and recording handoff; history keeps audio and surrounding text for 30 days unless changed, and Windows and Linux polish only in the cloud.',
  lastVerifiedDate: '2026-12-25',
}
