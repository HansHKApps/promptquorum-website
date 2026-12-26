// Local AI App Directory — Reply Better AI by Antnan (free MIT browser extension for Chrome and Firefox: rewrites drafts and writes replies in text fields)
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: replybetterai.com (home, /on-device-ai, /ollama, /privacy updated 2026-11-07), github.com/dantnan/reply-better-ai (README, docs/local-llm-setup.md, releases, license),
// addons.mozilla.org API (version 1.8.0, last updated 2026-11-08).
// HQ: no flag. The privacy policy names no entity address, country or governing law; the maker is shown as Antnan.
// Locality 'hybrid': on-device Gemini Nano (desktop Chrome) or own Ollama / LM Studio server, or cloud engines Groq / OpenRouter with the user's own key.
// Last upstream update: 2026-11-08 (release v1.8.1) -> NOT stale (47 days).
// No compare block: the writing segment in compare-schema.ts does not list reply-better-ai by name.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'reply-better-ai',
  name: 'Reply Better AI',
  categories: ['writing-email'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'Gemini Nano', 'Groq', 'OpenRouter', 'Chrome', 'Firefox'],
  engine: 'both',
  license: 'MIT', // GitHub license file, 2026-12-25
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'replybetterai.com',
  storeLinks: {
    web: 'https://replybetterai.com',
    github: 'https://github.com/dantnan/reply-better-ai',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the README and replybetterai.com link the Chrome Web Store and Firefox Add-ons listings; the Firefox listing shows version 1.8.0 last updated 2026-11-08',
  tagline: {
    en: 'Free browser extension that rewrites drafts and writes replies in text fields, with Chrome on-device Gemini Nano, your own Ollama or LM Studio server, or your own Groq or OpenRouter key',
    de: 'Kostenlose Browser-Erweiterung, die Entwürfe überarbeitet und Antworten in Textfeldern verfasst, mit Gemini Nano in Chrome, eigenem Ollama- oder LM-Studio-Server oder eigenem Groq- oder OpenRouter-Schlüssel',
    fr: "Extension de navigateur gratuite qui réécrit les brouillons et rédige des réponses dans les champs de texte, avec Gemini Nano dans Chrome, votre serveur Ollama ou LM Studio, ou votre clé Groq ou OpenRouter",
    es: 'Extensión de navegador gratuita que reescribe borradores y redacta respuestas en campos de texto, con Gemini Nano en Chrome, tu servidor de Ollama o LM Studio, o tu clave de Groq u OpenRouter',
    pt: 'Extensão de navegador gratuita que reescreve rascunhos e redige respostas em campos de texto, com Gemini Nano no Chrome, seu servidor Ollama ou LM Studio, ou sua chave do Groq ou OpenRouter',
    ja: 'テキスト欄で下書きを書き直し返信を作成する無料のブラウザ拡張機能。ChromeのGemini Nano、自分のOllamaやLM Studioサーバー、自分のGroqやOpenRouterのキーを利用可能',
    zh: '免费浏览器扩展，可在文本框中改写草稿并撰写回复；支持 Chrome 设备端 Gemini Nano、自有 Ollama 或 LM Studio 服务器，或自备 Groq、OpenRouter 密钥',
    ar: 'إضافة مجانية للمتصفح تعيد صياغة المسودات وتكتب الردود في حقول النص، عبر Gemini Nano في Chrome أو خادم Ollama أو LM Studio الخاص بك أو مفتاح Groq أو OpenRouter الخاص بك',
    ko: '텍스트 입력란에서 초안을 다듬고 답장을 작성하는 무료 브라우저 확장 프로그램. Chrome의 Gemini Nano, 직접 운영하는 Ollama·LM Studio 서버, 본인의 Groq·OpenRouter 키 사용 가능',
  },
  mcpSupport: false,
  reviewSlug: 'reply-better-ai-review',
  pqReview: { date: '2026-12-25', version: '1.8.1', versionSourceUrl: 'https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1' },
  verdict: 'Best for desktop Chrome or Firefox users who want to polish short messages with a free on-device or local model; the on-device mode lists 22 GB of free disk and the local server needs a CORS setting.',
  compare: { summarize: true, ollama: true, customEndpoint: true, mcp: false },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-08',
  lastUpstreamUpdateSource: 'https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1',
}
