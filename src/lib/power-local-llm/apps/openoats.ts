// Local AI App Directory — OpenOats (layer: meeting notes)
// Added 2026-12-25 (batch app intake). No maker outreach, no founder badge.
// Verified 2026-12-25 against openoats.com, openoats.com/privacy (dated 2026-12-13; robots.txt allows) and github.com/yazinsai/OpenOats (README, release v2.6.0, docs/release-notes-2.0.md).
// Privacy policy names no country: no HQ flag.
// Last upstream update: 2026-12-13 (release v2.6.0).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openoats',
  name: 'OpenOats',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // transcription on device by default; cloud providers are opt-in; anonymous usage stats on by default
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'Parakeet', 'Whisper'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2716,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'openoats.com',
  storeLinks: {
    web: 'https://openoats.com',
    github: 'https://github.com/yazinsai/OpenOats',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v2.6.0 asset OpenOats.dmg; README also documents a Homebrew cask; Apple Silicon, macOS 14.2+; read 2026-12-25',
  tagline: {
    en: 'Free, MIT-licensed Mac meeting recorder that transcribes on the device into one markdown file',
    de: 'Kostenloser Mac-Meeting-Rekorder unter MIT, der auf dem Gerät in eine Markdown-Datei transkribiert',
    fr: 'Enregistreur de réunions Mac gratuit sous MIT, qui transcrit sur l’appareil dans un fichier markdown',
    es: 'Grabadora de reuniones para Mac gratuita con licencia MIT que transcribe en el equipo a un archivo markdown',
    pt: 'Gravador de reuniões para Mac gratuito com licença MIT que transcreve no aparelho em um arquivo markdown',
    ja: '端末上で書き起こしてmarkdownファイルにする、MITの無料Mac会議録音アプリ',
    zh: '在本机转写为一个 markdown 文件的 MIT 免费 Mac 会议录音应用',
    ar: 'مسجّل اجتماعات مجاني لـMac برخصة MIT يفرّغ الصوت على الجهاز في ملف markdown',
    ko: '기기에서 변환해 markdown 파일 하나로 남기는 MIT 무료 Mac 회의 녹음 앱',
  },
  reviewSlug: 'openoats-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.6.0',
    versionSourceUrl: 'https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0',
  },
  compare: { realtime: false },
  verdict: 'Best for Mac users who want a small account-free recorder that ends in a markdown file; limited to Apple Silicon Macs, without a live transcript, and with usage stats on until switched off.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/yazinsai/OpenOats/releases/tag/v2.6.0',
}
