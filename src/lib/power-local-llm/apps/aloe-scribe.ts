// Local AI App Directory — Aloe Scribe (layer: meeting notetaker)
// Added 2026-12-21 from a maker email (not hands-on tested; no license accepted or used). Facts read 2026-12-21 from
// aloescribe.ai (home, privacy, security, terms, buy, refunds, vs-meetily) and github.com/aloescribe/aloescribe.
// local: recording, transcription and summaries run on the device; an own summary server or MCP AI app is opt-in.
// Closed source. 2026-12-21 maker reply (Vince): licences on sale via Polar; 25 European transcription languages (also security.html); summaries English; NVIDIA PCs use English-only Whisper.
// HQ: Aloe Scribe LLC, Colorado (terms.html). Last upstream update 2026-12-16 (v1.4.9). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'aloe-scribe',
  name: 'Aloe Scribe',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: ['Parakeet', 'Whisper', 'Ollama', 'LM Studio'],
  engine: 'both',
  license: 'Proprietary',
  price: 'paid', // 10 meetings free, then $29.99 founding licence
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // aloescribe.ai system requirements
  stars: null, // closed source
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'aloescribe.ai',
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-21: GitHub releases mac-v1.4.9 (AloeScribe-1.4.9.dmg) and windows-v1.4.9 (AloeScribeSetup.exe), both 2026-12-16.',
  hqCountry: 'US',
  hqCountrySource: 'https://aloescribe.ai/terms.html', // Aloe Scribe LLC, Colorado limited liability company, Denver
  mcpSupport: true,
  tagline: {
    en: 'Meeting notetaker for Mac and Windows that records, transcribes and summarizes calls on your own computer, with no bot joining the call',
    de: 'Meeting-Notizprogramm für Mac und Windows, das Gespräche auf dem eigenen Rechner aufnimmt, transkribiert und zusammenfasst, ohne Bot im Anruf',
    fr: 'Preneur de notes de réunion pour Mac et Windows qui enregistre, transcrit et résume les appels sur votre ordinateur, sans bot dans l’appel',
    ja: '通話にボットを参加させず、自分のパソコン上で録音・文字起こし・要約を行うMac・Windows向け会議ノートアプリ',
    zh: '适用于 Mac 和 Windows 的会议笔记应用，在自己的电脑上录音、转写和总结通话，无需机器人入会',
    es: 'Tomador de notas de reuniones para Mac y Windows que graba, transcribe y resume las llamadas en tu equipo, sin bot en la llamada',
    pt: 'Anotador de reuniões para Mac e Windows que grava, transcreve e resume chamadas no seu computador, sem bot na chamada',
    ar: 'تطبيق لتدوين ملاحظات الاجتماعات على Mac وWindows يسجّل المكالمات وينسخها ويلخّصها على جهازك، دون انضمام أي روبوت إلى المكالمة',
    ko: '통화에 봇을 참여시키지 않고 내 컴퓨터에서 녹음, 전사, 요약하는 Mac·Windows용 회의 노트 앱',
  },
  reviewSlug: 'aloe-scribe-review',
  pqReview: {
    date: '2026-12-21',
    version: '1.4.9',
    versionSourceUrl: 'https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9',
  },
  compare: { languages: 25, realtime: true, speakerLabels: true, cpuUsable: true },
  verdict: 'Best for Mac or Windows users who want bot-free meeting notes processed on their own computer with bundled models; limited by closed source, no Linux version, a paid licence after 10 meetings, English-only summaries (per the maker), and by PromptQuorum not having tested it.',
  lastVerifiedDate: '2026-12-21',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9',
}
