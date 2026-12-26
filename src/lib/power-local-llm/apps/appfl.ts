// Local AI App Directory — APPFL (layer: federated learning framework)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: appfl.ai (redirects to /en/latest/), APPFL/APPFL README, LICENSE (MIT, Argonne National Laboratory),
// setup.py (version 1.12.0, dependencies), examples/resources/configs/mnist/server_fedavg.yaml, the communicator guide, PyPI, release v1.12.0 (2026-10-23).
// No prices: free library. Privacy policy / imprint: none found on appfl.ai; HQ from the README's US Department of Energy / Argonne statement.
// Last upstream update: 2026-12-16 (merged pull request #491) -> NOT stale. No compare segment covers the training-frameworks sub-category.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'appfl',
  name: 'APPFL',
  categories: ['training-frameworks'],
  interfaces: ['library', 'cli'],
  locality: 'local', // runs on the user's own machines/clusters; the APPFLx hosted web app is a separate service
  platforms: ['mac', 'win', 'linux'], // installation page: instructions apply regardless of operating system
  worksWith: null,
  engine: 'library',
  license: 'MIT',
  price: 'free',
  hardware: null, // no minimum stated; depends on the model trained
  stars: 185, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: null,
  url: 'appfl.ai',
  storeLinks: {
    web: 'https://appfl.ai',
    github: 'https://github.com/APPFL/APPFL',
  },
  installEffort: 'one-command',
  installEvidence: 'appfl.ai and README: `pip install "appfl"` (PyPI appfl 1.12.0 wheel); no installer or release binaries; checked 2026-12-25',
  tagline: {
    en: 'MIT-licensed Python framework for privacy-preserving federated learning, from laptop simulation to multi-site deployment',
    de: 'Python-Framework unter MIT-Lizenz für datenschutzorientiertes föderiertes Lernen, von der Simulation auf dem Laptop bis zum Verbund',
    fr: 'Framework Python sous licence MIT pour l’apprentissage fédéré respectueux de la vie privée, de la simulation au déploiement multisite',
    es: 'Framework de Python con licencia MIT para aprendizaje federado orientado a la privacidad, de la simulación al despliegue entre sedes',
    pt: 'Framework Python sob licença MIT para aprendizado federado com foco em privacidade, da simulação à implantação entre locais',
    ja: 'プライバシーに配慮した連合学習のためのMITライセンスのPythonフレームワーク。ノートPCの模擬実行から拠点間の運用まで',
    zh: 'MIT 许可的隐私保护联邦学习 Python 框架，覆盖笔记本模拟到多站点部署',
    ar: 'إطار Python برخصة MIT للتعلم الاتحادي المراعي للخصوصية، من المحاكاة على حاسوب محمول إلى النشر بين المواقع',
    ko: '개인정보 보호를 고려한 연합학습용 MIT 라이선스 Python 프레임워크. 노트북 모의 실행부터 다거점 배포까지',
  },
  reviewSlug: 'appfl-review',
  pqReview: { date: '2026-12-25', version: '1.12.0', versionSourceUrl: 'https://github.com/APPFL/APPFL/releases/tag/v1.12.0' },
  verdict: 'Best for research teams and engineers who write Python and want one framework to simulate and deploy federated learning; differential privacy and SSL are off in the basic FedAvg sample, the dependency stack is large, and PromptQuorum has not tested it.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, federated: true, pythonLibrary: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/APPFL/APPFL/commits/main',
}
