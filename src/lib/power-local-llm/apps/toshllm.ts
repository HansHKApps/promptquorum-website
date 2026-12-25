// Local AI App Directory — ToshLLM (layer: native macOS app for local LLMs on Intel Macs with AMD GPUs)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25: toshllm.com (home, docs, contribute, support, contact), GitHub engeldlgado/toshllm (README, LICENSE GPL-3.0, release v0.89.0, API).
// Release v0.89.0 published 2026-12-08; last commit 2026-12-07 -> not stale.
// HQ: not set. Individual maintainer; toshllm.com has no privacy policy, terms or impressum (all 404); no country stated.
// Compare: desktop-chat segment keys (builtInEngine, mcp, voice) and runtimes-managers keys (openaiApi, desktopApp, modelLibrary) from the README, same shape as lm-studio/jan.
// Currency: free app, no money amounts in the review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'toshllm',
  name: 'ToshLLM',
  categories: ['general-chat-clients', 'runtimes-managers'],
  interfaces: ['desktop'],
  locality: 'local', // maker states chats never leave the machine; optional benchmark sharing sends data to the maker's site after confirmation
  platforms: ['mac'],
  worksWith: ['llama.cpp', 'Hugging Face', 'Whisper'],
  engine: 'builtin', // bundled patched llama.cpp engine
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: 16, vramGb: null, cpuOnly: false, variesByModel: true }, // README: 16 GB RAM minimum, 32 GB recommended; AMD GPU with Metal required
  stars: 318, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'image', 'audio', 'serve'],
  mcpSupport: true,
  url: 'toshllm.com',
  storeLinks: {
    web: 'https://toshllm.com',
    github: 'https://github.com/engeldlgado/toshllm',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: the README gives a .dmg from GitHub releases to drag into Applications; from 0.86.5 it is signed and notarized by Apple, and no Homebrew or Python is needed.',
  tagline: {
    en: 'Free native macOS app that runs local LLMs on Intel Macs with AMD GPUs, with chat, an OpenAI-style API and MCP; beta, speeds are the maker\'s',
    de: 'Kostenlose native macOS-App für lokale LLMs auf Intel-Macs mit AMD-GPU, mit Chat, OpenAI-API und MCP; Beta, Tempo laut Entwickler',
    es: 'App nativa gratuita de macOS para LLM locales en Mac Intel con GPU AMD, con chat, API tipo OpenAI y MCP; beta, velocidades del autor',
    fr: 'Appli macOS native gratuite pour LLM locaux sur Mac Intel avec GPU AMD, avec chat, API type OpenAI et MCP ; bêta, vitesses de l\'auteur',
    ja: 'AMD GPU搭載のIntel Mac向け無料ネイティブmacOSアプリ。チャット、OpenAI互換API、MCPに対応。ベータ版で速度は開発者の数値',
    pt: 'App nativo gratuito de macOS para LLMs locais em Macs Intel com GPU AMD, com chat, API estilo OpenAI e MCP; beta, velocidades do autor',
    ar: 'تطبيق macOS أصلي مجاني لنماذج محلية على Mac Intel ببطاقة AMD، مع دردشة وواجهة بنمط OpenAI وMCP؛ بيتا والسرعات من المطوّر',
    zh: '面向配备 AMD 显卡的 Intel Mac 的免费原生 macOS 应用，含聊天、OpenAI 风格 API 和 MCP；测试版，速度为开发者数据',
    ko: 'AMD GPU를 단 Intel Mac용 무료 네이티브 macOS 앱. 채팅, OpenAI 호환 API, MCP 지원. 베타이며 속도는 개발자 수치',
  },
  reviewSlug: 'toshllm-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.89.0',
    versionSourceUrl: 'https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0',
  },
  compare: { builtInEngine: true, mcp: true, voice: true, openaiApi: true, desktopApp: true, modelLibrary: true },
  verdict: 'Best for owners of Intel Macs with AMD graphics who want local models on the GPU with an OpenAI-style API; limited by its narrow hardware target, beta status, speed figures from the maker\'s own card and no tests by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-08',
  lastUpstreamUpdateSource: 'https://github.com/engeldlgado/toshllm/releases/tag/v0.89.0 (release 2026-12-08; last commit 2026-12-07)',
}
