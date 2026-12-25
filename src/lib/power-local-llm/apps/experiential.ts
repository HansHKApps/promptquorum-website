// Local AI App Directory — Experiential (experientiallabs/experiential): self-hostable LLM gateway and coding agent.
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: experientiallabs.ai (home, /privacy, /terms effective 2026-11-17, pricing, robots.txt), the GitHub README,
// docs/reference/providers.md, LICENSE (Apache-2.0), PyPI (0.8.0 uploaded 2026-12-24), releases (desktop beta v0.2.1, 2026-12-21).
// Last upstream update: 2026-12-24 (commit on main / PyPI 0.8.0) -> not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'experiential',
  name: 'Experiential',
  categories: ['routers-gateways', 'terminal-coding-agents'],
  interfaces: ['cli', 'desktop'],
  exposesApi: true,
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: null,
  stars: 26034,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build', 'code'],
  url: 'experientiallabs.ai',
  storeLinks: { web: 'https://experientiallabs.ai', github: 'https://github.com/experientiallabs/experiential' },
  installEffort: 'one-command',
  installEvidence: 'README "pip install experiential" then "exp" (Python 3.12+); desktop app (beta, DMG/deb/AppImage v0.2.1) requires an account sign-in; checked 2026-12-25',
  tagline: {
    en: 'Apache-2.0 LLM gateway and coding agent you can run yourself; the free hosted plan has its own data terms',
    de: 'LLM-Gateway und Coding-Agent unter Apache-2.0 zum Selbstbetrieb; der kostenlose Cloud-Tarif hat eigene Datenbedingungen',
    fr: 'Passerelle LLM et agent de code sous Apache-2.0 à héberger soi-même ; l’offre hébergée gratuite a ses propres conditions de données',
    es: 'Pasarela LLM y agente de código Apache-2.0 que puedes alojar tú; el plan alojado gratuito tiene sus propias condiciones de datos',
    pt: 'Gateway de LLM e agente de código Apache-2.0 para hospedar você mesmo; o plano gratuito na nuvem tem termos de dados próprios',
    ja: '自分で運用できるApache-2.0のLLMゲートウェイ兼コーディングエージェント。無料のホスト型プランには独自のデータ条件があります',
    zh: '可自行部署的 Apache-2.0 LLM 网关与编程智能体；免费托管套餐有单独的数据条款',
    ar: 'بوابة نماذج ووكيل برمجة برخصة Apache-2.0 يمكنك تشغيلها بنفسك، وللخطة المستضافة المجانية شروط بيانات خاصة',
    ko: '직접 운영할 수 있는 Apache-2.0 LLM 게이트웨이 겸 코딩 에이전트. 무료 호스팅 요금제에는 별도 데이터 약관이 있음',
  },
  reviewSlug: 'experiential-review',
  pqReview: { date: '2026-12-25', version: '0.8.0', versionSourceUrl: 'https://pypi.org/project/experiential/' },
  compare: { openaiApi: true, localModels: true, fallback: true },
  verdict: 'Best for developers who want one self-hosted gateway in front of several model providers and local servers; turn telemetry off if unwanted and read the data terms before using the free hosted plan.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/experientiallabs/experiential/commits/main',
  hqCountry: 'US',
  hqCountrySource: 'https://www.experientiallabs.ai/privacy',
}
