// Local AI App Directory — llamactl (layer: router/manager for local llama.cpp, MLX and vLLM servers, with web dashboard)
// Added 2026-12-25 in the 158-app intake. Facts read 2026-12-25 from github.com/lordmathis/llamactl (README, docs/authentication.md,
// docs/installation.md, docs/configuration.md, docs/quick-start.md, docs/managing-models.md), the v0.23.1 release (2026-11-26) and its
// asset list, and llamactl.org (documentation site, redirects to /dev/). No hands-on testing. GitHub owner type: User (individual maintainer).
// No privacy-policy page and no impressum found: no HQ flag. License MIT per README and the GitHub API license field.
// Freshness: latest release v0.23.1 published 2026-11-26 (contains code fixes, not only dependency bumps); not stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llamactl',
  name: 'llamactl',
  categories: ['routers-gateways', 'runtimes-managers'],
  interfaces: ['cli', 'web'],
  exposesApi: true, // README: OpenAI-compatible chat completions and resources endpoints, Anthropic messages endpoint depending on backend — checked 2026-12-25
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['llama.cpp', 'MLX-LM', 'vLLM', 'Docker', 'Hugging Face'],
  engine: 'external', // manages llama-server, MLX-LM or vLLM that the user installs or runs through Docker; no built-in engine
  license: 'MIT', // README + GitHub API license field, read 2026-12-25
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs name no hardware list; it depends on the backend and model
  stars: 167, // github.com/lordmathis/llamactl via GitHub API, read 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve'],
  url: 'llamactl.org',
  storeLinks: {
    github: 'https://github.com/lordmathis/llamactl',
    web: 'https://llamactl.org',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v0.23.1 ships archives only (windows-amd64.zip, linux-amd64.tar.gz, linux-arm64.tar.gz, macos-arm64.tar.gz, no installer); the README quick start needs a separately installed backend (llama-server, MLX-LM or vLLM) or Docker, then runs llamactl in a terminal and opens http://localhost:8080',
  tagline: {
    en: 'Web dashboard and router that starts, stops and routes OpenAI-compatible requests to llama.cpp, MLX and vLLM model servers',
    de: 'Web-Dashboard und Router, das llama.cpp-, MLX- und vLLM-Modellserver startet, stoppt und OpenAI-kompatible Anfragen an sie weiterleitet',
    fr: 'Tableau de bord web et routeur qui démarre, arrête et achemine des requêtes compatibles OpenAI vers des serveurs de modèles llama.cpp, MLX et vLLM',
    ja: 'llama.cpp・MLX・vLLMのモデルサーバーを起動・停止し、OpenAI互換リクエストを振り分けるWebダッシュボード兼ルーター',
    zh: '网页仪表盘兼路由器，可启动、停止 llama.cpp、MLX 和 vLLM 模型服务器并转发兼容 OpenAI 的请求',
    es: 'Panel web y router que arranca, detiene y enruta peticiones compatibles con OpenAI a servidores de modelos llama.cpp, MLX y vLLM',
    pt: 'Painel web e roteador que inicia, para e encaminha requisições compatíveis com a OpenAI a servidores de modelos llama.cpp, MLX e vLLM',
    ar: 'لوحة ويب وموجِّه يشغّل خوادم نماذج llama.cpp وMLX وvLLM ويوقفها ويوجّه إليها طلبات متوافقة مع OpenAI',
    ko: 'llama.cpp, MLX, vLLM 모델 서버를 시작·중지하고 OpenAI 호환 요청을 전달하는 웹 대시보드 겸 라우터',
  },
  reviewSlug: 'llamactl-review',
  // Comparison attributes (routers-gateways + runtimes-managers segments) from the README on 2026-12-25; a missing key = not stated, never false.
  compare: { openaiApi: true, localModels: true, headless: true },
  pqReview: {
    date: '2027-01-01',
    version: '0.23.1',
    versionSourceUrl: 'https://github.com/lordmathis/llamactl/releases/tag/v0.23.1',
  },
  verdict: 'Best for people who already run local llama.cpp, MLX or vLLM servers and want one dashboard and one OpenAI-compatible endpoint for them; limited by no built-in engine, a default that listens on all network interfaces, management access that equals host access and behavior PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-28', // last push (GitHub), newer than the v0.23.1 release of 2026-11-26; read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/lordmathis/llamactl',
}
