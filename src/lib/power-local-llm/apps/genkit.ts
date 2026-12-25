// Local AI App Directory — Genkit (Google / Firebase; layer: AI application framework / SDK)
// Added 2026-12-25 from the app intake list. No maker outreach, no founder badge.
// Verified 2026-12-25 (not installed or tested) against genkit.dev (Ollama plugin, developer tools, local observability, MCP),
// github.com/genkit-ai/genkit (README, commits, releases, analytics.ts, issue 7338) and the npm registry.
// Last upstream update: 2026-12-20 (substantive commits on main: CLI help, Python SDK moved out) -> not stale.
// The Python SDK now lives in genkit-ai/genkit-python. CLI/Developer UI analytics are opt-out after a first-run notice.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'genkit',
  name: 'Genkit',
  categories: ['sdks-libraries', 'agent-frameworks'],
  interfaces: ['library', 'cli', 'web'],
  locality: 'hybrid', // library; model calls go to whichever provider the developer configures, including a local Ollama server
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6748,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'genkit.dev',
  storeLinks: {
    web: 'https://genkit.dev',
    github: 'https://github.com/genkit-ai/genkit',
  },
  installEffort: 'one-command',
  installEvidence: 'genkit.dev docs: `npm install genkitx-ollama` / `npm install -g genkit-cli`; no desktop installer (developer library); checked 2026-12-25',
  tagline: {
    en: 'Open-source framework from Google for building AI features in your own code, with local models through an Ollama plugin',
    de: 'Open-Source-Framework von Google für KI-Funktionen im eigenen Code, mit lokalen Modellen über ein Ollama-Plugin',
    fr: 'Framework open source de Google pour créer des fonctions d’IA dans votre code, avec des modèles locaux via un plugin Ollama',
    es: 'Framework de código abierto de Google para crear funciones de IA en tu código, con modelos locales mediante un plugin de Ollama',
    pt: 'Framework de código aberto do Google para criar recursos de IA no seu código, com modelos locais por um plugin do Ollama',
    ja: '自分のコードにAI機能を組み込むGoogleのオープンソースフレームワーク。Ollamaプラグインでローカルモデルに対応',
    zh: 'Google 推出的开源框架，用于在自有代码中构建 AI 功能，可通过 Ollama 插件使用本地模型',
    ar: 'إطار مفتوح المصدر من Google لبناء ميزات الذكاء الاصطناعي في شيفرتك، مع نماذج محلية عبر إضافة Ollama',
    ko: '자신의 코드에 AI 기능을 만드는 Google의 오픈소스 프레임워크로, Ollama 플러그인으로 로컬 모델 지원',
  },
  reviewSlug: 'genkit-review',
  pqReview: { date: '2026-12-25', version: '1.45.0', versionSourceUrl: 'https://www.npmjs.com/package/genkit' },
  compare: { localLlm: true, ollama: true, multiAgent: true, memory: true, mcp: true, toolCalling: true }, // genkit.dev docs: Ollama plugin, multi-agent, session stores, MCP plugin, tool calling
  verdict: 'Best for developers writing AI features in TypeScript or Go who want a local inspector and the choice of an Ollama model; limited by CLI analytics that must be opted out of and an open report of lost tool calls with the Ollama plugin. Not tested by PromptQuorum.',
  hqCountry: 'US',
  hqCountrySource: 'https://policies.google.com/privacy', // linked from genkit.dev; names Google LLC, Mountain View
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://github.com/genkit-ai/genkit/commits/main',
}
