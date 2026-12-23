// Local AI App Directory — Chatbox (layer: webui)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chatbox',
  name: 'Chatbox',
  categories: ['general-chat-clients'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'web'], // chatboxai.app/en: "Cross-platform apps for Windows, macOS, Linux, iOS, Android, and web" (read 2026-12-22)
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'GPL 3.0', // per repo README; chatboxai.app/terms describe extra commercial conditions (read 2026-12-23)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // official site (chatboxai.app) states no minimum RAM/hardware across its Windows/macOS/Linux/iOS/Android/web builds; floor depends on the model backend configured, verified 2026-09-13
  stars: 42839, // GitHub API 2026-12-23
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['chat'],
  url: 'chatboxai.app',
  tagline: {
    en: 'Cross-platform desktop and web client',
    de: 'Plattformübergreifender Desktop- und Web-Client',
    fr: 'Client bureau et web multiplateforme',
    ja: 'クロスプラットフォームのデスクトップ・Webクライアント',
    zh: '跨平台桌面与Web客户端',
    es: 'Cliente multiplataforma de escritorio y web',
    pt: 'Cliente multiplataforma de desktop e web',
    ar: 'عميل متعدد المنصات لسطح المكتب والويب',
    ko: '크로스플랫폼 데스크톱 및 웹 클라이언트',
  },
  reviewSlug: 'chatbox-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site and release notes (Ollama in README, MCP and file conversation in 1.21-1.24 notes) on 2026-11-19; a missing key = not stated there, never false.
  compare: { ollama: true, mcp: true, fileChat: true },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-18', // GitHub API, latest release v1.25.1 on 2026-12-18, read 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/chatboxai/chatbox',
}
