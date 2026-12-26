// Local AI App Directory — QuantDinger by Open Byte Inc. (layer: self-hosted AI trading platform)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/OpenByteInc/QuantDinger (README, .env.example, LIVE_TRADING_SAFETY.md, Apache 2.0,
// release v7.2.2 of 2026-12-25, commits of 2026-12-25). No privacy policy found (quantdinger.com/privacy is a 404) -> no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'quantdinger',
  name: 'QuantDinger',
  categories: ['finance', 'mcp-servers-skills'],
  interfaces: ['web', 'mobile', 'cli'],
  locality: 'hybrid', // self-hosted; model calls, market data and orders go to external services unless a local model is set
  platforms: ['win', 'mac', 'linux', 'selfhosted'],
  worksWith: null,
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // source is free; hosted plans and professional services exist
  hardware: null,
  stars: 14666, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'quantdinger.com',
  storeLinks: {
    web: 'https://quantdinger.com',
    github: 'https://github.com/OpenByteInc/QuantDinger',
  },
  installEffort: 'one-command',
  installEvidence: 'README: Docker launcher ZIP, install.sh / install.ps1 one-liners, or docker compose up -d --build (Docker with Compose v2 required); checked 2026-12-25',
  tagline: {
    en: 'Self-hosted AI trading platform with Python strategies, backtests and live exchange and broker connections',
    de: 'Selbst gehostete KI-Handelsplattform mit Python-Strategien, Backtests und Anbindung an Börsen und Broker',
    fr: 'Plateforme de trading avec IA à héberger : stratégies Python, backtests et connexions aux bourses et courtiers',
    es: 'Plataforma de trading con IA autoalojada: estrategias en Python, backtests y conexión con exchanges y brókers',
    pt: 'Plataforma de trading com IA auto-hospedada, com estratégias em Python, backtests e conexão a corretoras',
    ja: 'Python戦略、バックテスト、取引所・証券会社接続を備えた自己ホスト型のAI取引基盤',
    zh: '可自托管的 AI 交易平台，支持 Python 策略、回测以及交易所和券商实盘连接',
    ar: 'منصة تداول بالذكاء الاصطناعي ذاتية الاستضافة باستراتيجيات Python واختبار رجعي واتصال بالبورصات والوسطاء',
    ko: 'Python 전략, 백테스트, 거래소·증권사 연결을 갖춘 셀프 호스팅 AI 트레이딩 플랫폼',
  },
  reviewSlug: 'quantdinger-review',
  pqReview: { date: '2026-12-25', version: '7.2.2', versionSourceUrl: 'https://github.com/OpenByteInc/QuantDinger/releases' },
  // No compare block: the finance category has no comparison segment in compare-schema.ts.
  verdict: 'Best for technically confident traders who want a self-hosted research, backtest and execution stack; limited by real money risk, a hosted default model, an AI entry filter that fails open and results PromptQuorum did not test.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { webUi: true, cliTool: true, dockerDeploy: true, backtesting: true, liveTrading: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/OpenByteInc/QuantDinger/releases',
}
