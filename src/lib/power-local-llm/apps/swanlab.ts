// Local AI App Directory — SwanLab (Emotion Machine). Added 2027-01-02. No maker outreach; no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, releases, SwanHubX/self-hosted, docs.swanlab.cn. No privacy policy page found.
// Price freemium: hosted service has team and enterprise plans.
// Last upstream update: 2027-01-01 (commit) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'swanlab',
  name: 'SwanLab',
  categories: ['observability'],
  interfaces: ['library', 'cli', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['PyTorch', 'Transformers', 'LLaMA Factory', 'Unsloth', 'MLX-LM'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: null,
  stars: 4497,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['build'],
  url: 'swanlab.cn',
  storeLinks: { web: 'https://swanlab.cn', github: 'https://github.com/SwanHubX/SwanLab' },
  installEffort: 'one-command',
  installEvidence: 'pip install swanlab (README); the self-hosted server is a separate Docker install; checked 2027-01-02 (not run)',
  tagline: {
    en: 'Open-source tracker for model training runs, hosted or self-hosted',
    de: 'Open-Source-Tracker für Trainingsläufe, gehostet oder selbst betrieben',
    fr: 'Suivi open source des entraînements de modèles, hébergé ou chez vous',
    es: 'Registro de entrenamientos de código abierto, alojado o en tu servidor',
    pt: 'Rastreador de código aberto para treinos de modelos, hospedado ou próprio',
    ja: 'モデル学習を記録するオープンソースツール。クラウドでも自前運用でも',
    zh: '开源的模型训练实验追踪工具，支持云端或私有化部署',
    ar: 'أداة مفتوحة المصدر لتتبع تدريب النماذج، مستضافة أو على خادمك',
    ko: '클라우드나 자체 서버에서 쓰는 오픈소스 모델 학습 추적 도구',
  },
  reviewSlug: 'swanlab-review',
  pqReview: { date: '2027-01-02', version: '0.10.8', versionSourceUrl: 'https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8' },
  compare: { dockerDeploy: true },
  verdict: 'Best for people fine-tuning models who want run charts; the quick start uses the hosted cloud, self-hosting needs a server, and PromptQuorum has not tested it.',
  smallestLlm: { basis: 'not-applicable', sourceUrl: 'https://github.com/SwanHubX/SwanLab', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/SwanHubX/SwanLab/commits/main',
  hqCountry: 'CN',
  hqCountrySource: 'https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html',
}
