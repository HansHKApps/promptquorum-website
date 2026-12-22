// Local AI App Directory — NextChat (layer: webui)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nextchat',
  name: 'NextChat',
  categories: ['general-chat-clients'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['web', 'selfhosted', 'win', 'mac', 'linux', 'ios'], // README: web/self-host, Desktop App (Win/macOS/Linux; newest release with installers v2.15.8), iOS app linked from the README (not verified whether it needs the hosted NextChatAI service; its App Store listing says bring your own API keys); no Android build found
  worksWith: ['Ollama', 'OpenAI API', 'LocalAI'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // self-hosted app is free; hosted NextChatAI (pay-as-you-go per repo description) and Enterprise Edition (contact only) priced separately, not reviewed; schema has no price-note field
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // per github.com/ChatGPTNextWeb/NextChat README: a ~5MB compact client / ~100kb first-screen web app that only calls a configured LLM API (OpenAI-compatible, RWKV-Runner, LocalAI, etc.) — it never runs inference itself, so no GPU/VRAM of its own; verified 2026-09-13
  stars: 88986, // GitHub API 2026-12-22
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['chat'],
  url: 'github.com/ChatGPTNextWeb/NextChat',
  tagline: {
    en: 'Lightweight web chat, simple deployment',
    de: 'Schlanker Web-Chat, einfaches Deployment',
    fr: 'Chat web léger, déploiement simplifié',
    ja: '軽量Webチャット。シンプルなデプロイ',
    zh: '轻量级Web聊天，部署简单',
    es: 'Chat web ligero, despliegue sencillo',
    pt: 'Chat web leve, implantação simples',
    ar: 'دردشة ويب خفيفة الوزن، نشر بسيط',
    ko: '간단한 배포가 가능한 경량 웹 채팅',
  },
  reviewSlug: 'nextchat-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: { date: '2026-12-22', version: 'v2.16.1', versionSourceUrl: 'https://github.com/ChatGPTNextWeb/NextChat/releases/tag/v2.16.1' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { dockerDeploy: true, customEndpoint: true, mcp: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-10-20', // GitHub API (latest release v2.16.1 on 2025-07-29 or push, whichever is newer), re-read 2026-12-22 (no newer push)
  lastUpstreamUpdateSource: 'https://github.com/ChatGPTNextWeb/NextChat',
}
