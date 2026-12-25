// Local AI App Directory — LLM Router by radlab-dev-group (layer: self-hosted LLM gateway / router)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: github.com/radlab-dev-group/llm-router (README, CHANGELOG, docs, CLI README, releases),
// pypi.org/project/radlab-llm-router and llm-router.cloud (home, privacy.html). No imprint page exists.
// HQ: privacy.html names no legal entity or address; the only authority it names is Poland's UODO (as an example of a
// local data-protection authority) -> PL under the owner's privacy-policy rule (2026-11-15).
// Last upstream update: code merged 2026-12-21 (release v1.1.13, 2026-12-13) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llm-router',
  name: 'LLM Router',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'library'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted gateway; routes to local servers or cloud providers as configured
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'LM Studio', 'llama.cpp', 'OpenAI', 'Anthropic'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 16,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'llm-router.cloud',
  storeLinks: {
    web: 'https://llm-router.cloud',
    github: 'https://github.com/radlab-dev-group/llm-router',
  },
  installEffort: 'one-command',
  installEvidence: 'README Quick Start: `pip install radlab-llm-router[api]` (PyPI 1.1.13) or quay.io/radlab/llm-router image; a models config file is needed to route; no desktop installer; checked 2026-12-25',
  tagline: {
    en: 'Self-hosted gateway that puts Ollama, vLLM and cloud APIs behind one endpoint; authentication is off until enabled',
    de: 'Selbst gehostetes Gateway für Ollama, vLLM und Cloud-APIs hinter einem Endpunkt; Authentifizierung ab Werk aus',
    fr: 'Passerelle auto-hébergée : Ollama, vLLM et API cloud derrière un seul point ; authentification coupée par défaut',
    es: 'Pasarela autoalojada que reúne Ollama, vLLM y API en la nube; la autenticación viene desactivada',
    pt: 'Gateway auto-hospedado que une Ollama, vLLM e APIs em nuvem; a autenticação vem desligada',
    ja: 'OllamaやvLLM、クラウドAPIを1つにまとめるセルフホスト型ゲートウェイ。認証は有効化するまで無効',
    zh: '把 Ollama、vLLM 和云端 API 统一到一个接口的自托管网关；身份验证需手动开启',
    ar: 'بوابة ذاتية الاستضافة تجمع Ollama وvLLM وواجهات السحابة خلف نقطة واحدة؛ المصادقة معطّلة حتى تفعّلها',
    ko: 'Ollama, vLLM, 클라우드 API를 하나로 묶는 자체 호스팅 게이트웨이. 인증은 직접 켜야 합니다',
  },
  reviewSlug: 'llm-router-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.1.13',
    versionSourceUrl: 'https://github.com/radlab-dev-group/llm-router/releases',
  },
  compare: { openaiApi: true, localModels: true, fallback: true }, // README: OpenAI-compatible endpoints, vLLM/Ollama/LM Studio providers, load balancing + fallback_model
  verdict: 'Best for teams running their own inference servers that want one endpoint with failover under Apache-2.0; limited by authentication and masking being off by default, a config-file setup and no desktop installer; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21', // merged code changes on master; latest release v1.1.13 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/radlab-dev-group/llm-router/commits',
  hqCountry: 'PL',
  hqCountrySource: 'https://llm-router.cloud/privacy.html',
}
