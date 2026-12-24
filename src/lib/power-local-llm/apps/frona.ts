// Local AI App Directory — Frona (layer: free self-hosted app, source-available BSL 1.1 with an Apache-2.0 change
// date; self-hosted personal AI assistant platform that runs autonomous agents in sandboxes on the user's own
// server; the model comes from the provider the user connects: cloud APIs, or a local Ollama endpoint)
// Added 2026-12-24 at the owner's request (list entry "Frona, frona.ai, 100-499 GitHub stars"). Identity check done
// first: frona.ai answers with a 302 to docs.frona.ai; the GitHub org fronalabs ("Frona AI") lists www.frona.ai as
// its website, the repo fronalabs/frona has homepage docs.frona.ai, and the docs home links back to the repo and to
// release v2026.12.0, so site and repo are the same app. No maker outreach; independent PromptQuorum entry; no
// founder-review badge. NOT hands-on tested.
// Sources read 2026-12-24:
// - docs.frona.ai (home: "Personal AI Assistant ... Everything runs self-hosted in sandboxes you control"; Quickstart:
//   docker-compose.yml with ghcr.io/fronalabs/frona, browserless and searxng; Deployment overview: "Frona is designed
//   to run on your own infrastructure. There's no hosted version."; Requirements: min 2 CPU cores / 4 GB RAM / 20 GB
//   disk, recommended 4+ cores / 8+ GB / 50+ GB SSD, Docker 24+ with Compose v2 or Podman, Linux recommended
//   (Landlock sandboxing only works on Linux), "macOS works for development but CLI sandboxing is limited"; provider
//   list incl. "Ollama (self-hosted, no API key needed)"; Providers & Models; Sandbox: network access default is
//   full access; Comparison page reviewed by the maker against OpenClaw and Hermes Agent, not relied on for facts);
// - github.com/fronalabs/frona (README: Security First, Features, Quickstart, Providers incl. "Ollama (local)";
//   LICENSE = Business Source License 1.1, Licensor Frona Labs, Additional Use Grant bars use as an "Agent Platform
//   Service", Change Date 2029-02-28, Change License Apache-2.0; README badge BSL 1.1 matches the file; GitHub API
//   shows licence "Other/NOASSERTION" because BSL is not an SPDX-detected licence in the API);
// - api.github.com/repos/fronalabs/frona: stargazers_count 205, forks 24, open issues 0, created 2026-02-28, pushed_at
//   2026-12-12T23:56:56Z, not archived; org fronalabs = type Organization, name "Frona AI", blog www.frona.ai, email
//   info@frona.ai, profile location "United States of America" (a GitHub profile field, not a policy page, so NOT used
//   for the flag), org created 2021-05-25; one dominant contributor (syncer, 1,281 commits);
// - github.com/fronalabs/frona/releases/tag/v2026.12.0 (published 2026-12-15T04:59:12Z; no binary assets: delivery is
//   the container image); earlier releases v2026.11.0 (2026-11-02) and v2026.10.0 (2026-10-03).
// - No privacy policy, terms, imprint or about page exists on frona.ai / docs.frona.ai (docs.frona.ai/privacy, /terms,
//   /about answer 404; frona.ai paths 302 to the docs home), so no company address, governing law or country is stated.
// Notes:
// - locality 'hybrid': the platform is self-hosted only (maker: "There's no hosted version", data on the user's
//   server) and a local Ollama endpoint is a documented provider, but the same pages list many cloud LLM providers
//   and say traffic goes from the user's instance directly to the chosen provider; the maker does not call it "local AI".
// - engine 'external': Frona ships no model weights.
// - price 'free': no price, plan or paid tier on the maker's pages; the licence permits use except as an Agent
//   Platform Service. The review states it as the maker's licence terms, not as "free software".
// - license BSL-1.1 is source-available, not open source (the licence file says so); change date 2029-02-28 to Apache-2.0.
// - hardware: variesByModel; the maker's own floor (4 GB RAM / 2 cores for the platform, without a local model) goes in
//   the review text, not in the tile numbers.
// - installEffort 'terminal-setup': easiest official path is a three-service Docker Compose file (Frona, Browserless,
//   SearXNG) started with `docker compose up -d`, then a setup wizard; no installer or one-line command.
// - hqCountry/hqCountrySource intentionally UNSET: no privacy policy/terms/imprint exists; only a GitHub profile field
//   says "United States of America". Listed in the run report.
// Last upstream update: 2026-12-15 (release v2026.12.0; last push on the default branch 2026-12-12) → NOT stale
// (9 days before this 2026-12-24 check).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'frona',
  name: 'Frona',
  categories: ['autonomous-agents', 'personal-assistants'],
  interfaces: ['web'],
  locality: 'hybrid', // self-hosted platform and data on the user's server; the model comes from the connected provider (cloud API, or a local Ollama endpoint)
  platforms: ['selfhosted', 'linux', 'mac'], // docs: Docker/Podman; Linux recommended for production, macOS works for development with limited CLI sandboxing; no Windows statement
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic', 'Google Gemini', 'OpenRouter'],
  engine: 'external',
  license: 'BSL-1.1 (source-available; not usable as a hosted agent-platform service; changes to Apache-2.0 on 2029-02-28)', // LICENSE file + README badge, checked 2026-12-24
  price: 'free', // no price or paid plan on docs.frona.ai or in the repo; licence permits use except as an Agent Platform Service, checked 2026-12-24
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs Requirements: platform alone min 2 cores / 4 GB RAM, recommended 4+ cores / 8+ GB; model load depends on the provider or Ollama model chosen
  stars: 205, // github.com/fronalabs/frona, GitHub API 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['agent', 'chat', 'build'],
  url: 'frona.ai',
  storeLinks: {
    web: 'https://frona.ai',
    github: 'https://github.com/fronalabs/frona',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'docs.frona.ai/platform/quickstart.html and README Quickstart, checked 2026-12-24: create a docker-compose.yml with three services (ghcr.io/fronalabs/frona, Browserless, SearXNG), run `docker compose up -d`, open http://localhost:3001 and finish the setup wizard (account + LLM provider). GitHub Releases v2026.12.0 lists no installer assets; there is no hosted version (docs: "There\'s no hosted version").',
  tagline: {
    en: 'Self-hosted personal AI assistant platform (BSL 1.1, source on GitHub) that runs autonomous agents in sandboxes on your own server; each agent uses the model provider you connect, from cloud APIs to a local Ollama endpoint',
    de: 'Selbst gehostete Plattform für persönliche KI-Assistenten (BSL 1.1, Quellcode auf GitHub), die autonome Agenten in Sandboxes auf Ihrem eigenen Server ausführt; jeder Agent nutzt den verbundenen Modellanbieter, von Cloud-APIs bis zu einem lokalen Ollama-Endpunkt',
    fr: 'Plateforme d\'assistant IA personnel auto-hébergée (BSL 1.1, code source sur GitHub) qui exécute des agents autonomes dans des sandboxes sur votre propre serveur ; chaque agent utilise le fournisseur de modèle connecté, des API cloud à un point d\'accès Ollama local',
    ja: 'セルフホスト型のパーソナルAIアシスタント基盤（BSL 1.1、ソースはGitHubで公開）。自前のサーバー上のサンドボックスで自律エージェントを動かし、各エージェントは接続したモデルプロバイダー（クラウドAPIからローカルのOllamaエンドポイントまで）を使用',
    zh: '自托管的个人 AI 助手平台（BSL 1.1，源码在 GitHub），在你自己的服务器上的沙箱中运行自主智能体；每个智能体使用你连接的模型提供方，从云端 API 到本地 Ollama 端点均可',
    es: 'Plataforma de asistente de IA personal autoalojada (BSL 1.1, código fuente en GitHub) que ejecuta agentes autónomos en sandboxes en tu propio servidor; cada agente usa el proveedor de modelos que conectes, desde APIs en la nube hasta un endpoint local de Ollama',
    pt: 'Plataforma de assistente de IA pessoal auto-hospedada (BSL 1.1, código-fonte no GitHub) que executa agentes autônomos em sandboxes no seu próprio servidor; cada agente usa o provedor de modelos que você conectar, de APIs na nuvem a um endpoint local do Ollama',
    ar: 'منصة مساعد ذكاء اصطناعي شخصي مستضافة ذاتياً (BSL 1.1، والشيفرة المصدرية على GitHub) تشغّل وكلاء مستقلين داخل بيئات معزولة على خادمك الخاص؛ يستخدم كل وكيل مزوّد النماذج الذي تربطه، من واجهات برمجة سحابية إلى نقطة Ollama محلية',
    ko: '자체 서버의 샌드박스에서 자율 에이전트를 실행하는 셀프호스팅 개인 AI 어시스턴트 플랫폼(BSL 1.1, 소스는 GitHub 공개)입니다. 각 에이전트는 연결한 모델 제공자(클라우드 API부터 로컬 Ollama 엔드포인트까지)를 사용합니다',
  },
  reviewSlug: 'frona-review',
  // Comparison attributes (autonomous-agents and personal-assistants segments): verified against the README (Providers:
  // "Ollama (local)"; Features: browser automation, code execution, memory backends, MCP, channels; Security First:
  // per-principal sandboxing) and docs.frona.ai on 2026-12-24; a missing key means not stated there, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, sandbox: true, toolUse: true },
  mcpSupport: true, // README Features: MCP servers installable from the public registry, each in its own sandbox
  pqReview: {
    date: '2026-12-24',
    version: 'v2026.12.0',
    versionSourceUrl: 'https://github.com/fronalabs/frona/releases/tag/v2026.12.0',
  },
  verdict: 'Best for someone comfortable with Docker who wants a self-hosted multi-user assistant platform whose agents run in policy-controlled sandboxes with a credential vault, and who may point it at a local Ollama model or at cloud providers — weaker fit for anyone who wants a one-click desktop installer, a fully offline setup out of the box (default network access for agents is full access and most listed providers are cloud services), a named company and jurisdiction behind the product, or OSI open-source terms (BSL 1.1 bars offering it as a hosted agent-platform service and turns into Apache-2.0 on 2029-02-28).',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-15', // newer of release v2026.12.0 (2026-12-15) and last push (2026-12-12), GitHub API 2026-12-24
  lastUpstreamUpdateSource: 'https://github.com/fronalabs/frona',
}
