// Local AI App Directory — Kronk (Ardan Labs; layer: model server and Go SDK)
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge. Not installed or tested.
// Verified 2026-12-25: github.com/ardanlabs/kronk (README, releases, commits, SECURITY.md, .manual chapters 2, 8, 12), kronkai.com terms/privacy.
// Last upstream: 2026-12-24 (commit); release v1.33.4 2026-12-10 -> not stale.
// HQ: kronkai.com Terms section 8 names the laws of Miami, FL.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kronk',
  name: 'Kronk',
  categories: ['runtimes-managers', 'sdks-libraries'],
  interfaces: ['cli', 'web', 'library'],
  exposesApi: true,
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['llama.cpp', 'whisper.cpp', 'OpenAI API', 'Anthropic API'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 888,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build', 'audio'],
  url: 'kronkai.com',
  storeLinks: { web: 'https://www.kronkai.com/', github: 'https://github.com/ardanlabs/kronk' },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README Quick Start: `brew install ardanlabs/kronk/kronk` on macOS and Linux; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://www.kronkai.com/terms',
  tagline: {
    en: 'Apache-2.0 Go SDK and local model server with OpenAI- and Anthropic-style APIs; no token needed until you turn protection on',
    de: 'Go-SDK und lokaler Modellserver unter Apache-2.0 mit APIs im OpenAI- und Anthropic-Stil; ohne aktivierten Schutz kein Token nötig',
    fr: 'SDK Go et serveur de modèles local Apache-2.0 avec API de type OpenAI et Anthropic ; aucun jeton tant que la protection est désactivée',
    es: 'SDK de Go y servidor local de modelos Apache-2.0 con API de estilo OpenAI y Anthropic; sin token hasta que actives la protección',
    pt: 'SDK em Go e servidor local de modelos Apache-2.0 com APIs no estilo OpenAI e Anthropic; sem token até você ligar a proteção',
    ja: 'OpenAI形式とAnthropic形式のAPIを持つApache-2.0のGo SDK兼ローカルモデルサーバー。保護を有効にするまでトークン不要',
    zh: 'Apache-2.0 的 Go SDK 与本地模型服务器，提供 OpenAI 和 Anthropic 风格接口；启用保护前不需要令牌',
    ar: 'حزمة Go وخادم نماذج محلي برخصة Apache-2.0 بواجهات على نمط OpenAI وAnthropic، دون رمز حتى تفعّل الحماية',
    ko: 'OpenAI·Anthropic 방식 API를 갖춘 Apache-2.0 Go SDK 겸 로컬 모델 서버. 보호를 켜기 전에는 토큰 불필요',
  },
  reviewSlug: 'kronk-review',
  pqReview: { date: '2026-12-25', version: '1.33.4', versionSourceUrl: 'https://github.com/ardanlabs/kronk/releases/tag/v1.33.4' },
  compare: { openaiApi: true, desktopApp: false, modelLibrary: true, headless: true },
  verdict: 'Best for Go developers who want local inference in code and a server from one project; no token is required until a protected mode is set. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/ardanlabs/kronk/commits/main',
}
