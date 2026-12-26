// Local AI App Directory — Fed-BioMed (layer: federated learning and analytics framework for health data)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against fedbiomed.org (home, about, FAQ), docs.fedbiomed.org (installation, Windows, node configuration,
// training plan security manager, security model, GPU), github.com/fedbiomed/fedbiomed (README, LICENSE.md Apache-2.0, changelog,
// release v6.5.1 of 2026-11-26, commits). No hands-on testing by PromptQuorum.
// Last upstream update: 2026-12-23 (merged commits on the develop branch) -> NOT stale (3-month rule).
// HQ: fedbiomed.org footer and about page give a Sophia Antipolis, France address (Inria); no privacy policy or imprint found.
// No compare segment covers the training-frameworks sub-category.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fed-biomed',
  name: 'Fed-BioMed',
  categories: ['training-frameworks'],
  interfaces: ['library', 'cli', 'web'],
  locality: 'local', // nodes and researcher run on the institutions' own machines; raw data stays on the node
  platforms: ['mac', 'win', 'linux'], // developed and tested on Linux and macOS; Windows 11 only via WSL2 (not fully tested)
  worksWith: null,
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // 8 GB minimum, 16 GB recommended per component; GPU optional and off by default
  stars: 93, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: null,
  url: 'fedbiomed.org',
  storeLinks: {
    web: 'https://fedbiomed.org',
    github: 'https://github.com/fedbiomed/fedbiomed',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'docs.fedbiomed.org installation page: `pip install fedbiomed[node,researcher,gui]` in a Python 3.11-3.14 environment, then configure and start node and researcher components; checked 2026-12-25',
  hqCountry: 'FR',
  hqCountrySource: 'https://fedbiomed.org/about/',
  tagline: {
    en: 'Open-source framework for federated learning and analytics on health data: models travel to the sites, raw data stays there',
    de: 'Quelloffenes Framework für föderiertes Lernen und Analysen auf Gesundheitsdaten: Modelle gehen zu den Standorten, Rohdaten bleiben dort',
    fr: 'Framework open source d’apprentissage et d’analyse fédérés en santé : les modèles vont vers les sites, les données brutes y restent',
    es: 'Framework de código abierto para aprendizaje y analítica federados en salud: los modelos van a los centros y los datos se quedan',
    pt: 'Framework de código aberto para aprendizado e análise federados em saúde: os modelos vão aos locais e os dados brutos ficam lá',
    ja: '医療データ向けのオープンソース連合学習・連合解析フレームワーク。モデルが各施設に移動し、生データは施設に残る',
    zh: '面向健康数据的开源联邦学习与联邦分析框架：模型送到各机构，原始数据留在原处',
    ar: 'إطار مفتوح المصدر للتعلم والتحليل الاتحاديين على البيانات الصحية: تنتقل النماذج إلى المواقع وتبقى البيانات الخام فيها',
    ko: '의료 데이터를 위한 오픈소스 연합 학습·분석 프레임워크: 모델이 각 기관으로 이동하고 원본 데이터는 그대로 남음',
  },
  reviewSlug: 'fed-biomed-review',
  pqReview: { version: '6.5.1', date: '2026-12-25', versionSourceUrl: 'https://github.com/fedbiomed/fedbiomed/releases/tag/v6.5.1' },
  verdict: 'Best for research consortia that want each data holder to control what runs on its data; needs command-line operation, and a pip-installed node has permissive security defaults that must be changed before real data.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { webUi: true, cliTool: true, federated: true, pythonLibrary: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // GitHub fedbiomed/fedbiomed develop: merged commits (release v6.5.1 of 2026-11-26 is older)
  lastUpstreamUpdateSource: 'https://github.com/fedbiomed/fedbiomed/commits/develop',
}
