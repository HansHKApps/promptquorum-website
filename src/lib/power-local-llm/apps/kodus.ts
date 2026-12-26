// Local AI App Directory — Kodus (layer: AI pull-request reviewer; cloud or self-hosted server plus CLI)
// Added 2026-12-25 (not hands-on tested). Facts read 2026-12-25 from kodus.io (home, pricing, privacy policy, terms),
// docs.kodus.io (plans, BYOK, BYOK troubleshooting, providers, installation, telemetry, data usage, CLI) and
// github.com/kodustech/kodus-ai (README, license.md, license_ee.md, releases, commits; repo homepage = kodus.io).
// Licence: dual — AGPL-3.0 core; ee/ folders and *.ee.* files under the Kodus Enterprise Code License.
// hybrid: hosted cloud and third-party model keys are the default; local models (Ollama, vLLM) work on a self-hosted
// install, where a private-network endpoint must be set with environment variables.
// HQ: Kodus LLC, Delaware, United States (privacy policy and terms). No impressum page found.
// Last upstream update 2026-12-24 (release 2.2.30 and commits on main). Stale warning OFF.
// Platforms: server runs with Docker or Helm on Linux VMs or Kubernetes.
// Comparison: 'code-review' has no comparison segment, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kodus',
  name: 'Kodus',
  categories: ['code-review'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'AGPL-3.0', // core; Enterprise files have their own licence (license.md)
  price: 'freemium', // Community free; Teams $10 per developer a month ($8 billed yearly), Enterprise custom
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // server requirement from the README; a local model runs separately
  stars: 1759, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  hqCountry: 'US',
  hqCountrySource: 'https://kodus.io/privacy-policy/',
  url: 'kodus.io',
  storeLinks: { github: 'https://github.com/kodustech/kodus-ai', web: 'https://kodus.io' },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: self-hosting uses Docker Compose (installer scripts, .env, Git webhook URL) or Helm; release 2.2.30 has no binary assets. A hosted cloud version and an npm CLI (@kodus/cli) also exist.',
  tagline: {
    en: 'Open-source AI reviewer for pull requests, hosted or self-hosted with the model you bring; a model on your own network is set in the server configuration',
    de: 'Quelloffener KI-Reviewer für Pull Requests, gehostet oder selbst betrieben mit eigenem Modell; ein Modell im eigenen Netz wird in der Serverkonfiguration eingetragen',
    fr: 'Relecteur IA libre pour les pull requests, hébergé ou auto-hébergé avec votre modèle ; un modèle sur votre réseau se déclare dans la configuration du serveur',
    ja: '持ち込みモデルで使うオープンソースのプルリクエスト向けAIレビュー。クラウド版と自前運用版があり、社内網のモデルはサーバー設定で指定します',
    zh: '开源的拉取请求 AI 评审工具，可用托管版或自托管并接入自带模型；内网模型需在服务器配置中设置',
    es: 'Revisor de pull requests con IA y código abierto, alojado o autoalojado con tu modelo; un modelo de tu red se define en la configuración del servidor',
    pt: 'Revisor de pull requests com IA e código aberto, hospedado ou auto-hospedado com o seu modelo; um modelo da sua rede é definido na configuração do servidor',
    ar: 'مراجع مفتوح المصدر لطلبات السحب بالذكاء الاصطناعي، مستضاف أو ذاتي الاستضافة بنموذجك؛ ويُضبط النموذج الموجود على شبكتك في إعدادات الخادم',
    ko: '원하는 모델을 연결해 쓰는 오픈소스 풀 리퀘스트 AI 리뷰 도구. 호스팅 또는 자체 호스팅이 가능하며 내부망 모델은 서버 설정에서 지정합니다',
  },
  reviewSlug: 'kodus-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.2.30',
    versionSourceUrl: 'https://github.com/kodustech/kodus-ai/releases/tag/2.2.30',
  },
  verdict: 'Best for teams that want review comments inside their Git platform and can run a multi-service server; limited by free-plan caps, by the environment-variable step needed for a private local model, and by PromptQuorum not having tested review quality.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, dockerDeploy: true, prReview: true, localDiffReview: true, ciPipeline: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/kodustech/kodus-ai/releases/tag/2.2.30',
}
