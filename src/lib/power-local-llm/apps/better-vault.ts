// Local AI App Directory — better-vault (layer: desktop and web research notebook, bring-your-own-model NotebookLM alternative)
// Added 2026-12-25 in the 158-app intake. Facts read 2026-12-25 from github.com/better-vault/better-vault (README, LICENSE, v0.14.0 release and assets)
// and www.better-vault.dev (/privacy updated 2026-11-19, /terms, /pricing, /docs/faq, /docs/providers, /docs/desktop, /download). No hands-on testing.
// Maker per privacy policy: "Khalid Abdi and its contributors"; no company address, country or impressum found: no HQ flag.
// Freshness: v0.14.0 published 2026-12-15 (new features); repository created 2026-10-23; not stale.
// Open owner item: docs/providers lists a desktop "Continue with ChatGPT" option that uses a ChatGPT subscription instead of an API key; not the app's main function, not described in the review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'better-vault',
  name: 'better-vault',
  categories: ['document-pdf-chat', 'personal-assistants'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // notebooks stay on the device; cloud providers (own key) receive question + source passages; only Ollama or LM Studio keep sources on the machine per the FAQ
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic', 'Google Gemini', 'MCP'],
  engine: 'external', // models come from the user's key or from Ollama / LM Studio; no built-in engine
  license: 'MIT', // LICENSE file text is MIT (GitHub API reports NOASSERTION), read 2026-12-25
  price: 'freemium', // free with own key or local model; Pro $4.99/month, Max $9.99/month per better-vault.dev/pricing
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 171, // github.com/better-vault/better-vault via GitHub API, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat'],
  mcpSupport: true, // pricing page: MCP for Claude Code, Cursor and Codex
  url: 'better-vault.dev',
  storeLinks: {
    github: 'https://github.com/better-vault/better-vault',
    web: 'https://better-vault.dev',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v0.14.0 ships installers (mac-arm64.dmg, mac-x64.dmg, win-x64.exe, linux AppImage and .deb) and the download page lists macOS 12+, Windows 10/11 and Ubuntu 22.04 or Debian 12+; a model (API key, hosted plan, or Ollama or LM Studio) still has to be connected',
  tagline: {
    en: 'Open-source, bring-your-own-model notebook that chats with your sources with citations and builds reports, flashcards and slide decks',
    de: 'Open-Source-Notizbuch mit eigenem Modell, das mit Ihren Quellen mit Quellenangaben chattet und Berichte, Karteikarten und Foliensätze erstellt',
    fr: 'Carnet open source avec votre propre modèle, qui discute avec vos sources avec citations et crée rapports, fiches et présentations',
    ja: '自分のモデルを使うオープンソースのノート。ソースと引用付きでチャットし、レポート、フラッシュカード、スライドを作成',
    zh: '开源的自带模型笔记本，基于你的资料带引用对话，并生成报告、闪卡和幻灯片',
    es: 'Cuaderno de código abierto con tu propio modelo que chatea con tus fuentes con citas y crea informes, tarjetas y presentaciones',
    pt: 'Caderno de código aberto com seu próprio modelo que conversa com suas fontes com citações e cria relatórios, flashcards e apresentações',
    ar: 'دفتر مفتوح المصدر بنموذجك الخاص يدردش مع مصادرك مع الاستشهادات وينشئ تقارير وبطاقات وعروض شرائح',
    ko: '직접 고른 모델로 소스와 인용 채팅을 하고 보고서, 플래시카드, 슬라이드를 만드는 오픈소스 노트북',
  },
  reviewSlug: 'better-vault-review',
  // Comparison attributes (document-chat segment) from README/site on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true },
  pqReview: {
    date: '2026-12-25',
    version: '0.14.0',
    versionSourceUrl: 'https://github.com/better-vault/better-vault/releases/tag/v0.14.0',
  },
  verdict: 'Best for people who want a free NotebookLM-style notebook and will use Ollama or LM Studio for private sources; limited by cloud keys sending source passages to the provider, Web mode needing a cloud model, optional plans that bring an account and a hosted model, and behavior PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-15', // v0.14.0 release, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/better-vault/better-vault/releases/tag/v0.14.0',
}
