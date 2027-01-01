// Local AI App Directory — Raycast (layer: desktop launcher with AI chat, AI commands and optional local models via Ollama; Mac, Windows, iPhone)
// Added 2026-12-24 from the owner's list (the list entry is only a pointer, not a source). NOT hands-on tested. Review: raycast-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: manual.raycast.com (/ai, /ai/local-models, /ai/raycast-ai-privacy-security, /ai/custom-providers, /ai/ai-credits, /ai/model-context-protocol, /ai/dictation),
// raycast.com (home, /pricing, /changelog and /changelog/macos, /windows, /ios, /privacy, /terms-of-service), iTunes lookup id6503428327 (iOS 1.5.11, 2026-12-19, free),
// GitHub API raycast/extensions (MIT, 7.9k stars not typed anywhere).
// Scope of the review: the AI features, and which of them can use local models. Per the maker's Local Models page (a Raycast Pro feature): models installed through Ollama
// work in Quick AI, AI Chat and AI Commands; "Conversations with local models stay on your machine and don't use AI credits"; the Extension AI API and Emoji Search still use Raycast AI;
// server-side tools such as image generation still use a Raycast AI model (internet + credits); Quick Fix always runs on Raycast AI. Everything else (Raycast AI models from OpenAI, Anthropic and others, dictation by ElevenLabs,
// BYOK for Anthropic/Google/OpenAI via Raycast servers) is cloud per the maker -> hybrid. The manual's text version (ai/local-models.md, read 2027-01-01) lists Local Models for Mac and Windows; no minimum hardware stated.
// Price (raycast.com/pricing, USD, read 2026-12-24): Free $0 (no AI); Pro $10/month or $96/year (500 credits, local models, MCP, dictation); Plus $20/$192; Max $50/$480.
// Licence: proprietary app (no public app repository found); extensions are published in the MIT-licensed github.com/raycast/extensions.
// HQ: terms of service name Raycast Technologies Ltd., "a private limited company registered in England and Wales", registered address Altrincham, Cheshire, UK, English law -> GB.
// The App Store seller is "Raycast Technologies Inc" (a differently named entity); the privacy policy and terms name the Ltd, so the flag follows the terms.
// Last upstream update: 2026-12-18 (macOS v2.18 on raycast.com/changelog/macos); Windows page lists v2.18.1.0, iOS 1.5.11 (2026-12-19) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'raycast',
  name: 'Raycast',
  categories: ['hotkey-menubar-assistants', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid', // Raycast AI models run in the cloud per the maker; Local Models (Pro) use Ollama on the user's machine, so hybrid
  platforms: ['mac', 'win', 'ios'], // Mac (macOS Tahoe, Apple Silicon per the home page), Windows 10+, iPhone; Local Models: Mac and Windows per manual.raycast.com/ai/local-models.md
  worksWith: ['Ollama', 'MCP', 'OpenRouter', 'Claude Code', 'Codex'],
  engine: 'external', // local models run in Ollama, which Raycast starts; no model engine of its own
  license: 'Proprietary (closed source)', // no public app repository found; extensions are MIT in github.com/raycast/extensions
  price: 'freemium', // Free $0 without AI; AI incl. Local Models needs Pro $10/month or $96/year (raycast.com/pricing, 2026-12-24)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Local Models page: performance depends on hardware and model size; no minimum stated
  stars: null, // no public repository for the app
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat', 'agent'],
  mcpSupport: true, // manual.raycast.com/ai/model-context-protocol: MCP client plus Raycast MCP Server (Pro)
  url: 'raycast.com',
  storeLinks: {
    web: 'https://www.raycast.com',
    appStore: 'https://apps.apple.com/app/id6503428327',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'ios'],
  installEvidence: 'raycast.com home page checked 2026-12-24: "Download for Mac" button (macOS Tahoe and Apple Silicon required) plus a Homebrew option; /windows lists v2.18.1.0 for Windows 10+ with Microsoft Store and "winget install raycast"; App Store listing id6503428327 (free). Local models additionally need the Ollama app (manual page).',
  hqCountry: 'GB',
  hqCountrySource: 'https://www.raycast.com/terms-of-service', // Raycast Technologies Ltd., registered in England and Wales, Altrincham UK, English law
  tagline: {
    en: 'Mac and Windows launcher with AI chat and AI commands; Pro plan adds local models through Ollama next to cloud models, from $10 a month',
    de: 'Launcher für Mac und Windows mit KI-Chat und KI-Befehlen; der Pro-Tarif ergänzt lokale Modelle über Ollama neben Cloud-Modellen, ab 10 $ im Monat',
    fr: 'Lanceur pour Mac et Windows avec chat IA et commandes IA ; l’offre Pro ajoute des modèles locaux via Ollama à côté des modèles cloud, dès 10 $ par mois',
    ja: 'MacとWindows向けのランチャー。AIチャットとAIコマンドを備え、Proプランでクラウドモデルに加えOllama経由のローカルモデルも利用可能（月10ドルから）',
    zh: '适用于 Mac 和 Windows 的启动器，带 AI 聊天和 AI 命令；Pro 方案在云端模型之外支持通过 Ollama 使用本地模型，每月 $10 起',
    es: 'Lanzador para Mac y Windows con chat de IA y comandos de IA; el plan Pro añade modelos locales mediante Ollama junto a los modelos en la nube, desde 10 $ al mes',
    pt: 'Lançador para Mac e Windows com chat de IA e comandos de IA; o plano Pro adiciona modelos locais via Ollama ao lado dos modelos na nuvem, a partir de US$ 10 por mês',
    ar: 'مشغّل تطبيقات لأنظمة Mac وWindows مع دردشة ذكاء اصطناعي وأوامر ذكاء اصطناعي؛ تضيف خطة Pro نماذج محلية عبر Ollama إلى جانب النماذج السحابية، بدءًا من 10 دولارات شهريًا',
    ko: 'Mac과 Windows용 런처. AI 채팅과 AI 명령을 제공하며, Pro 요금제에서 클라우드 모델과 함께 Ollama를 통한 로컬 모델도 사용 가능(월 10달러부터)',
  },
  // Comparison attributes (personal-assistants segment): each value read on the maker's pages 2026-12-24; a missing key = not stated, never false.
  // localLlm: Local Models page (Ollama); voice: Dictation page (speech to text, input only); memory: privacy page ("Memory", Projects share memory between chats); toolUse: AI Extensions and MCP.
  compare: { localLlm: true, voice: true, memory: true, toolUse: true },
  reviewSlug: 'raycast-review',
  pqReview: {
    date: '2026-12-24',
    version: '2.18',
    versionSourceUrl: 'https://www.raycast.com/changelog/macos',
  },
  verdict: 'Best for Mac users who already work in Raycast and want Quick AI, AI Chat and AI Commands to use models from Ollama on their own machine; limited by the Pro subscription that local models also need, closed source, cloud-based dictation and server-side tools, and Local Models listed for Mac and Windows only, none of which PromptQuorum tested.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-18', // macOS v2.18 changelog entry (December 18, 2026), read 2026-12-24
  lastUpstreamUpdateSource: 'https://www.raycast.com/changelog/macos',
}
