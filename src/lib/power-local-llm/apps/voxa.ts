// Local AI App Directory — Voxa (layer: desktop)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voxa',
  name: 'Voxa',
  categories: ['voice-assistants', 'realtime-voice-agents', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // askvoxa.dev: Windows (WebView2), macOS (WKWebView), Linux (WebKitGTK 4.1) — verified 2026-09-20
  worksWith: null,
  engine: 'both',
  license: 'MIT',
  price: 'free', // askvoxa.dev: MIT, no paid tier or subscription (own API keys for realtime providers) — verified 2026-09-20
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // per askvoxa.dev, checked 2026-09-13 — only build prerequisites (Rust, Node 18+) are documented, no runtime hardware/system-requirements section; depends entirely on the LLM/voice backend the user configures, no fixed floor of its own
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['audio', 'chat'],
  url: 'askvoxa.dev',
  tagline: {
    en: 'Desktop voice orb: cloud voice or your own local daemon',
    de: 'Sprach-Orb für den Desktop: Cloud-Stimme oder eigener lokaler Daemon',
    fr: 'Orbe vocal de bureau : voix cloud ou votre propre daemon local',
    ja: 'デスクトップ音声オーブ：クラウド音声か自前のローカルデーモン',
    zh: '桌面语音光球：云端语音或自建本地守护进程',
    es: 'Orbe de voz de escritorio: voz en la nube o tu propio daemon local',
    pt: 'Orbe de voz para desktop: voz na nuvem ou seu próprio daemon local',
    ar: 'كرة صوتية لسطح المكتب: صوت سحابي أو daemon محلي خاص بك',
    ko: '데스크톱 음성 오브: 클라우드 음성 또는 직접 구축한 로컬 데몬',
  },
  reviewSlug: 'voxa-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-11-20; a missing key = not stated there, never false.
  // github.com/przemekzur/voxa README and askvoxa.dev: "Realtime voice ... barge-in" (bargeIn), "bring-your-own model", Gemini Live / OpenAI Realtime / "local daemon (bring your own)" (customLlm).
  // fullyLocal stays unset: no local voice model is shipped, realtime voice needs a cloud provider or a daemon the user supplies. Telephony not stated.
  compare: { voice: true, memory: true, toolUse: true, bargeIn: true, customLlm: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-09-18', // GitHub release v1.5.0, read 2026-10-16
  lastUpstreamUpdateSource: 'https://github.com/przemekzur/voxa/releases',
}
