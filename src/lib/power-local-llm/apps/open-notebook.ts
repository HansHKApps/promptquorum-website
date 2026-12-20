// Local AI App Directory — Open Notebook (layer: self-hosted research notebook, document chat / RAG)
// Added 2026-12-20. Facts read 2026-12-20 from github.com/lfnovo/open-notebook (README, docs, GitHub API, Releases, CHANGELOG) and www.open-notebook.ai; no hands-on testing.
// hybrid: runs on your own server via Docker; local engines (Ollama, LM Studio, any OpenAI-compatible server) or 20+ cloud providers, chosen by the user.
// Not the same tool as `ai-notebook` (separate project that credits being inspired by open-notebook).
// HQ: no flag. Maintainer is an individual (GitHub user lfnovo); the website has no privacy, terms, imprint or contact page (404), the About page names no country.
// Stale warning OFF: last push 2026-12-18, latest release v1.16.0 (2026-11-29).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'open-notebook',
  name: 'Open Notebook',
  categories: ['document-pdf-chat', 'personal-assistants'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'], // via Docker Desktop (macOS, Windows) or Docker Engine (Linux), per README
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Anthropic', 'Google', 'Mistral', 'Groq', 'OpenRouter'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // MIT, self-hosted; cloud providers bill you directly (README "Pay only for AI usage"); no paid plan found on the website, 2026-12-20
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // docs quick-start-local: "8 GB of RAM or more", models run on CPU unless GPU is set up
  stars: 43036, // GitHub API, 2026-12-20
  addedDate: '2026-12-20',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'www.open-notebook.ai',
  storeLinks: { web: 'https://www.open-notebook.ai', github: 'https://github.com/lfnovo/open-notebook' },
  installEffort: 'terminal-setup',
  installEvidence: 'README quick start (checked 2026-12-20): download docker-compose.yml, create .env with OPEN_NOTEBOOK_ENCRYPTION_KEY, docker compose up -d, open localhost:8502, then add a provider in the UI. Two services (surrealdb, open_notebook). GitHub Releases v1.16.0 list no binary assets; no installer or store listing found.',
  mcpSupport: true, // docs/5-CONFIGURATION/mcp-integration.md (connect with Claude Desktop, VS Code and other MCP clients)
  // Verified 2026-12-20 against the README and docs: local engines supported, citations, many formats, REST API, Docker; no desktop app.
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: false, dockerDeploy: true, apiServer: true },
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/lfnovo/open-notebook',
  pqReview: { date: '2026-12-20', version: '1.16.0', versionSourceUrl: 'https://github.com/lfnovo/open-notebook/releases' },
  tagline: {"en":"Self-hosted research notebook with cited answers and podcast generation; works with local models such as Ollama or with cloud providers","de":"Selbst gehostetes Recherche-Notizbuch mit Quellenangaben und Podcast-Erstellung; mit lokalen Modellen wie Ollama oder Cloud-Anbietern","fr":"Carnet de recherche auto-hébergé avec réponses citées et génération de podcasts ; modèles locaux comme Ollama ou fournisseurs cloud","ja":"出典付きの回答とポッドキャスト生成を備えた、自分で運用するリサーチノート。Ollamaなどのローカルモデルやクラウドに対応","zh":"自托管的研究笔记本，带引用回答和播客生成；支持 Ollama 等本地模型或云端服务商","es":"Cuaderno de investigación autoalojado con respuestas citadas y generación de pódcasts; con modelos locales como Ollama o proveedores en la nube","pt":"Caderno de pesquisa auto-hospedado com respostas citadas e geração de podcasts; com modelos locais como Ollama ou provedores na nuvem","ar":"دفتر بحث على خادمك مع إجابات موثّقة بالمصادر وتوليد بودكاست، بنماذج محلية مثل Ollama أو مزوّدين سحابيين","ko":"출처가 달린 답변과 팟캐스트 생성을 지원하는 자체 호스팅 리서치 노트북. Ollama 같은 로컬 모델이나 클라우드 사용 가능"},
  reviewSlug: 'open-notebook-review',
  lastVerifiedDate: '2026-12-20',
}
