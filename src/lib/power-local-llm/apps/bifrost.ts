// Local AI App Directory — Bifrost (layer: self-hosted AI gateway / router) by Maxim (H3 Labs Inc)
// Added 2026-12-25 (app intake batch). No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: getmaxim.ai/bifrost, getmaxim.ai privacy policy (H3 Labs Inc, Mountain View, CA) and terms,
// docs.getbifrost.ai (setup guide, observability, Ollama provider, provider overview) and github.com/maximhq/bifrost
// (README, LICENSE Apache-2.0, releases, commits). Nothing installed or tested.
// Last upstream update: 2026-12-24 (code commits); latest gateway release transports/v2.9.2 on 2026-12-18 -> NOT stale.
// Re-read 2027-01-01: setup guide, observability, Ollama/vLLM pages; gateway 2.10.0 (2026-12-28), repository pushed 2026-12-31.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bifrost',
  name: 'Bifrost',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'web', 'library'],
  locality: 'hybrid', // self-hosted gateway; can route to local servers (Ollama, vLLM) or cloud providers
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'vLLM', 'OpenAI API', 'Anthropic API', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0', // repository LICENSE; an Enterprise edition is sold separately
  price: 'freemium',
  hardware: null, // no minimum stated on the pages read
  stars: 10671,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'getmaxim.ai/bifrost',
  storeLinks: {
    web: 'https://getmaxim.ai/bifrost',
    github: 'https://github.com/maximhq/bifrost',
  },
  installEffort: 'one-command',
  installEvidence: 'docs.getbifrost.ai setup guide: `npx -y @maximhq/bifrost` or `docker run -p 8080:8080 maximhq/bifrost`; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://www.getmaxim.ai/privacy-policy',
  tagline: {
    en: 'Self-hosted AI gateway with one OpenAI-compatible API for cloud providers and local servers such as Ollama and vLLM',
    de: 'Selbst gehostetes KI-Gateway mit einer OpenAI-kompatiblen API für Cloud-Anbieter und lokale Server wie Ollama und vLLM',
    fr: 'Passerelle d’IA auto-hébergée : une API compatible OpenAI pour les fournisseurs cloud et des serveurs locaux comme Ollama et vLLM',
    ja: 'クラウドとOllama・vLLMなどのローカルサーバーを1つのOpenAI互換APIでまとめるセルフホスト型AIゲートウェイ',
    zh: '自托管 AI 网关，用一个兼容 OpenAI 的接口对接云端服务商和 Ollama、vLLM 等本地服务',
    es: 'Pasarela de IA autoalojada con una API compatible con OpenAI para la nube y servidores locales como Ollama y vLLM',
    pt: 'Gateway de IA self-hosted com uma API compatível com OpenAI para nuvem e servidores locais como Ollama e vLLM',
    ar: 'بوابة ذكاء اصطناعي ذاتية الاستضافة بواجهة متوافقة مع OpenAI للمزودين السحابيين والخوادم المحلية مثل Ollama وvLLM',
    ko: '클라우드 제공자와 Ollama·vLLM 같은 로컬 서버를 하나의 OpenAI 호환 API로 묶는 자체 호스팅 AI 게이트웨이',
  },
  reviewSlug: 'bifrost-review',
  pqReview: { date: '2027-01-01', version: '2.10.0', versionSourceUrl: 'https://github.com/maximhq/bifrost/releases' },
  compare: { openaiApi: true, localModels: true, fallback: true },
  verdict: 'Best for developers who want one gateway with a web interface for local and cloud models; limited by a fresh install without a password, request content logged by default and some capabilities reserved for the paid Enterprise edition. Not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/maximhq/bifrost/commits/dev',
}
