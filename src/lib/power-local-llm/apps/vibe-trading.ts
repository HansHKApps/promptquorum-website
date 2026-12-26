// Local AI App Directory — Vibe-Trading (layer: open-source finance research agent)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against vibetrading.wiki and github.com/HKUDS/Vibe-Trading (README incl. Disclaimer,
// guides/installation.md, SECURITY.md, agent/.env.example, releases, commits, advisories). The README and the repo homepage
// field both link vibetrading.wiki. Not investment advice; no performance claim is repeated.
// HQ unset: the website has no privacy policy, terms or imprint.
// Last upstream update: 2026-12-24 (commits on main; release v0.1.21 on 2026-12-18) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vibe-trading',
  name: 'Vibe-Trading',
  categories: ['finance'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid', // runs on your machine; model via Ollama or hosted providers; market data from online sources
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'OpenRouter', 'DeepSeek', 'MCP', 'Docker'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // software free; hosted models and paid data feeds billed by their providers
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 43624, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'vibetrading.wiki',
  storeLinks: {
    web: 'https://vibetrading.wiki',
    github: 'https://github.com/HKUDS/Vibe-Trading',
  },
  installEffort: 'one-command',
  installEvidence: 'README Quick Start: "pip install vibe-trading-ai" then "vibe-trading init" (Python 3.11-3.14); web app via docker compose; checked 2026-12-25',
  tagline: {
    en: 'Open-source finance research agent with backtests, research teams and paper portfolios; can use a local Ollama model. Not investment advice',
    de: 'Quelloffener Finanzrecherche-Agent mit Backtests, Recherche-Teams und Musterdepots; lokales Ollama-Modell möglich. Keine Anlageberatung',
    fr: 'Agent open source de recherche financière avec backtests, équipes d’analyse et portefeuilles simulés ; modèle Ollama local possible. Pas un conseil',
    es: 'Agente abierto de investigación financiera con backtests, equipos de análisis y carteras simuladas; admite Ollama local. No es asesoramiento',
    pt: 'Agente aberto de pesquisa financeira com backtests, equipes de análise e carteiras simuladas; aceita Ollama local. Não é recomendação',
    ja: 'バックテスト、調査チーム、模擬ポートフォリオを備えたオープンソースの金融調査エージェント。ローカルのOllama対応。投資助言ではありません',
    zh: '开源金融研究智能体，含回测、研究团队和模拟组合，可用本地 Ollama 模型。不构成投资建议',
    ar: 'وكيل أبحاث مالية مفتوح المصدر مع اختبار رجعي وفرق بحث ومحافظ تجريبية، ويدعم Ollama محليًا. ليس نصيحة استثمارية',
    ko: '백테스트, 리서치 팀, 모의 포트폴리오를 갖춘 오픈소스 금융 리서치 에이전트. 로컬 Ollama 지원. 투자 자문이 아님',
  },
  reviewSlug: 'vibe-trading-review',
  pqReview: { date: '2026-12-25', version: '0.1.21', versionSourceUrl: 'https://github.com/HKUDS/Vibe-Trading/releases/tag/v0.1.21' },
  verdict: 'Best for technically able users who want to study agent-based financial research on their own machine; broker trading is experimental per the maintainers, and nothing it produces is investment advice.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, dockerDeploy: true, backtesting: true, paperTrading: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/HKUDS/Vibe-Trading/commits/main',
}
