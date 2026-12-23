// Local AI App Directory — Morphic (layer: open-source AI answer engine with cited answers, self-hosted with Docker, local models via Ollama and bundled SearXNG; Documents & Research / AI search)
// Added 2026-12-23 from the owner's request (wave-2 documents batch, app 3 of 3). No maker outreach; no founder-review badge; not hands-on tested. Review: morphic-review.
// Facts read 2026-12-23 from github.com/miurla/morphic (README, docs/PRIVACY.md, docs/CONFIGURATION.md; GitHub API: Apache-2.0, 9434 stars, not archived, release v1.12.0 on 2026-12-19, last commit 2026-12-23)
//   and morphic.sh (home, /legal/terms, /legal/privacy) and chat.morphic.sh (hosted app).
// Locality 'hybrid': the README model selector lists OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway and OpenAI-compatible providers; search providers are Tavily, SearXNG, Brave and Exa (SearXNG is bundled in the Docker
//   Compose stack). docs/PRIVACY.md (vendor text): the AI provider receives the full prompt, the search provider the generated query; "Fully local setup" = OLLAMA_BASE_URL + bundled SearXNG (which itself queries
//   upstream engines) + local PostgreSQL/Redis; the maker says a self-hosted instance never reports anything to the Morphic project, with a GitHub release check once per 24 h that can be disabled.
// The hosted app at chat.morphic.sh is operated by Shironel; its price is not stated on the site, so price follows the free, open-source software only.
// Install: README Docker quick start = clone, `cp .env.local.example .env.local`, set one provider key (or Ollama), `docker compose up -d` (PostgreSQL, Redis, SearXNG and Morphic start), open http://localhost:3000 -> 'terminal-setup'.
// HQ flag JP: the terms (morphic.sh/legal/terms) name "Shironel (operating under the service name Morphic), a Tokyo corporation" and are governed by Japanese law.
// Last upstream update: 2026-12-23 (last commit; release v1.12.0 on 2026-12-19) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'morphic',
  name: 'Morphic',
  categories: ['search-deep-research', 'local-search'],
  interfaces: ['web'], // browser UI served by your own instance (Next.js); hosted version at chat.morphic.sh
  locality: 'hybrid', // self-hosted app; the model and search provider are configurable: a cloud API or Ollama / an OpenAI-compatible endpoint, search through bundled SearXNG or a hosted search API
  platforms: ['selfhosted', 'web'], // README: Docker image and Docker Compose, Vercel deploy button; hosted web app
  worksWith: ['Docker', 'PostgreSQL', 'Redis', 'SearXNG', 'Ollama', 'OpenAI API', 'Anthropic API', 'Google Gemini', 'Tavily', 'Brave Search', 'Exa'], // README features and Installation
  engine: 'external', // answers come from the configured model provider; no model is bundled
  license: 'Apache-2.0', // GitHub API and README
  price: 'free', // open-source software is free; the hosted app at chat.morphic.sh shows no price (not checked beyond the site text); provider API costs are separate
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirements stated; depends on the model you connect
  stars: 9434, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['chat', 'serve'],
  url: 'morphic.sh',
  storeLinks: { web: 'https://www.morphic.sh', github: 'https://github.com/miurla/morphic' },
  installEffort: 'terminal-setup',
  installEvidence: 'github.com/miurla/morphic README (read 2026-12-23), Installation > Docker: git clone, `cp .env.local.example .env.local`, edit .env.local to set at least one AI provider API key, `docker compose up -d` starts PostgreSQL, Redis, SearXNG and Morphic, then open http://localhost:3000 and pick a model; SearXNG is included so no search API key is needed. Several steps and an env file, so terminal-setup; a hosted version at chat.morphic.sh needs no install.',
  hqCountry: 'JP',
  hqCountrySource: 'https://www.morphic.sh/legal/terms', // terms: Shironel (operating under the service name "Morphic"), a Tokyo corporation; governed by Japanese law
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/miurla/morphic/commits/main',
  pqReview: { date: '2026-12-23', version: '1.12.0', versionSourceUrl: 'https://github.com/miurla/morphic/releases/tag/v1.12.0' },
  // Comparison attributes verified 2026-12-23 against the README and docs: Ollama and OpenAI-compatible endpoints, web search (Tavily/SearXNG/Brave/Exa), cited answers; searching your own files is not stated, so that key stays out.
  compare: { localLlm: true, webSearch: true, citations: true },
  tagline: {
    en: 'Open-source AI answer engine with cited answers and a generative UI; self-host it with Docker, bundled SearXNG search and Ollama or a cloud model',
    de: 'Quelloffene KI-Antwortmaschine mit zitierten Antworten und generativer Oberfläche; per Docker selbst hostbar, mit mitgeliefertem SearXNG und Ollama oder einem Cloud-Modell',
    fr: 'Moteur de réponses IA open source avec réponses citées et interface générative ; auto-hébergeable avec Docker, SearXNG inclus et Ollama ou un modèle cloud',
    ja: '出典付きの回答と生成UIを備えたオープンソースのAI回答エンジン。Dockerでセルフホストでき、SearXNGが同梱され、Ollamaまたはクラウドモデルを使えます',
    zh: '开源 AI 答案引擎，提供带引用的回答和生成式界面；可用 Docker 自托管，内置 SearXNG 搜索，可搭配 Ollama 或云端模型',
    es: 'Motor de respuestas con IA de código abierto, con respuestas citadas e interfaz generativa; se autoaloja con Docker, con SearXNG incluido y Ollama o un modelo en la nube',
    pt: 'Mecanismo de respostas com IA de código aberto, com respostas citadas e interface generativa; pode ser auto-hospedado com Docker, com SearXNG incluído e Ollama ou um modelo na nuvem',
    ar: 'محرك إجابات بالذكاء الاصطناعي مفتوح المصدر بإجابات موثّقة بالمصادر وواجهة توليدية؛ يمكن استضافته ذاتيًا عبر Docker مع SearXNG المدمج وOllama أو نموذج سحابي',
    ko: '출처가 달린 답변과 생성형 UI를 제공하는 오픈소스 AI 답변 엔진으로, Docker로 셀프 호스팅하며 SearXNG가 포함되고 Ollama 또는 클라우드 모델을 쓸 수 있습니다',
  },
  reviewSlug: 'morphic-review',
  lastVerifiedDate: '2026-12-23',
}
