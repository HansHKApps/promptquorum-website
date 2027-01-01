// Local AI App Directory — Daily Stock Analysis (layer: LLM-written stock watchlist reports)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against dsa.zhulinsen.tech (repo homepage field) and github.com/ZhuLinsen/daily_stock_analysis
// (README, docs, releases, commits). Not investment advice; no sample picks or performance figures are repeated.
// HQ unset: the website has no privacy policy, terms or imprint.
// Last upstream update: 2027-01-01 (last push to main; release v3.37.0 on 2026-12-20) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'daily-stock-analysis',
  name: 'Daily Stock Analysis',
  categories: ['finance'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // runs on your machine or GitHub Actions; model via Ollama or hosted APIs; data from online sources
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'LM Studio', 'OpenAI API', 'Anthropic API', 'Gemini', 'DeepSeek', 'Docker'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // software free; hosted models and optional data feeds billed by their providers
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 78740, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'dsa.zhulinsen.tech',
  storeLinks: {
    web: 'https://dsa.zhulinsen.tech',
    github: 'https://github.com/ZhuLinsen/daily_stock_analysis',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Release v3.37.0 ships macOS .dmg (arm64, x64), Windows installer .exe and no-install .zip; checked 2026-12-25',
  tagline: {
    en: 'Scheduled LLM-written reports on your stock watchlist, with desktop, Docker or GitHub Actions setups and Ollama support. Not investment advice',
    de: 'Geplante KI-Berichte zur Aktien-Watchlist, als Desktop-App, per Docker oder GitHub Actions, mit Ollama. Keine Anlageberatung',
    fr: 'Rapports planifiés rédigés par un modèle sur vos valeurs ; bureau, Docker ou GitHub Actions, avec Ollama. Pas un conseil en investissement',
    es: 'Informes programados escritos por un modelo sobre tus valores; escritorio, Docker o GitHub Actions, con Ollama. No es asesoramiento',
    pt: 'Relatórios agendados escritos por um modelo sobre suas ações; desktop, Docker ou GitHub Actions, com Ollama. Não é recomendação',
    ja: '監視銘柄のレポートを定時にモデルが作成。デスクトップ、Docker、GitHub Actions、Ollama対応。投資助言ではありません',
    zh: '按计划让模型为自选股撰写报告，支持桌面版、Docker、GitHub Actions 和 Ollama。不构成投资建议',
    ar: 'تقارير مجدولة يكتبها نموذج عن أسهمك، عبر سطح المكتب أو Docker أو GitHub Actions مع دعم Ollama. ليست نصيحة استثمارية',
    ko: '관심 종목 보고서를 일정에 따라 모델이 작성. 데스크톱, Docker, GitHub Actions, Ollama 지원. 투자 자문이 아님',
  },
  reviewSlug: 'daily-stock-analysis-review',
  pqReview: { date: '2027-01-01', version: '3.37.0', versionSourceUrl: 'https://github.com/ZhuLinsen/daily_stock_analysis/releases/tag/v3.37.0' },
  verdict: 'Best for readers who want automated watchlist research notes and will check the data themselves; the Mac download is not notarized, and model ratings are not investment advice.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, dockerDeploy: true, scheduledReports: true },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/ZhuLinsen/daily_stock_analysis/commits/main',
}
