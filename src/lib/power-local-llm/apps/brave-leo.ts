// Local AI App Directory — Brave Leo (layer: browser AI assistant built into the Brave browser; optional local model via "Bring your own model").
// Added 2026-12-22 on an owner request (brave.com/leo). Facts read 2026-12-22 from: brave.com/leo (summarize / translate / analyze PDFs and Google Docs, Free and Premium
// tiers with Mixtral, Anthropic Claude and Meta Llama models, "bring your own model" with local or remote endpoints, no account required), brave.com/blog/byom-nightly
// (BYOM on desktop, requests go from the device to the endpoint, Ollama steps: `ollama pull llama3`, Settings > Leo > Bring your own model, endpoint
// http://localhost:11434/v1/chat/completions, API key optional), brave.com/privacy/browser (Leo receives prompt, page content and titles/URLs of open non-private tabs; no retention of
// prompts/responses on servers, no model training; chat history stored locally; "Brave is based in the USA", San Francisco address) and the GitHub API for
// brave/brave-browser (MPL-2.0, release v1.101.68 published 2026-12-22, last commit 2026-12-22). Mobile BYOM was not confirmed. Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'brave-leo',
  name: 'Brave Leo',
  categories: ['browser-sidebars'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // default Leo models run on Brave's servers; desktop "Bring your own model" can point at a local Ollama endpoint, data then stays on the device
  platforms: ['win', 'mac', 'linux', 'ios', 'android'],
  worksWith: ['Ollama', 'OpenAI-compatible APIs'],
  engine: 'external', // local inference is done by Ollama or another endpoint the user adds
  license: 'MPL-2.0', // brave/brave-browser repository
  price: 'freemium', // Free tier plus Leo Premium (price not listed on brave.com/leo)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // BYOM blog suggests an 8 GB RAM laptop for llama3 via Ollama, no fixed requirement
  stars: 24568, // github.com/brave/brave-browser, GitHub API 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['chat'],
  url: 'brave.com/leo',
  storeLinks: {
    web: 'https://brave.com/leo',
    github: 'https://github.com/brave/brave-browser',
    appStore: 'https://apps.apple.com/us/app/brave-private-web-browser-vpn/id1052879175',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.brave.browser',
  },
  installEffort: 'installer',
  installEvidence: 'brave.com/download (checked 2026-12-22) and the v1.101.68 GitHub release list a Windows setup, macOS dmg/pkg and Linux deb/rpm installers; the App Store and Google Play list the mobile browser; a local model additionally needs Ollama or another endpoint (BYOM, desktop)',
  tagline: {
    en: 'Brave browser\'s built-in AI assistant that summarizes pages and PDFs, with a desktop option to connect your own local Ollama model',
    de: 'Der eingebaute KI-Assistent des Brave-Browsers, der Seiten und PDFs zusammenfasst und auf dem Desktop ein eigenes lokales Ollama-Modell anbinden kann',
    fr: 'L\'assistant IA intégré au navigateur Brave, qui résume des pages et des PDF et permet, sur ordinateur, de connecter votre propre modèle Ollama local',
    ja: 'Braveブラウザ内蔵のAIアシスタント。ページやPDFを要約し、デスクトップでは自分のローカルOllamaモデルを接続できます',
    zh: 'Brave 浏览器内置的 AI 助手，可总结网页和 PDF，桌面版还支持接入你自己的本地 Ollama 模型',
    es: 'Asistente de IA integrado en el navegador Brave que resume páginas y PDF y, en el escritorio, permite conectar tu propio modelo local de Ollama',
    pt: 'Assistente de IA integrado ao navegador Brave que resume páginas e PDFs e, no desktop, permite conectar seu próprio modelo local do Ollama',
    ar: 'مساعد الذكاء الاصطناعي المدمج في متصفح Brave يلخّص الصفحات وملفات PDF، ويتيح على سطح المكتب ربط نموذج Ollama محلي خاص بك',
    ko: 'Brave 브라우저에 내장된 AI 어시스턴트로 페이지와 PDF를 요약하며, 데스크톱에서는 내 로컬 Ollama 모델을 연결할 수 있습니다',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://brave.com/privacy/browser/',
  reviewSlug: 'brave-leo-review',
  pqReview: {
    date: '2026-12-22',
    version: '1.101.68',
    versionSourceUrl: 'https://github.com/brave/brave-browser/releases/tag/v1.101.68',
  },
  verdict: 'Best for people who already use the Brave browser and want a built-in assistant, with an optional desktop bring-your-own-model path to a local Ollama model; the default models run on Brave\'s servers, mobile local-model support was not confirmed and PromptQuorum did not test it hands-on.',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { fullBrowser: true, pageChat: true, ollama: true, customEndpoint: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-22', // GitHub release v1.101.68 of brave/brave-browser
  lastUpstreamUpdateSource: 'https://github.com/brave/brave-browser/releases/tag/v1.101.68',
}
