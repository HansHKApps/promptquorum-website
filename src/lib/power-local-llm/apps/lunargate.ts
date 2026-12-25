// Local AI App Directory — LunarGate (layer: self-hosted LLM gateway / router)
// Added 2026-12-25. No maker outreach; no founder badge. Not hands-on tested by PromptQuorum.
// Sources read 2026-12-25: lunargate.ai (+ /pricing, /cookie-policy), GitHub lunargate-ai/gateway (README, LICENSE MIT, releases, commits, configs),
// docs.lunargate.ai (quickstart, observability, data_sharing, security, caching, changelog, install script).
// Latest release v0.4.2 (2026-11-06) = newest commit 2026-11-06 -> NOT stale.
// Price 'free': the gateway is free and the Dashboard has a free tier; paid Dashboard tiers are listed as coming soon (not yet purchasable).
// No privacy policy, terms or imprint found on lunargate.ai, so no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lunargate',
  name: 'LunarGate',
  categories: ['routers-gateways'],
  interfaces: ['cli'],
  locality: 'hybrid', // runs on your server; requests go to the configured providers, local (Ollama) or cloud; optional hosted Dashboard, off by default
  platforms: ['mac', 'linux', 'selfhosted'], // Homebrew (macOS), install script (Linux), container image ghcr.io/lunargate-ai/gateway
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'DeepSeek', 'OpenAI-compatible servers'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // none stated for the gateway; model hardware depends on the backend
  stars: 25, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'lunargate.ai',
  storeLinks: {
    github: 'https://github.com/lunargate-ai/gateway',
    web: 'https://lunargate.ai',
  },
  exposesApi: true,
  installEffort: 'one-command',
  installEvidence: 'README: `brew tap lunargate-ai/tap && brew install lunargate` (macOS), `curl -fsSL https://get.lunargate.ai/install.sh | sh` (Linux); v0.4.2 release assets are darwin/linux tar.gz; a config.yaml must be written by hand; checked 2026-12-25 (not run)',
  tagline: {
    en: 'Free, MIT-licensed self-hosted AI gateway with one OpenAI-compatible endpoint for local Ollama and cloud models; hosted Dashboard optional',
    de: 'Kostenloses, selbst gehostetes KI-Gateway unter MIT-Lizenz mit einer OpenAI-kompatiblen Adresse für Ollama und Cloud-Modelle; Dashboard optional',
    fr: 'Passerelle IA auto-hébergée gratuite sous licence MIT, une seule adresse compatible OpenAI pour Ollama et le cloud ; tableau de bord facultatif',
    ja: 'ローカルのOllamaとクラウドのモデルをOpenAI互換の窓口ひとつで使える、無料のMITライセンスのセルフホスト型AIゲートウェイ',
    zh: '免费的 MIT 许可自托管 AI 网关，用一个兼容 OpenAI 的接口连接本地 Ollama 与云端模型；仪表板可选',
    es: 'Pasarela de IA autoalojada, gratuita y con licencia MIT, con una dirección compatible con OpenAI para Ollama y la nube; panel opcional',
    pt: 'Gateway de IA auto-hospedado, gratuito e sob licença MIT, com um endereço compatível com OpenAI para Ollama e nuvem; painel opcional',
    ar: 'بوابة ذكاء اصطناعي ذاتية الاستضافة مجانية برخصة MIT بعنوان متوافق مع OpenAI لنماذج Ollama والسحابة؛ لوحة التحكم اختيارية',
    ko: '로컬 Ollama와 클라우드 모델을 OpenAI 호환 주소 하나로 쓰는 무료 MIT 셀프호스팅 AI 게이트웨이. 대시보드는 선택 사항',
  },
  reviewSlug: 'lunargate-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.4.2',
    versionSourceUrl: 'https://github.com/lunargate-ai/gateway/releases/latest',
  },
  compare: { openaiApi: true, localModels: true, fallback: true }, // README: OpenAI-compatible API, Ollama upstream, retries/fallbacks/circuit breakers (read 2026-12-25)
  verdict: 'Best for developers who want a small MIT-licensed gateway in front of local Ollama and cloud models with a config file they control; limited by basic inbound authentication, a hosted Dashboard with no privacy policy found, a remote-control setting that carries request content and no independent benchmarks.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-06', // release v0.4.2 and newest commit
  lastUpstreamUpdateSource: 'https://github.com/lunargate-ai/gateway/releases',
}
