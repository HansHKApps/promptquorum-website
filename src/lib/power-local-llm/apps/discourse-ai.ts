// Discourse AI — the AI features bundled with the Discourse forum software (discourse/discourse, plugins/discourse-ai).
// Read 2026-12-25 (no hands-on test): discourse.org/ai, GitHub discourse/discourse (GPL-2.0-or-later; tag v2026.12.0; commits of 2026-12-25),
// meta.discourse.org guide 290923 and topic 259214. The provider list adds Ollama only outside production (llm.rb).
// HQ: Civilized Discourse Construction Kit, Inc.; meta.discourse.org/tos names San Francisco courts. The privacy policy
// only adds an Amsterdam mail address for GDPR inquiries and mentions US data handling.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'discourse-ai',
  name: 'Discourse AI',
  categories: ['chat-app-bots', 'summarizers', 'translation'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['vLLM', 'llama.cpp', 'LM Studio', 'SGLang', 'Ollama'],
  engine: 'external',
  license: 'GPL-2.0-or-later',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 48223,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'discourse.org',
  storeLinks: { web: 'https://www.discourse.org/ai', github: 'https://github.com/discourse/discourse' },
  installEffort: 'terminal-setup',
  installEvidence: 'https://github.com/discourse/discourse/blob/main/docs/INSTALL.md',
  hqCountry: 'US',
  hqCountrySource: 'https://meta.discourse.org/tos',
  pqReview: { date: '2026-12-25', version: '2026.12.0', versionSourceUrl: 'https://github.com/discourse/discourse/releases/tag/v2026.12.0' },
  verdict: 'Worth it for existing Discourse forums with their own vLLM or llama.cpp server; check network access and tool calling first.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, dockerDeploy: true, summarize: true, localLlm: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/discourse/discourse/commits/main',
  tagline: {
    en: 'AI features for the Discourse forum: bots, summaries, spam checks and translation',
    de: 'KI-Funktionen für das Forum Discourse: Bots, Zusammenfassungen, Spam-Prüfung, Übersetzung',
    fr: 'Les fonctions d’IA du forum Discourse : bots, résumés, anti-spam et traduction',
    es: 'Funciones de IA para el foro Discourse: bots, resúmenes, antispam y traducción',
    pt: 'Recursos de IA do fórum Discourse: bots, resumos, antispam e tradução',
    ja: 'フォーラムDiscourseのAI機能：ボット、要約、スパム判定、翻訳',
    zh: '论坛软件 Discourse 的 AI 功能：机器人、摘要、垃圾检测和翻译',
    ar: 'ميزات الذكاء الاصطناعي في منتدى Discourse: روبوتات وملخصات وترجمة',
    ko: '포럼 Discourse의 AI 기능: 봇, 요약, 스팸 점검, 번역',
  },
  reviewSlug: 'discourse-ai-review',
}
