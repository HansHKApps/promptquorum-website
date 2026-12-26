// Local AI App Directory — Sourcebot (layer: self-hosted code search and codebase question answering)
// Added 2026-12-25 (batch intake). No maker outreach — independent entry; no founder badge.
// Facts read 2026-12-25 from docs.sourcebot.dev (overview, docker-compose, sizing, language-model-providers, mcp-server,
// activating-a-subscription, v5-to-v6 upgrade guide), sourcebot.dev privacy, terms and pricing, and
// github.com/sourcebot-dev/sourcebot (README, CHANGELOG, LICENSE.md, docker-compose.yml, release v6.2.0).
// HQ: privacy policy section "We are based in the United States" (terms: Delaware law) -> US.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sourcebot',
  name: 'Sourcebot',
  categories: ['local-search', 'dev-tools-testing-docs'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted, but activation and a daily service ping go to the vendor; AI features use the model you configure
  platforms: ['selfhosted'],
  worksWith: ['Ollama'], // docs: Ollama, vLLM, LiteLLM connect as a "Custom" provider
  engine: 'external',
  license: 'Proprietary', // Taqla Software License Agreement; the public repo carries an MIT LICENSE.md but no application source
  price: 'freemium',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // docs: at least 4 GB RAM; language model runs elsewhere
  stars: 4068,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  url: 'www.sourcebot.dev',
  storeLinks: {
    web: 'https://www.sourcebot.dev',
    github: 'https://github.com/sourcebot-dev/sourcebot',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Docs (docker-compose deployment): requires Docker, Docker Compose and Node.js, then "npx setup-sourcebot" and "docker compose up"; no desktop installer; read 2026-12-25',
  mcpSupport: true,
  exposesApi: true,
  tagline: {
    en: 'Self-hosted regex code search across repositories, with cited answers from a model you choose',
    de: 'Selbst gehostete Regex-Codesuche über viele Repositories, mit belegten Antworten eines gewählten Modells',
    fr: 'Recherche de code par regex auto-hébergée, avec réponses citées d’un modèle de votre choix',
    ja: '複数リポジトリを横断する正規表現コード検索（セルフホスト）。選んだモデルで出典付き回答',
    zh: '自托管的跨仓库正则代码搜索，可用自选模型给出带引用的回答',
    es: 'Búsqueda de código con regex autoalojada, con respuestas citadas del modelo que elija',
    pt: 'Busca de código com regex auto-hospedada, com respostas citadas do modelo que você escolher',
    ar: 'بحث في الشيفرة بالتعابير النمطية على خادمك، مع إجابات موثقة من نموذج تختاره',
    ko: '여러 저장소를 검색하는 셀프 호스팅 정규식 코드 검색, 선택한 모델의 출처 달린 답변',
  },
  reviewSlug: 'sourcebot-review',
  pqReview: { date: '2026-12-25', version: '6.2.0', versionSourceUrl: 'https://github.com/sourcebot-dev/sourcebot/releases' },
  compare: { localLlm: true, privateDocs: true, citations: true, mcp: true, ollama: true, webUi: true, dockerDeploy: true },
  verdict: 'Best for teams that want one self-hosted search across many code repositories; limited by required activation, telemetry that no environment variable switches off, a five-user cap on the free Basic plan and a public repository that holds no application source.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // release v6.2.0
  lastUpstreamUpdateSource: 'https://github.com/sourcebot-dev/sourcebot/releases',
  hqCountry: 'US',
  hqCountrySource: 'https://www.sourcebot.dev/privacy',
}
