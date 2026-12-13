// Local AI App Directory — Osaurus (layer: desktop)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'osaurus',
  name: 'Osaurus',
  categories: ['general-chat-clients', 'runtimes-managers'],
  interfaces: ['desktop'],
  exposesApi: true, // OpenAI-/Ollama-compatible API server documented — checked 2026-11-01: https://raw.githubusercontent.com/osaurus-ai/osaurus/main/README.md
  locality: 'local',
  platforms: ['mac', 'win'], // Windows 11 app (Microsoft Store) — https://osaurus.ai/windows, read 2026-12-13
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // per osaurus.ai: a native macOS app with a native inference engine "built for Apple Silicon" for local models, alongside Ollama/MLX/LM Studio backends and cloud providers; no numeric RAM minimum is published, but its own local-inference path requires Apple Silicon's GPU, not CPU-only — verified 2026-09-13
  stars: null,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['chat'],
  url: 'osaurus.ai',
  tagline: {
    en: 'Native Mac and Windows app that runs local models and agents',
    de: 'Native Mac- und Windows-App für lokale Modelle und Agenten',
    fr: 'App native Mac et Windows pour modèles locaux et agents',
    ja: 'ローカルモデルとエージェントを動かすMac・Windows対応ネイティブアプリ',
    zh: '运行本地模型与智能体的 Mac 和 Windows 原生应用',
    es: 'App nativa para Mac y Windows con modelos locales y agentes',
    pt: 'App nativo para Mac e Windows com modelos locais e agentes',
    ar: 'تطبيق أصلي لـ Mac وWindows يشغّل نماذج محلية ووكلاء',
    ko: '로컬 모델과 에이전트를 실행하는 Mac·Windows 네이티브 앱',
  },
  reviewSlug: 'osaurus-ai-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { desktopApp: true, builtInEngine: true, ollama: true, mcp: true, fileChat: true, voice: true, openaiApi: true, headless: true },
  lastVerifiedDate: null, // TODO: not derivable from source article
  lastUpstreamUpdate: '2026-12-13', // GitHub API (latest release 1.0.21 of 2026-12-11 or last push, whichever is newer), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/osaurus-ai/osaurus',
}
