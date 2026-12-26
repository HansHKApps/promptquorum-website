// Local AI App Directory — FreeFlow by Zach Latta (layer: dictation)
// Added 2026-12-25 (batch app intake). No maker outreach, no founder badge.
// Verified 2026-12-25 against freeflow.zachlatta.com (robots.txt allows) and github.com/zachlatta/freeflow (README, release v1.4.0, source at tag v1.4.0).
// No privacy policy or impressum page found: no HQ flag.
// Last upstream update: 2026-12-18 (newest commit on main); newest release v1.4.0 2026-12-17.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'freeflow',
  name: 'FreeFlow',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // Groq by default; README documents OpenAI-compatible local or self-hosted providers
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 3245,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'freeflow.zachlatta.com',
  storeLinks: {
    web: 'https://freeflow.zachlatta.com',
    github: 'https://github.com/zachlatta/freeflow',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.4.0 asset FreeFlow.dmg (universal build); a provider API key or compatible server is still needed; read 2026-12-25',
  tagline: {
    en: 'Free, MIT-licensed Mac dictation app that uses Groq by default or your own compatible servers',
    de: 'Kostenlose Mac-Diktier-App unter MIT, die standardmäßig Groq oder eigene kompatible Server nutzt',
    fr: 'Application de dictée Mac gratuite sous MIT, qui utilise Groq par défaut ou vos propres serveurs compatibles',
    es: 'App de dictado para Mac gratuita con licencia MIT que usa Groq por defecto o tus propios servidores compatibles',
    pt: 'App de ditado para Mac gratuito com licença MIT que usa o Groq por padrão ou seus próprios servidores compatíveis',
    ja: '標準でGroq、または自前の互換サーバーを使うMITの無料Mac音声入力アプリ',
    zh: '默认使用 Groq、也可接自建兼容服务器的 MIT 免费 Mac 听写应用',
    ar: 'تطبيق إملاء مجاني لـMac برخصة MIT يستخدم Groq افتراضيًا أو خوادمك المتوافقة',
    ko: '기본은 Groq, 원하면 자체 호환 서버를 쓰는 MIT 무료 Mac 받아쓰기 앱',
  },
  reviewSlug: 'freeflow-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.4.0',
    versionSourceUrl: 'https://github.com/zachlatta/freeflow/releases/tag/v1.4.0',
  },
  compare: {  },
  verdict: 'Best for Mac users who want free, readable dictation and accept a cloud provider or run their own; limited by cloud defaults, window screenshots sent for context unless switched off, and keys kept in a settings file.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/zachlatta/freeflow/commits/main',
}
