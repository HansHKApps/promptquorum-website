// Local AI App Directory — vLLM Semantic Router (vllm-project; layer: LLM router / gateway)
// Added 2026-12-25 from the app intake list. No maker outreach, no founder badge.
// Verified 2026-12-25 (not installed or tested) against vllm-sr.ai docs (install, quickstart, configuration, Ollama, security),
// github.com/vllm-project/semantic-router (README, release v0.5.0, commits, advisory GHSA-xr66-pq9r-2c8j, container start code).
// Last upstream update: substantive commits 2026-12-25; release v0.5.0 2026-12-02 -> not stale. Apache-2.0.
// No privacy policy or legal notice found on the site -> no HQ flag.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vllm-semantic-router',
  name: 'vLLM Semantic Router',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'web'],
  exposesApi: true,
  locality: 'hybrid', // self-hosted router; backends are local servers (Ollama, vLLM) or cloud APIs
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Windows through WSL2 only
  worksWith: ['Ollama', 'vLLM'],
  engine: 'external', // answering models run elsewhere; only its own decision/embedding models run in the stack
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 12, vramGb: null, cpuOnly: true, variesByModel: true }, // install docs: about 12 GiB for the router on CPU
  stars: 6922,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'vllm-sr.ai',
  storeLinks: {
    web: 'https://vllm-sr.ai',
    github: 'https://github.com/vllm-project/semantic-router',
  },
  installEffort: 'terminal-setup',
  installOn: ['mac', 'linux'],
  installEvidence: 'vllm-sr.ai install docs: `install.sh`, pip or uv for the CLI; needs Docker/Podman and Python 3.10+; setup in terminal and local dashboard; checked 2026-12-25',
  tagline: {
    en: 'Open-source router that picks a local or cloud model for each request, run with Docker behind one OpenAI-compatible address',
    de: 'Open-Source-Router, der je Anfrage ein lokales oder Cloud-Modell wählt, per Docker hinter einer OpenAI-kompatiblen Adresse',
    fr: 'Routeur open source qui choisit un modèle local ou cloud pour chaque requête, sous Docker, derrière une adresse compatible OpenAI',
    es: 'Router de código abierto que elige un modelo local o en la nube para cada petición, con Docker y una dirección compatible con OpenAI',
    pt: 'Roteador de código aberto que escolhe um modelo local ou na nuvem para cada requisição, com Docker e endereço compatível com OpenAI',
    ja: 'リクエストごとにローカルかクラウドのモデルを選ぶオープンソースのルーター。Dockerで動き、OpenAI互換の接続先を提供',
    zh: '开源路由器，为每个请求选择本地或云端模型，用 Docker 运行，提供兼容 OpenAI 的统一地址',
    ar: 'موجّه مفتوح المصدر يختار نموذجاً محلياً أو سحابياً لكل طلب، ويعمل عبر Docker خلف عنوان متوافق مع OpenAI',
    ko: '요청마다 로컬 또는 클라우드 모델을 고르는 오픈소스 라우터로, Docker에서 OpenAI 호환 주소를 제공',
  },
  reviewSlug: 'vllm-semantic-router-review',
  pqReview: { date: '2026-12-25', version: '0.5.0', versionSourceUrl: 'https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0' },
  compare: { openaiApi: true, localModels: true, fallback: true }, // docs: OpenAI-compatible API, Ollama/vLLM backends, fallback stage in routing pipeline (faq.md)
  verdict: 'Best for people with several models who want request content to decide which one answers; limited by a heavy Docker stack (about 12 GiB for the router on CPU) and a documented example listener that is open to the network without a key. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commits on main; release v0.5.0 2026-12-02
  lastUpstreamUpdateSource: 'https://github.com/vllm-project/semantic-router/commits/main',
}
