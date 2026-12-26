// Local AI App Directory — Orange Data Mining by the Bioinformatics Laboratory, University of Ljubljana (layer: visual machine learning)
// Added 2026-12-25 (batch 13). Independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: orangedatamining.com (home, download, faq, license, privacy, citation), the orange3, orange3-text and
// orange3-imageanalytics repositories, releases and issue #7371.
// Freshness: release 3.41.0 (2026-11-08); last substantive commit 2026-12-14; add-on releases 2026-12-22 -> not stale.
// No compare segment exists for science-research or education in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'orange-data-mining',
  name: 'Orange Data Mining',
  categories: ['science-research', 'education'],
  interfaces: ['desktop', 'library'],
  locality: 'hybrid', // models are trained and most embeddings computed locally; some embedding/text widgets still send data to api.garaza.io
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'GPL-3.0-or-later',
  price: 'free',
  hardware: null,
  stars: 5780,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'orangedatamining.com',
  storeLinks: { web: 'https://orangedatamining.com', github: 'https://github.com/biolab/orange3' },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'orangedatamining.com/download: Orange3-3.41.0-x86_64.exe (plus portable zip) and Apple silicon / Intel .dmg files; Linux via conda or pip; checked 2026-12-25',
  tagline: {
    en: 'Free visual machine learning and data mining toolbox where you build analyses by connecting widgets, no coding needed',
    de: 'Kostenloser visueller Werkzeugkasten für maschinelles Lernen und Data Mining: Analysen entstehen durch Verbinden von Widgets, ohne Programmieren',
    fr: 'Boîte à outils visuelle et gratuite de machine learning et de fouille de données : on relie des widgets, sans coder',
    es: 'Herramienta visual y gratuita de aprendizaje automático y minería de datos: se conectan widgets, sin programar',
    pt: 'Caixa de ferramentas visual e gratuita de aprendizado de máquina e mineração de dados: conecte widgets, sem programar',
    ja: 'ウィジェットをつなぐだけで分析を組み立てられる、無料の機械学習・データマイニングツール（コード不要）',
    zh: '免费的可视化机器学习与数据挖掘工具箱：连接控件即可完成分析，无需编程',
    ar: 'صندوق أدوات مرئي ومجاني للتعلم الآلي والتنقيب في البيانات: تبني التحليل بوصل عناصر، دون برمجة',
    ko: '위젯을 연결해 분석을 만드는 무료 시각적 머신러닝·데이터 마이닝 도구(코딩 불필요)',
  },
  reviewSlug: 'orange-data-mining-review',
  pqReview: { date: '2026-12-25', version: '3.41.0', versionSourceUrl: 'https://github.com/biolab/orange3/releases/tag/3.41.0' },
  verdict: 'Best for learners and researchers who want to try machine learning on their own data without coding; limited because it is not an LLM chat app, some add-on widgets still send data to a server and Windows Smart App Control may block it.',
  hqCountry: 'SI',
  hqCountrySource: 'https://orangedatamining.com/license/', // University of Ljubljana, Slovenia
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, noCode: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://github.com/biolab/orange3/commits/master',
}
