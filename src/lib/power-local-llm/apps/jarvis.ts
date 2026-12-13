// Local AI App Directory — Jarvis (layer: desktop)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'jarvis',
  name: 'Jarvis',
  categories: ['voice-assistants', 'realtime-voice-agents', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'Open source',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // jarvis-mac.lovable.app states macOS 12+ and "4GB free disk space" but no documented RAM/VRAM floor; it bundles Llama 3.2 3B + Whisper + Kokoro and uses Apple Metal, "Apple Silicon recommended but Intel Macs supported" — GPU requirement unclear on Intel, checked official site + GitHub (Reezxy/Jarvis---Local-Voice-assistant), 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['audio', 'chat'],
  url: 'jarvis-mac.lovable.app',
  // Direct GitHub release download — jarvis-mac.lovable.app's own "Download" button pointed at
  // .../releases/download/v1.0.0/Jarvis-macos.dmg, which 404s; the actual release asset is named
  // Jarvis.dmg (verified via `gh api repos/Reezxy/Jarvis---Local-Voice-assistant/releases`, 2026-09-27).
  storeLinks: {
    github: 'https://github.com/Reezxy/Jarvis---Local-Voice-assistant/releases/download/v1.0.0/Jarvis.dmg',
    web: 'https://jarvis-mac.lovable.app',
  },
  tagline: {
    en: 'macOS voice assistant, local speech and LLM (Llama, Whisper, Kokoro)',
    de: 'macOS-Sprachassistent, Sprache und LLM lokal (Llama, Whisper, Kokoro)',
    fr: 'Assistant vocal macOS, voix et LLM en local (Llama, Whisper, Kokoro)',
    ja: 'macOS音声アシスタント、音声とLLMをローカル処理（Llama、Whisper、Kokoro）',
    zh: 'macOS 语音助手，语音与模型本地运行（Llama、Whisper、Kokoro）',
    es: 'Asistente de voz para macOS, voz y LLM en local (Llama, Whisper, Kokoro)',
    pt: 'Assistente de voz para macOS, voz e LLM locais (Llama, Whisper, Kokoro)',
    ar: 'مساعد صوتي لـmacOS، الصوت والنموذج محليًا (Llama وWhisper وKokoro)',
    ko: 'macOS 음성 어시스턴트, 음성과 LLM 로컬 처리(Llama, Whisper, Kokoro)',
  },
  reviewSlug: 'jarvis-mac-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-11-20; a missing key = not stated there, never false.
  // Voice-agent keys from github.com/Reezxy/Jarvis---Local-Voice-assistant README and jarvis-mac.lovable.app: "Fully local, fully offline ... No API keys. No cloud." with local Llama + faster-whisper + Kokoro
  // (fullyLocal; weights download once on first run), `barge_in.enabled` "Let the user interrupt Jarvis mid-sentence" (bargeIn), `llm.repo_id` / `filename` "Which GGUF model to load" in config.json (customLlm). Telephony not stated.
  compare: { localLlm: true, voice: true, toolUse: true, fullyLocal: true, bargeIn: true, customLlm: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-08-27', // GitHub API (latest release or push, whichever is newer), re-read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/Reezxy/Jarvis---Local-Voice-assistant',
}
