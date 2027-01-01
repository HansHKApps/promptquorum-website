// Local AI App Directory — New API by QuantumNous (layer: router / gateway)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: newapi.ai (homepage links the repo; repo homepage field is newapi.ai), docs.newapi.ai
// (project introduction, installation), github.com/QuantumNous/new-api (README, LICENSE, NOTICE, docker-compose.yml,
// relay/channel/ollama, relay/channel/codex, security advisories GHSA-8r8v-xf7q-rcpr and GHSA-6x2c-phff-wx57, issues 3389 and 4543),
// release v1.0.0-rc.53 (published 2026-12-17).
// Editorial note: one optional channel type (Codex) relays a ChatGPT account sign-in token; the review says so.
// HQ: unset. No privacy policy or imprint found on newapi.ai (404, no footer link); the docs footer's ICP filing number is not a company statement.
// Last upstream update: 2026-12-24 = commits on main -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'new-api',
  name: 'New API',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'web'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted gateway; upstreams are cloud providers or the operator's own model servers such as Ollama
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'Gemini API'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free', // AGPL; the maker offers a commercial licence on request
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // gateway only, no model runtime
  stars: 54210, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'newapi.ai',
  storeLinks: {
    web: 'https://www.newapi.ai',
    github: 'https://github.com/QuantumNous/new-api',
  },
  installEffort: 'one-command',
  installEvidence: 'README "Try locally with Docker" single docker run command; release v1.0.0-rc.53 also ships plain server binaries for Windows, macOS and Linux; checked 2026-12-25 (not downloaded or run)',
  tagline: {
    en: 'Self-hosted AGPL gateway that puts cloud APIs and local model servers behind one address, with keys, quotas and usage logs',
    de: 'Selbst betriebenes AGPL-Gateway: Cloud-APIs und lokale Modellserver unter einer Adresse, mit Schlüsseln, Kontingenten und Protokollen',
    fr: 'Passerelle AGPL auto-hébergée : API cloud et serveurs de modèles locaux à une seule adresse, avec clés, quotas et journaux',
    ja: 'クラウドAPIとローカルのモデルサーバーを一つの窓口にまとめる、自前運用のAGPLゲートウェイ。キー、利用枠、ログ管理付き',
    zh: '自托管的 AGPL 网关：用一个地址统一访问云端 API 和本地模型服务器，带密钥、额度和用量日志',
    es: 'Pasarela AGPL autoalojada: API en la nube y servidores de modelos locales en una sola dirección, con claves, cuotas y registros',
    pt: 'Gateway AGPL auto-hospedado: APIs na nuvem e servidores de modelos locais em um só endereço, com chaves, cotas e logs',
    ar: 'بوابة ذاتية الاستضافة برخصة AGPL تجمع واجهات السحابة وخوادم النماذج المحلية في عنوان واحد مع مفاتيح وحصص وسجلات',
    ko: '클라우드 API와 로컬 모델 서버를 한 주소로 묶는 자체 호스팅 AGPL 게이트웨이. 키, 할당량, 사용 로그 제공',
  },
  reviewSlug: 'new-api-review',
  pqReview: { date: '2027-01-01', version: 'v1.0.0', versionSourceUrl: 'https://github.com/QuantumNous/new-api/releases/tag/v1.0.0' },
  // Comparison attributes from the README on 2026-12-25; a missing key = not stated there, never false.
  compare: { openaiApi: true, localModels: true, fallback: true }, // README: OpenAI-compatible endpoints, retries and channel weights; Ollama channel in the source
  verdict: 'Best for people or teams who want one gateway with users, keys, quotas and usage logs in front of cloud and local models; limited by sample passwords in the Compose file, security advisories published during 2026 (fixes released), AGPL duties with extra attribution terms and a first formal release the project itself does not yet call bug-free. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31', // release v1.0.0 (GitHub API, read 2027-01-01)
  lastUpstreamUpdateSource: 'https://github.com/QuantumNous/new-api/releases/tag/v1.0.0',
}
