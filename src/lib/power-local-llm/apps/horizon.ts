// Local AI App Directory — Horizon by Thysrael (layer: self-run news digest)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/Thysrael/Horizon (README, docs/configuration.md, docs/scrapers.md,
// docs/twitter-cookies.md, docs/upgrading.md, LICENSE MIT, release v2.0.0 of 2026-12-24, default-branch commits of 2026-12-25).
// The project website was NOT read: its robots.txt bars Anthropic agents; the link is the repository's own homepage field.
// No privacy policy or impressum found -> no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'horizon',
  name: 'Horizon',
  categories: ['summarizers'],
  interfaces: ['cli'],
  locality: 'hybrid', // fetches sources online; scoring runs on the configured model (hosted API or local Ollama)
  platforms: ['linux', 'selfhosted'], // README names no OS list; Python 3.11.5+ or Docker Compose
  worksWith: null,
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 17716, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'www.horizon1123.top',
  storeLinks: {
    web: 'https://www.horizon1123.top',
    github: 'https://github.com/Thysrael/Horizon',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README Quick Start: git clone, uv sync, uv run horizon-wizard, uv run horizon (Python 3.11.5+), or docker compose run --rm horizon; checked 2026-12-25',
  tagline: {
    en: 'Command-line news digest that scores items from feeds and forums with a hosted or local Ollama model and writes a daily briefing',
    de: 'Nachrichtendigest für die Kommandozeile, der Meldungen aus Feeds und Foren mit einem gehosteten oder lokalen Ollama-Modell bewertet',
    fr: "Condensé d'actualités en ligne de commande qui note les éléments de flux et forums avec un modèle hébergé ou un Ollama local",
    es: 'Resumen de noticias para la terminal que puntúa entradas de fuentes y foros con un modelo alojado o un Ollama local',
    pt: 'Resumo de notícias para o terminal que pontua itens de feeds e fóruns com um modelo hospedado ou um Ollama local',
    ja: 'フィードや掲示板の記事をホスト型またはローカルのOllamaモデルで採点し、毎日のまとめを作るコマンドラインツール',
    zh: '用托管模型或本地 Ollama 模型为订阅源和论坛内容打分并生成每日简报的命令行工具',
    ar: 'أداة سطر أوامر لملخص الأخبار تقيّم عناصر الخلاصات والمنتديات بنموذج مستضاف أو بنموذج Ollama محلي',
    ko: '피드와 게시판 글을 호스팅 모델이나 로컬 Ollama 모델로 채점해 일일 브리핑을 만드는 명령줄 뉴스 요약 도구',
  },
  reviewSlug: 'horizon-review',
  pqReview: { date: '2026-12-25', version: '2.0.0', versionSourceUrl: 'https://github.com/Thysrael/Horizon/releases/tag/v2.0.0' },
  // No compare block: the summarizers category has no comparison segment in compare-schema.ts.
  verdict: 'Best for terminal users who want one scored briefing from many feeds and control over the rubric; limited by a sample configuration that uses a cloud model API, no installer, no published OS list and quality that PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Thysrael/Horizon/commits/main',
}
