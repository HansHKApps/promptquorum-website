// Local AI App Directory — Turnstone (layer: desktop app for persistent AI Agents with local memory; models of your choice, including Ollama).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: turnstone-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: turnstone.bot (home, /facts, /llms.txt, /privacy, /terms, /changelog), docs.myturnstone.ai (llms.txt index).
// Notes:
// - Locality 'hybrid': the Agents run on the user's own ChatGPT/Claude/Gemini/Grok plan or API key by default; the facts page lists Ollama
//   ("Local models on your computer, which also work offline") and OpenAI-compatible endpoints (for example LM Studio) as providers, and says the
//   memory (Brain) is stored as plain files on the computer. Privacy policy: direct model connections send work context from the device to that provider.
// - No source repository found; terms grant a restricted use permission and do not name a licence -> license 'Proprietary (closed source)'.
// - Not the Turnstone Labs open-source project (turnstonelabs/turnstone) nor Turnstone.AI (aerospace); the vendor's llms.txt says so too.
// - HQ: facts page says "made by Crow Inc. in San Francisco" (company's own statement); privacy policy and terms name no address or governing law -> US.
// - Platforms: Mac and Windows available; Linux beta (Ubuntu 24.04+ .deb); iPhone beta via TestFlight; Android invite-only beta (facts page, 2026-12-20).
// Last upstream update: 2026-12-22 (changelog 0.93.1, read 2027-01-01) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'turnstone',
  name: 'Turnstone',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'ChatGPT', 'Claude', 'Gemini', 'OpenRouter', 'MCP clients'],
  engine: 'external',
  license: 'Proprietary (closed source)', // no repository found; terms grant a restricted use permission (turnstone.bot/terms, 2026-12-22)
  price: 'freemium', // app free with your own AI plan or API key; optional Credits (top-ups from $10 plus a processing fee) and optional Cloud from $49 per month (turnstone.bot/facts, 2026-12-20)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'turnstone.bot',
  storeLinks: {
    web: 'https://turnstone.bot',
  },
  installEffort: 'installer',
  installEvidence: 'turnstone.bot/facts (2026-12-20): "Mac app: available now; Windows app: available now; Linux app: beta (Ubuntu 24.04+, .deb)"; download page at turnstone.bot/download. Checked 2026-12-22.',
  installOn: ['mac', 'win'],
  compare: { localLlm: true, memory: true, toolUse: true },
  tagline: {
    en: 'Desktop app for persistent AI Agents with a memory stored as plain files on your computer; runs on your own AI plan, API key or Ollama models',
    de: 'Desktop-App für dauerhafte KI-Agenten mit einem Gedächtnis aus einfachen Dateien auf Ihrem Rechner; läuft mit Ihrem eigenen KI-Abo, API-Schlüssel oder Ollama-Modellen',
    fr: 'Application de bureau pour agents IA persistants, avec une mémoire stockée en fichiers simples sur votre ordinateur ; fonctionne avec votre abonnement IA, votre clé d’API ou des modèles Ollama',
    ja: '常駐型のAIエージェントを動かすデスクトップアプリ。メモリは通常のファイルとしてPC上に保存され、手持ちのAIプラン、APIキー、Ollamaモデルで動作します',
    zh: '用于常驻 AI 智能体的桌面应用，记忆以普通文件形式保存在你的电脑上；可使用自己的 AI 订阅、API 密钥或 Ollama 模型',
    es: 'App de escritorio para agentes de IA persistentes, con una memoria guardada como archivos simples en tu equipo; funciona con tu propio plan de IA, tu clave de API o modelos de Ollama',
    pt: 'App de desktop para agentes de IA persistentes, com uma memória guardada como arquivos simples no seu computador; funciona com seu plano de IA, sua chave de API ou modelos do Ollama',
    ar: 'تطبيق سطح مكتب لوكلاء الذكاء الاصطناعي الدائمين، وذاكرته ملفات عادية على حاسوبك؛ يعمل بخطة الذكاء الاصطناعي الخاصة بك أو مفتاح API أو نماذج Ollama',
    ko: '내 컴퓨터에 일반 파일로 저장되는 메모리를 갖춘 상시 AI 에이전트용 데스크톱 앱입니다. 본인의 AI 요금제, API 키 또는 Ollama 모델로 동작합니다',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://turnstone.bot/facts', // "Turnstone is made by Crow Inc. in San Francisco" (company statement); privacy policy and terms name no address or governing law
  mcpSupport: true, // facts page: another AI can connect to Turnstone's MCP server to create Agents and send them work
  reviewSlug: 'turnstone-review',
  pqReview: {
    date: '2026-12-22',
    version: '0.93.1',
    versionSourceUrl: 'https://turnstone.bot/changelog',
  },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://turnstone.bot/changelog',
}
