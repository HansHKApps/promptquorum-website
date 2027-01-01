// Local AI App Directory — NoteGen (layer: local-first Markdown notes app with AI organization; desktop and mobile).
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: notegen-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/codexu/note-gen (README, LICENSE, GitHub API, release note-gen-v0.41.0, messages folder),
// notegen.top (home page, docs: privacy, model-config, model-setup, audio, platform-compatibility, notegen-sync, business).
// Notes:
// - Locality 'hybrid': local files and local SQLite by default; AI uses user-configured OpenAI-compatible providers (templates for ChatGPT,
//   Gemini, Ollama, LM Studio) and a built-in free online model; online providers receive prompts and context (docs/privacy).
// - Status per README: desktop Beta, Android Alpha (ARM64 APK), iOS Alpha (TestFlight). Interface files in the repo: en and zh only.
// - README lists sponsor and paid-partnership providers; the business page says in-app placements are limited to model-settings presets.
// - HQ: the docs privacy page names no company or country; no separate privacy policy or terms page found (404 on /en/privacy and /en/terms).
//   hqCountry left UNSET, ask the owner.
// Last upstream update: 2026-12-27 (last commit on dev; release v0.43.0, checked 2027-01-01) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'notegen',
  name: 'NoteGen',
  categories: ['notes-integrations'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'android'],
  worksWith: ['Ollama', 'LM Studio', 'MCP'],
  engine: 'external',
  license: 'GPL-3.0',
  price: 'free', // no paid tier in the README; providers and sync services the user picks may charge separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false },
  stars: 13156, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'notegen.top',
  storeLinks: {
    web: 'https://notegen.top/en',
    github: 'https://github.com/codexu/note-gen',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases note-gen-v0.41.0 (2026-12-14) has .dmg (Apple Silicon and Intel), .msi and .exe, .AppImage, .deb, .rpm and an Android arm64 .apk; the README points iOS users to TestFlight. Checked 2026-12-22.',
  compare: { noteApp: 'NoteGen (own Markdown workspace)', localLlm: true, semanticSearch: true, chatNotes: true }, // docs: Ollama/LM Studio templates; RAG vector search; chat with notes and knowledge base
  lastUpstreamUpdate: '2026-12-27',
  lastUpstreamUpdateSource: 'https://github.com/codexu/note-gen/commits/dev',
  pqReview: { date: '2026-12-22', version: 'v0.41.0', versionSourceUrl: 'https://github.com/codexu/note-gen/releases/tag/note-gen-v0.41.0' },
  tagline: {
    en: 'Free GPL-3.0 local-first Markdown notes app for desktop and mobile that turns captured text, voice and screenshots into notes with an AI provider you configure, including Ollama and LM Studio',
    de: 'Kostenlose lokale Markdown-Notiz-App unter GPL-3.0 für Desktop und Mobilgeräte, die erfassten Text, Sprache und Screenshots mit einem selbst konfigurierten KI-Anbieter zu Notizen ordnet, auch mit Ollama und LM Studio',
    fr: 'Application de notes Markdown locale, gratuite et sous GPL-3.0, pour ordinateur et mobile, qui transforme texte, voix et captures en notes avec un fournisseur d’IA que vous configurez, y compris Ollama et LM Studio',
    ja: '収集したテキスト・音声・スクリーンショットを、自分で設定したAIプロバイダー（OllamaやLM Studioも可）でノートに整理する、デスクトップとモバイル向けの無料GPL-3.0ローカル優先Markdownノートアプリ',
    zh: '免费的 GPL-3.0 本地优先 Markdown 笔记应用，支持桌面和移动端，用你自行配置的 AI 提供商（包括 Ollama 和 LM Studio）把采集的文字、语音和截图整理成笔记',
    es: 'App de notas Markdown local, gratuita y GPL-3.0 para escritorio y móvil que convierte texto, voz y capturas en notas con un proveedor de IA que configuras, incluidos Ollama y LM Studio',
    pt: 'App de notas Markdown local, gratuito e GPL-3.0 para desktop e celular que transforma texto, voz e capturas de tela em notas com um provedor de IA que você configura, inclusive Ollama e LM Studio',
    ar: 'تطبيق ملاحظات Markdown محلي أولًا ومجاني بترخيص GPL-3.0 لسطح المكتب والجوال، يحوّل النص والصوت ولقطات الشاشة الملتقطة إلى ملاحظات بمزوّد ذكاء اصطناعي تضبطه، بما في ذلك Ollama وLM Studio',
    ko: '수집한 텍스트·음성·스크린샷을 직접 설정한 AI 제공자(Ollama, LM Studio 포함)로 노트로 정리하는 데스크톱·모바일용 무료 GPL-3.0 로컬 우선 Markdown 노트 앱',
  },
  reviewSlug: 'notegen-review',
  lastVerifiedDate: '2026-12-22',
}
