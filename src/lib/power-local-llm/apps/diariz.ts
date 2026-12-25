// Local AI App Directory — Diariz (layer: self-hosted meeting transcription with speaker diarization)
// Added 2026-12-25. Facts read 2026-12-25 from diariz.app (home, download, licensing) and github.com/kenhayward/Diariz
// (README, src/Diariz.Worker/README.md, releases). No privacy policy, terms or imprint page (404).
// Last upstream update: commit of 2026-10-16 (latest release v0.273.6, 2026-10-02) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'diariz',
  name: 'Diariz',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['web', 'desktop'],
  locality: 'local', // self-hosted stack; summaries and chat go to the endpoint the operator configures
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // server via Docker Compose; desktop apps are clients (Windows, macOS beta)
  worksWith: ['Whisper', 'Ollama'],
  engine: 'both',
  license: 'AGPL-3.0 (commercial licence offered)',
  price: 'free',
  hardware: { ramGb: null, vramGb: 9, cpuOnly: true }, // worker README: ~9 GB working set at defaults; CPU mode works but is far slower
  stars: 12, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'serve'],
  url: 'diariz.app',
  storeLinks: {
    web: 'https://diariz.app',
    github: 'https://github.com/kenhayward/Diariz',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'diariz.app/download: git clone, cp .env.example .env (secrets, HF_TOKEN), docker compose up -d; read 2026-12-25',
  tagline: {
    en: 'Self-hosted meeting transcription with speaker labels, minutes and chat over transcripts',
    de: 'Selbst gehostete Meeting-Transkription mit Sprecherzuordnung, Protokollen und Chat über Transkripte',
    fr: 'Transcription de réunions auto-hébergée avec intervenants, comptes rendus et discussion sur les transcriptions',
    ja: '話者分離、議事録、文字起こしへのチャットを備えたセルフホスト型の会議文字起こし',
    zh: '自托管会议转写，支持说话人区分、会议纪要和基于文字稿的聊天',
    es: 'Transcripción de reuniones autoalojada con hablantes, actas y chat sobre las transcripciones',
    pt: 'Transcrição de reuniões auto-hospedada com falantes, atas e chat sobre as transcrições',
    ar: 'تفريغ اجتماعات مستضاف ذاتيًا مع تمييز المتحدثين ومحاضر ومحادثة حول النصوص',
    ko: '화자 구분, 회의록, 전사문 채팅을 갖춘 자체 호스팅 회의 전사',
  },
  reviewSlug: 'diariz-review',
  pqReview: { date: '2026-12-25', version: 'v0.273.6', versionSourceUrl: 'https://github.com/kenhayward/Diariz/releases/tag/v0.273.6' },
  compare: { realtime: true, speakerLabels: true, cpuUsable: true, apiServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-16',
  lastUpstreamUpdateSource: 'https://github.com/kenhayward/Diariz',
}
