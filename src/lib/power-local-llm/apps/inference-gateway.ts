// Local AI App Directory — Inference Gateway (layer: self-hosted OpenAI-compatible LLM gateway)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/inference-gateway/inference-gateway (Apache-2.0 LICENSE, README, Configurations.md,
// Dockerfile.goreleaser, releases) and docs.inference-gateway.com. Last substantive update: release v0.71.3, 2026-12-07 -> NOT stale.
// HQ: no privacy policy or impressum on docs.inference-gateway.com (404). The GitHub organisation profile says "Germany";
// left unset for the owner to decide.

// Re-read 2027-01-01: release v0.73.0 (2027-01-01).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'inference-gateway',
  name: 'Inference Gateway',
  categories: ['routers-gateways'],
  interfaces: ['cli'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted proxy; requests go to cloud providers or the operator's own model servers
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // proxy only for chat; optional local audio/video engines not rated
  stars: 212, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'docs.inference-gateway.com',
  storeLinks: {
    web: 'https://docs.inference-gateway.com',
    github: 'https://github.com/inference-gateway/inference-gateway',
  },
  installEffort: 'one-command',
  installEvidence: 'getting-started docker run command and README install.sh; release v0.71.3 archives for Linux, macOS, Windows; checked 2026-12-25 (not downloaded or run)',
  tagline: {
    en: 'Open-source gateway that puts cloud APIs and local Ollama or llama.cpp servers behind one OpenAI-compatible address; its docs show authentication off by default',
    de: 'Quelloffenes Gateway, das Cloud-APIs und lokale Ollama- oder llama.cpp-Server hinter eine OpenAI-kompatible Adresse stellt; laut Dokumentation Anmeldung standardmäßig aus',
    fr: 'Passerelle open source réunissant API cloud et serveurs locaux Ollama ou llama.cpp derrière une adresse compatible OpenAI ; authentification désactivée par défaut selon la documentation',
    ja: 'クラウドAPIとローカルのOllama・llama.cppをOpenAI互換の1アドレスにまとめるオープンソースのゲートウェイ。資料では認証は初期オフ',
    zh: '开源网关，把云端 API 与本地 Ollama、llama.cpp 服务器统一到一个兼容 OpenAI 的地址；文档显示认证默认关闭',
    es: 'Pasarela de código abierto que une API en la nube y servidores locales Ollama o llama.cpp en una dirección compatible con OpenAI; según su documentación, autenticación desactivada por defecto',
    pt: 'Gateway de código aberto que junta APIs na nuvem e servidores locais Ollama ou llama.cpp num endereço compatível com OpenAI; segundo a documentação, autenticação desligada por padrão',
    ar: 'بوابة مفتوحة المصدر تضع واجهات السحابة وخوادم Ollama أو llama.cpp المحلية خلف عنوان متوافق مع OpenAI؛ ويُظهر توثيقه أن المصادقة متوقفة افتراضياً',
    ko: '클라우드 API와 로컬 Ollama·llama.cpp 서버를 하나의 OpenAI 호환 주소로 묶는 오픈 소스 게이트웨이. 문서상 인증은 기본 꺼짐',
  },
  reviewSlug: 'inference-gateway-review',
  pqReview: { date: '2027-01-01', version: '0.73.0', versionSourceUrl: 'https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0' },
  // fallback: true = round-robin load balancing across model pools (opt-in); automatic failover is documented as a later phase.
  compare: { openaiApi: true, localModels: true, fallback: true },
  verdict: 'Best for developers who want one API over cloud and local models and will set up login and network limits first; its configuration reference shows authentication off by default, and its routing docs list failover as later work. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0',
}
