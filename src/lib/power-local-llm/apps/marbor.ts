// Local AI App Directory — Marbor: self-hosted inference gateway for Ollama, vLLM, llama.cpp, TGI and MLX nodes (layer: router)
// Added 2026-12-25. Facts read 2026-12-25 against marbor.in (home, docs), the GitHub repo Anirudhx7/marbor (README, docs/LIMITATIONS.md,
// docs/ollama.md, docs/mlx.md, SECURITY.md, ROADMAP.md, LICENSE Apache-2.0) and the GitHub API (releases, commits). No hands-on testing.
// Latest release v0.26.0 published 2026-11-27; newest default-branch commit 2026-12-03 (dashboard fix #337). The repo's later "pushed" date is not on main.
// No company, address or country on the site, docs or GitHub profile -> hqCountry unset. ROADMAP announces a future commercial offering.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'marbor',
  name: 'Marbor',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'web'],
  exposesApi: true, // README: Ollama API plus OpenAI-compatible /v1 on port 11434
  locality: 'hybrid', // routes to self-hosted nodes; optional OpenAI/Anthropic overflow, off by default
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'llama.cpp', 'TGI', 'MLX', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // ROADMAP: core stays free; a commercial offering is planned, not available
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no requirement stated for the gateway
  stars: 3, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'serve'],
  url: 'marbor.in',
  storeLinks: {
    github: 'https://github.com/Anirudhx7/marbor',
    web: 'https://marbor.in',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README "Quick Installer (Linux & macOS)": curl ... install.sh | sh; Windows has a .exe binary on Releases v0.26.0; Docker Compose also documented; checked 2026-12-25 (not run)',
  tagline: {
    en: 'Apache-2.0 gateway that sends each request to the GPU node that already has the model loaded, across Ollama, vLLM, llama.cpp and MLX',
    de: 'Apache-2.0-Gateway, das jede Anfrage an den GPU-Knoten schickt, der das Modell schon geladen hat: für Ollama, vLLM, llama.cpp und MLX',
    fr: 'Passerelle Apache-2.0 qui envoie chaque requête au nœud GPU ayant déjà chargé le modèle, pour Ollama, vLLM, llama.cpp et MLX',
    ja: 'モデルを読み込み済みのGPUノードへリクエストを振り分ける、Ollama・vLLM・llama.cpp・MLX向けのApache-2.0ゲートウェイ',
    zh: 'Apache-2.0 网关：把每个请求发给已加载模型的 GPU 节点，支持 Ollama、vLLM、llama.cpp 和 MLX',
    es: 'Pasarela Apache-2.0 que envía cada petición al nodo GPU que ya tiene el modelo cargado, con Ollama, vLLM, llama.cpp y MLX',
    pt: 'Gateway Apache-2.0 que envia cada requisição ao nó de GPU que já tem o modelo carregado, com Ollama, vLLM, llama.cpp e MLX',
    ar: 'بوابة برخصة Apache-2.0 ترسل كل طلب إلى عقدة GPU المحمّل عليها النموذج مسبقًا، مع Ollama وvLLM وllama.cpp وMLX',
    ko: '모델이 이미 올라와 있는 GPU 노드로 요청을 보내는 Ollama·vLLM·llama.cpp·MLX용 Apache-2.0 게이트웨이',
  },
  reviewSlug: 'marbor-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.26.0',
    versionSourceUrl: 'https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0',
  },
  compare: { openaiApi: true, localModels: true, fallback: true }, // README: /v1 API, local runtimes, retry/failover and cloud overflow
  verdict: 'Best for people running several self-hosted GPU nodes who want warm-model routing under Apache-2.0; limited by a single-instance design with no high availability, hardware validation the project lists for only Ollama on NVIDIA, a default admin password to change and a young, one-maintainer code base.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-03', // newest default-branch commit (GitHub API, read 2026-12-25); latest release v0.26.0 2026-11-27
  lastUpstreamUpdateSource: 'https://github.com/Anirudhx7/marbor/commits/main',
}
