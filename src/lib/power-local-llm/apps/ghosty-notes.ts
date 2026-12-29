// Local AI App Directory — Ghosty Notes by GrowthX Group, LLC (layer: meeting note-taker for Apple Silicon Macs)
// Added 2026-12-29 after a maker email (Sam, Support Manager, ghostynotes.app) asking to be listed. No founder badge (no review approval).
// Facts read 2026-12-29 from ghostynotes.app (home, pricing, privacy, changelog, languages, docs: install, transcription models,
// AI models for notes, privacy in detail) and the GitHub releases of liamdb3149/ghosty-notes-releases (v0.2.22 assets).
// Not hands-on tested. No source code or licence text found; the release repo only hosts builds.
// Last upstream update: 0.2.22, dated 2026-12-19 on the changelog (GitHub release published 2026-12-18 23:07 UTC) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ghosty-notes',
  name: 'Ghosty Notes',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // audio is transcribed on the Mac by default; optional cloud transcription, hosted AI and Pro cloud features exist
  platforms: ['mac'],
  worksWith: ['Claude Code', 'Cursor', 'Codex', 'LM Studio', 'Ollama', 'OpenAI', 'Anthropic'],
  engine: 'both',
  license: 'Proprietary (closed source)', // no source or licence text found on ghostynotes.app or the release repo, 2026-12-29
  price: 'freemium', // free plan with unlimited local meetings and no account; Pro $5/month or $54/year with a 7-day trial (ghostynotes.app/pricing, 2026-12-29)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs: Apple Silicon (M1 or later), about 1 GB free disk; the summary model you connect sets the memory need
  stars: null,
  addedDate: '2026-12-29',
  status: 'listed',
  uses: ['audio', 'docs'],
  mcpSupport: true, // built-in MCP server (stdio), free on every plan; docs list seven tools
  url: 'ghostynotes.app',
  storeLinks: {
    web: 'https://ghostynotes.app',
    github: 'https://github.com/liamdb3149/ghosty-notes-releases',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.2.22 asset GhostyNotes-macOS-arm64.dmg (about 164 MB); docs/install describes dragging the .dmg to Applications; changelog says builds are signed and notarised; checked 2026-12-29 (not downloaded)',
  tagline: {
    en: 'Meeting note-taker for Apple Silicon Macs: no bot joins the call, audio is transcribed on the Mac and notes are Markdown files your coding agent can search',
    de: 'Meeting-Notizen für Macs mit Apple-Chip: kein Bot im Call, Audio wird auf dem Mac transkribiert, Notizen sind Markdown-Dateien, die Ihr Coding-Agent durchsuchen kann',
    fr: 'Prise de notes de réunion pour Mac Apple silicon : aucun robot dans l’appel, audio transcrit sur le Mac, notes en Markdown que votre agent de code peut interroger',
    es: 'Notas de reuniones para Mac con Apple silicon: sin bot en la llamada, el audio se transcribe en el Mac y las notas son archivos Markdown que tu agente de código puede consultar',
    pt: 'Notas de reuniões para Macs com Apple silicon: sem bot na chamada, o áudio é transcrito no Mac e as notas são arquivos Markdown que seu agente de código pode consultar',
    ja: 'Apple シリコン搭載 Mac 向けの議事録アプリ。通話にボットは参加せず、音声は Mac 上で文字起こしされ、ノートはコーディングエージェントが検索できる Markdown ファイル',
    zh: '适用于 Apple 芯片 Mac 的会议记录应用：无机器人加入通话，音频在 Mac 上转写，笔记为可供编程助手检索的 Markdown 文件',
    ar: 'تطبيق ملاحظات اجتماعات لأجهزة Mac بشريحة Apple: لا يدخل روبوت المكالمة، ويُفرَّغ الصوت على الجهاز، والملاحظات ملفات Markdown يمكن لوكيل البرمجة البحث فيها',
    ko: 'Apple 실리콘 Mac용 회의 노트 앱. 통화에 봇이 들어오지 않고 음성은 Mac에서 받아쓰며, 노트는 코딩 에이전트가 검색할 수 있는 Markdown 파일',
  },
  hqCountry: 'US', // privacy policy section 1: "a product of GrowthX Group, LLC, a Wyoming limited liability company"; maker email gives a Wyoming address
  hqCountrySource: 'https://ghostynotes.app/privacy/',
  reviewSlug: 'ghosty-notes-review',
  pqReview: { date: '2026-12-29', version: '0.2.22', versionSourceUrl: 'https://ghostynotes.app/changelog/' },
  // Comparison attributes from ghostynotes.app on 2026-12-29; a missing key = not stated there, never false.
  compare: { realtime: true, speakerLabels: true, languages: 25 }, // docs/transcription-models: Streaming model is live; Pro speaker identification; 25 languages
  verdict: 'Best for Apple Silicon Mac users who want meeting notes as Markdown files that Claude Code, Cursor or Codex can search; summaries need a model you connect yourself (LM Studio, Ollama or your own API key), and the app is closed source.',
  lastVerifiedDate: '2026-12-29',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://ghostynotes.app/changelog/',
}
