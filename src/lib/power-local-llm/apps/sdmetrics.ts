// Local AI App Directory — SDMetrics by DataCebo (layer: Python library that evaluates synthetic tabular data)
// Added 2026-12-25 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: github.com/sdv-dev/SDMetrics (README, pyproject.toml, releases, v0.33.1 source, issues #934 and #973),
// docs.sdv.dev/sdmetrics (installation, quality, diagnostic, privacy, enterprise), datacebo.com/privacy-policy/.
// Notes:
// - HQ country US: the privacy policy names DataCebo Inc., Boston, MA.
// - No compare block: no comparison segment covers datasets and synthetic data (compare-schema.ts).
// - Latest release 0.33.1 (2026-11-25) -> NOT stale on 2026-12-25 (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sdmetrics',
  name: 'SDMetrics',
  categories: ['datasets-synthetic-data'],
  interfaces: ['library'],
  locality: 'local', // runs inside the user's Python process; no HTTP/telemetry imports found in a text search of 0.33.1
  platforms: ['mac', 'win', 'linux'], // CI workflows run on macOS, Ubuntu and Windows
  worksWith: null,
  engine: 'library',
  license: 'MIT',
  price: 'free', // the library; DataCebo's paid SDV Premium is separate and states no price
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no requirement stated
  stars: 267,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'docs.sdv.dev/sdmetrics',
  storeLinks: {
    github: 'https://github.com/sdv-dev/SDMetrics',
    web: 'https://docs.sdv.dev/sdmetrics',
  },
  installEffort: 'one-command',
  installEvidence: 'Installation page and README on 2026-12-25: `pip install sdmetrics` or `conda install ... sdmetrics`; no installer and no GUI.',
  tagline: {
    en: 'MIT-licensed Python library that scores synthetic tabular data against the real data for validity, quality and privacy risk.',
    de: 'Python-Bibliothek unter MIT-Lizenz, die synthetische Tabellendaten auf Gültigkeit, Qualität und Datenschutzrisiko gegen echte Daten bewertet.',
    fr: 'Bibliothèque Python sous licence MIT qui note des données synthétiques face aux données réelles : validité, qualité et risque de divulgation.',
    ja: '合成した表データを実データと比べ、妥当性・品質・プライバシーのリスクを点数化するMITライセンスのPythonライブラリです。',
    zh: 'MIT 许可的 Python 库，将合成表格数据与真实数据对比，为有效性、质量和隐私风险打分。',
    es: 'Biblioteca de Python con licencia MIT que puntúa datos sintéticos frente a los reales en validez, calidad y riesgo de privacidad.',
    pt: 'Biblioteca Python com licença MIT que pontua dados sintéticos frente aos reais em validade, qualidade e risco de privacidade.',
    ar: 'مكتبة Python برخصة MIT تقيّم البيانات الاصطناعية مقارنة بالحقيقية من حيث الصلاحية والجودة ومخاطر الخصوصية.',
    ko: '합성 표 데이터를 실제 데이터와 비교해 유효성, 품질, 개인정보 위험을 점수로 매기는 MIT 라이선스 Python 라이브러리입니다.',
  },
  reviewSlug: 'sdmetrics-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.33.1',
    versionSourceUrl: 'https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://datacebo.com/privacy-policy/',
  verdict: 'Best for data scientists who want repeatable local quality numbers for synthetic tables; a privacy score is a statistical indicator, not clearance to share data.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-25', // release 0.33.1
  lastUpstreamUpdateSource: 'https://github.com/sdv-dev/SDMetrics/releases/tag/v0.33.1',
}
