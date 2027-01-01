// Local AI App Directory — Vexa by Vexa.ai Inc. (layer: self-hostable meeting bot and transcription API)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no founder badge. Not installed or tested.
// Facts read 2026-12-25: github.com/Vexa-ai/vexa (README, deploy/transcription, releases, commits), docs.vexa.ai (architecture/evaluation,
// security-compliance, deployment, quickstart), vexa.ai (security, pricing, legal/privacy, legal/terms, legal/subprocessors).
// Last upstream update: 2026-12-27 (tag v1.0.2, checked 2027-01-01). Earlier: 2026-12-25 (commit "compose, lite: a fresh install pulls images that exist", #2136); latest release v0.12.28 (2026-10-09).
// HQ: US — legal/terms: "Vexa.ai Inc., a Delaware corporation".

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vexa',
  name: 'Vexa',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['web', 'cli'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted with own STT and LLM endpoints nothing has to leave; the quickstart uses hosted STT and a hosted service exists
  platforms: ['linux', 'mac', 'win', 'selfhosted'],
  worksWith: ['Whisper'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 3116,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'agent', 'serve'],
  url: 'vexa.ai',
  storeLinks: {
    web: 'https://vexa.ai',
    github: 'https://github.com/Vexa-ai/vexa',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README + docs.vexa.ai/deployment: git clone, make all (Docker engine 26+), transcription token or self-hosted STT unit; checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'US',
  hqCountrySource: 'https://vexa.ai/legal/terms',
  tagline: {
    en: 'Apache-2.0 meeting bot and transcription API for Google Meet and Microsoft Teams (Zoom support in progress) that you can host yourself',
    de: 'Meeting-Bot und Transkriptions-API unter Apache 2.0 für Google Meet und Microsoft Teams (Zoom in Arbeit), selbst hostbar',
    fr: 'Bot de réunion et API de transcription sous Apache 2.0 pour Google Meet et Teams (Zoom en cours), auto-hébergeable',
    es: 'Bot de reuniones y API de transcripción con licencia Apache 2.0 para Google Meet y Teams (Zoom en desarrollo), autoalojable',
    pt: 'Bot de reuniões e API de transcrição sob Apache 2.0 para Google Meet e Teams (Zoom em desenvolvimento), auto-hospedável',
    ja: 'Google MeetとTeams対応（Zoomは対応途中）のApache 2.0の会議ボット兼文字起こしAPI。セルフホスト可能',
    zh: '支持 Google Meet 和 Teams（Zoom 支持进行中）的 Apache 2.0 会议机器人与转写 API，可自托管',
    ar: 'روبوت اجتماعات وواجهة نسخ صوتي بترخيص Apache 2.0 لـ Google Meet وTeams (دعم Zoom قيد العمل)، ويمكن استضافته ذاتياً',
    ko: 'Google Meet, Teams용(Zoom 지원 진행 중) Apache 2.0 회의 봇 겸 전사 API. 직접 호스팅 가능',
  },
  reviewSlug: 'vexa-review',
  pqReview: { date: '2026-12-25', version: '0.12.28', versionSourceUrl: 'https://github.com/Vexa-ai/vexa/releases' },
  compare: { realtime: true, speakerLabels: true, apiServer: true, cpuUsable: true },
  verdict: 'Best for developers and IT teams that want a self-hosted meeting bot API; set your own speech-to-text endpoint if audio must stay inside, and handle consent, encryption and agent network limits yourself.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-27',
  lastUpstreamUpdateSource: 'https://github.com/Vexa-ai/vexa/commits/main',
}
