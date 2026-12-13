// Local AI App Directory — ToolNeuron (layer: mobile)
// Verified against the project's GitHub repo (github.com/Siddhesh2377/ToolNeuron,
// README + GitHub API metadata fetched 2026-09-12) rather than the Play Store
// listing alone — the listing's own "License" field is not reliable (an initial
// pass had this as Apache-2.0; the repo's actual LICENSE file and GitHub API
// both confirm MIT).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'toolneuron',
  name: 'ToolNeuron',
  categories: ['general-chat-clients', 'document-pdf-chat', 'image-generation'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['android'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // per github.com/Siddhesh2377/ToolNeuron README, checked 2026-09-13 — states minSdk 31/compileSdk 37 and arm64-v8a/x86_64 ABIs but no minimum device RAM; on-device GGUF model loaded by the user determines the real floor, no fixed floor of its own
  stars: 488, // GitHub stars, per api.github.com/repos/Siddhesh2377/ToolNeuron, 2026-12-13
  addedDate: '2026-09-12',
  status: 'listed',
  uses: ['phone', 'chat', 'docs', 'image', 'audio'],
  url: 'tool-neuron.vercel.app',
  installEffort: 'installer', // see InstallEffortKey in ./types.ts
  installEvidence: 'README links the Play Store listing; Releases v3.0 ships app-release.apk; tool-neuron.vercel.app ("Free Offline AI for Android") has a /download page. checked 2026-10-09',
  storeLinks: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.dark.tool_neuron',
    github: 'https://github.com/Siddhesh2377/ToolNeuron',
    web: 'https://tool-neuron.vercel.app/',
  },
  tagline: {
    en: 'Open-source (MIT), encrypted Android app for on-device AI chat, document RAG, and voice',
    de: 'Open-Source-Android-App (MIT) für verschlüsselten On-Device-KI-Chat, Dokument-RAG und Sprache',
    fr: "Application Android open source (MIT) et chiffrée pour chat IA local, RAG documentaire et voix",
    ja: 'オンデバイスAIチャット・ドキュメントRAG・音声に対応した暗号化オープンソース(MIT)Androidアプリ',
    zh: '支持设备端AI聊天、文档RAG与语音的开源(MIT)加密Android应用',
    es: 'App Android open source (MIT) y cifrada para chat de IA local, RAG de documentos y voz',
    pt: 'App Android open source (MIT) e criptografado para chat de IA local, RAG de documentos e voz',
    ar: 'تطبيق أندرويد مفتوح المصدر (MIT) ومشفّر للدردشة مع الذكاء الاصطناعي محليًا، وRAG للمستندات، والصوت',
    ko: '온디바이스 AI 채팅, 문서 RAG, 음성을 지원하는 오픈소스(MIT) 암호화 안드로이드 앱',
  },
  reviewSlug: 'toolneuron-review',
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { apiServer: true, voice: true, offline: true, importModels: true, visionInput: true },
  lastVerifiedDate: null,
  lastUpstreamUpdate: '2026-11-26', // GitHub API (latest push 2026-11-26; latest release v3.0 2026-05-16), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/Siddhesh2377/ToolNeuron',
}
