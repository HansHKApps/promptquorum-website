// Local AI App Directory — Meeting Transcriber (pasrom/meeting-transcriber), macOS menu bar meeting recorder and transcriber.
// Added 2026-12-25 (batch intake). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: meetingtranscriber.app (home, privacy, terms, imprint, compare), the repository
// README and the GitHub releases API (v0.11.0, 2026-12-18).
// HQ: imprint names the media owner's place of residence as Feldkirch, Austria.
// Last upstream update: release v0.11.0 (2026-12-18), main-branch commits on 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'meeting-transcriber',
  name: 'Meeting Transcriber',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // transcription on device; the default summary provider is the Claude Code CLI (cloud)
  platforms: ['mac'],
  worksWith: ['Whisper', 'Parakeet', 'Ollama', 'LM Studio'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 299,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'meetingtranscriber.app',
  storeLinks: {
    web: 'https://meetingtranscriber.app',
    github: 'https://github.com/pasrom/meeting-transcriber',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.11.0 asset MeetingTranscriber-0.11.0.dmg (signed and notarized per README) or Homebrew cask; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'MIT-licensed Mac menu bar app that records calls, transcribes on device and tells speakers apart; summaries use Claude by default',
    de: 'Mac-Menüleisten-App unter MIT-Lizenz: nimmt Gespräche auf, transkribiert lokal, trennt Sprecher; Zusammenfassung standardmäßig via Claude',
    fr: 'Application Mac sous licence MIT : enregistre les appels, transcrit sur l’appareil, distingue les voix ; résumés via Claude par défaut',
    ja: '通話を録音し端末上で文字起こしと話者分離を行うMIT製Macアプリ。要約は初期設定でClaudeを利用',
    zh: 'MIT 许可的 Mac 菜单栏应用:录制通话、本机转写并区分发言人;摘要默认使用 Claude',
    es: 'App de Mac con licencia MIT que graba llamadas, transcribe en el equipo y separa voces; los resúmenes usan Claude por defecto',
    pt: 'App para Mac com licença MIT que grava chamadas, transcreve no aparelho e separa vozes; resumos usam Claude por padrão',
    ar: 'تطبيق Mac برخصة MIT يسجل المكالمات ويفرغها على الجهاز ويميز المتحدثين؛ الملخصات عبر Claude افتراضيًا',
    ko: '통화를 녹음해 기기에서 받아쓰고 화자를 구분하는 MIT 라이선스 Mac 앱, 요약은 기본값이 Claude',
  },
  reviewSlug: 'meeting-transcriber-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.11.0',
    versionSourceUrl: 'https://github.com/pasrom/meeting-transcriber/releases/tag/v0.11.0',
  },
  compare: { realtime: true, speakerLabels: true, apiServer: true, languages: 99 },
  verdict: 'Best for Apple Silicon Mac users who want on-device meeting transcripts with speaker names and Markdown notes; set a local model or transcript only, because the default summary step is not local.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/pasrom/meeting-transcriber/releases/tag/v0.11.0',
  hqCountry: 'AT',
  hqCountrySource: 'https://meetingtranscriber.app/impressum.html',
}
