// Local AI App Directory — GoModel (enterpilot, Inc.; layer: AI gateway)
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge. Not installed or tested.
// Verified 2026-12-25: github.com/ENTERPILOT/GoModel (README, .env.template, releases, commits), gomodel.enterpilot.io/privacy.
// Last upstream: release v0.2.15 2026-12-23 -> not stale.
// HQ: privacy policy names enterpilot, Inc., a Delaware corporation (US).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'gomodel',
  name: 'GoModel',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'web'],
  exposesApi: true,
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'SGLang', 'llama.cpp', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: false },
  stars: 1496,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'gomodel.enterpilot.io',
  storeLinks: { web: 'https://gomodel.enterpilot.io/', github: 'https://github.com/ENTERPILOT/GoModel' },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'README Quick Start: docker run, install.sh (macOS/Linux) and install.ps1 (Windows); checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://gomodel.enterpilot.io/privacy/',
  tagline: {
    en: 'MIT AI gateway in Go for cloud APIs and local servers with keys, budgets and failover; open to any request until a master key is set',
    de: 'KI-Gateway in Go unter MIT für Cloud-APIs und lokale Server mit Schlüsseln, Budgets und Failover; ohne Master-Key für alle offen',
    fr: 'Passerelle IA en Go sous MIT pour API cloud et serveurs locaux avec clés, budgets et bascule ; ouverte à tous sans clé maître',
    es: 'Pasarela de IA en Go con licencia MIT para API en la nube y servidores locales con claves y presupuestos; abierta sin clave maestra',
    pt: 'Gateway de IA em Go sob MIT para APIs na nuvem e servidores locais com chaves, orçamentos e failover; aberto sem chave mestra',
    ja: 'クラウドAPIとローカルサーバーを束ねるMITのGo製AIゲートウェイ。鍵・予算・切替に対応し、マスターキー未設定では全要求を受付',
    zh: '用 Go 编写的 MIT AI 网关，连接云端 API 和本地服务器，支持密钥、预算和故障切换；未设主密钥时接受任何请求',
    ar: 'بوابة ذكاء اصطناعي بلغة Go برخصة MIT للسحابة والخوادم المحلية بمفاتيح وميزانيات، وتقبل أي طلب دون مفتاح رئيسي',
    ko: '클라우드 API와 로컬 서버를 묶는 Go 기반 MIT AI 게이트웨이. 키·예산·장애 전환 지원, 마스터 키 없으면 모두 허용',
  },
  reviewSlug: 'gomodel-review',
  pqReview: { date: '2026-12-25', version: '0.2.15', versionSourceUrl: 'https://github.com/ENTERPILOT/GoModel/releases/tag/v0.2.15' },
  compare: { openaiApi: true, localModels: true, fallback: true },
  verdict: 'Best for one self-hosted address with keys and budgets across cloud and local providers; accepts any request until a master key is set. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/ENTERPILOT/GoModel/releases/tag/v0.2.15',
}
