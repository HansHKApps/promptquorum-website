// Local AI App Directory — MLflow (layer: self-hosted LLM tracing, evaluation and experiment tracking)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against mlflow.org, its self-hosting, usage-tracking, basic-auth and Ollama tracing docs, the
// mlflow/mlflow repository (README, SECURITY.md, judge and gateway docs, advisories, release v3.19.0) and PyPI metadata.
// Last upstream update: release v3.19.0 published 2026-12-21 (commits on master 2026-12-25) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mlflow',
  name: 'MLflow',
  categories: ['observability', 'evaluation-benchmarking'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'local', // self-hosted server; hosted model APIs are optional. Open-source telemetry is on by default (usage-tracking docs)
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // PyPI classifier "OS Independent", Python >=3.11; Docker Compose and Helm docs
  worksWith: ['Ollama', 'OpenAI API', 'OpenTelemetry', 'LangChain', 'Docker'],
  engine: 'external', // no model is bundled
  license: 'Apache-2.0',
  price: 'free', // open-source project has no paid tier; managed services are sold by cloud providers
  hardware: null, // no requirement stated
  stars: 30115, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'mlflow.org',
  storeLinks: {
    web: 'https://mlflow.org',
    github: 'https://github.com/mlflow/mlflow',
  },
  installEffort: 'one-command',
  installEvidence: 'README and mlflow.org quick start: "uvx mlflow server" (or pip install mlflow, then mlflow server); checked 2026-12-25',
  hqCountry: 'US', // LF Projects, LLC is a Delaware series limited liability company; MLflow is one of its series (site footer)
  hqCountrySource: 'https://lfprojects.org/policies/privacy-policy/',
  tagline: {
    en: "Self-hosted platform for LLM tracing, evaluation and prompt management; the server has no login unless you enable it",
    de: "Selbst gehostete Plattform für LLM-Tracing, Evaluierung und Prompts; der Server hat erst nach Aktivierung eine Anmeldung",
    fr: "Plateforme auto-hébergée de traçage, d’évaluation et de prompts LLM ; le serveur n’a de connexion qu’une fois activée",
    es: "Plataforma autoalojada de trazas, evaluación y prompts LLM; el servidor no tiene login hasta que lo activas",
    pt: "Plataforma auto-hospedada de rastreamento, avaliação e prompts de LLM; o servidor só tem login depois de ativado",
    ja: "LLMのトレース・評価・プロンプト管理を行うセルフホスト基盤。認証は有効にするまで働きません",
    zh: "可自托管的 LLM 追踪、评估与提示词管理平台；认证需手动开启",
    ar: "منصة مستضافة ذاتيًا لتتبع LLM وتقييمها وإدارة الأوامر، ولا يوجد تسجيل دخول حتى تفعّله",
    ko: "LLM 추적·평가·프롬프트 관리를 위한 셀프 호스팅 플랫폼. 로그인은 직접 켜야 합니다",
  },
  reviewSlug: 'mlflow-review',
  pqReview: { date: '2026-12-25', version: '3.19.0', versionSourceUrl: 'https://github.com/mlflow/mlflow/releases/tag/v3.19.0' },
  // Comparison attributes from mlflow.org docs and README on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, dockerDeploy: true, tracing: true, evaluations: true, promptManagement: true, openTelemetry: true },
  verdict: 'Best for teams that want one free self-hosted server for ML runs and LLM traces; enable authentication before sharing, run a current release and decide on the default telemetry.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/mlflow/mlflow/releases/tag/v3.19.0',
}
