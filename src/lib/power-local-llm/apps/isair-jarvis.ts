// Local AI App Directory — Jarvis by isair (layer: desktop voice assistant)
// Added 2026-12-25 from the owner's app list. No maker outreach — independent PromptQuorum entry; no founder badge.
// NOT the same project as apps/jarvis.ts (Reezxy, macOS only), hence the slug 'isair-jarvis'.
// Facts verified 2026-12-25 against barissencan.com/jarvis (home, privacy, getting-started; robots.txt empty) and
// github.com/isair/jarvis (README, LICENSE, releases, commits, issues). No imprint; no page names a country -> hqCountry left unset.
// Last upstream update: 2026-12-20 (release v2.10.1 and commits) -> NOT stale.
// Licence: custom "Jarvis AI Assistant License", free for non-commercial use only.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'isair-jarvis',
  name: 'Jarvis (isair)',
  categories: ['voice-assistants', 'realtime-voice-agents', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'OpenAI-compatible', 'MCP', 'Whisper', 'Piper'],
  engine: 'external',
  license: 'Source-available (non-commercial)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2524,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'chat', 'agent'],
  url: 'ilyssa-software.github.io/jarvis',
  storeLinks: {
    web: 'https://ilyssa-software.github.io/jarvis/',
    github: 'https://github.com/isair/jarvis',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Release v2.10.1 assets: Jarvis-macOS-arm64.zip, Jarvis-macOS-x64.zip, Jarvis-Windows-x64.zip, Jarvis-Linux-x64.tar.gz; needs Ollama or an OpenAI-compatible server; checked 2026-12-25',
  tagline: {
    en: 'Local voice assistant for desktop, free for non-commercial use; dictation is unavailable on macOS 26+',
    de: 'Lokaler Sprachassistent für den Desktop, nicht kommerziell kostenlos; kein Diktat ab macOS 26',
    fr: 'Assistant vocal local pour ordinateur, gratuit en usage non commercial ; pas de dictée dès macOS 26',
    es: 'Asistente de voz local de escritorio, gratis para uso no comercial; sin dictado desde macOS 26',
    pt: 'Assistente de voz local para desktop, grátis para uso não comercial; sem ditado no macOS 26+',
    ja: 'デスクトップ向けローカル音声アシスタント。非商用は無料、口述はmacOS 26以降で利用不可',
    zh: '桌面本地语音助手，非商业使用免费；macOS 26 及以上无法听写',
    ar: 'مساعد صوتي محلي للحاسوب، مجاني للاستخدام غير التجاري؛ لا إملاء على macOS 26 وما بعده',
    ko: '데스크톱용 로컬 음성 비서. 비상업적 사용은 무료이며 macOS 26 이상에서는 받아쓰기 불가',
  },
  reviewSlug: 'isair-jarvis-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.10.1',
    versionSourceUrl: 'https://github.com/isair/jarvis/releases/tag/v2.10.1',
  },
  compare: { localLlm: true, voice: true, memory: true, toolUse: true, fullyLocal: true, bargeIn: true, customLlm: true },
  verdict: 'Best for personal users who want a conversation-aware voice assistant on local models; limited by a non-commercial licence, no dictation on macOS 26 or later and no mobile app.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://github.com/isair/jarvis/releases/tag/v2.10.1',
}
