// Local AI App Directory — Kady (K-Dense BYOK) (layer: research assistant for scientists that runs on your computer; MIT; beta; local Ollama option, cloud models by key or subscription).
// Added 2026-12-23 from the owner's request (wave-4, app 3 of 3). Review: kady-review. No maker outreach; no founder-review badge; not hands-on tested.
// Name check: "Kady" is the assistant inside the open-source app "K-Dense BYOK" (github.com/K-Dense-AI/k-dense-byok); K-Dense Web at k-dense.ai is a separate hosted platform by the same company and is NOT what is listed here.
// Sources read 2026-12-23: github.com/K-Dense-AI/k-dense-byok (README, LICENSE, server/package.json, docs/local-models-ollama.md, docs/security.md, docs/limitations.md, docs/installation.md, GitHub API, tags, commits), k-dense.ai (home).
// Notes:
// - Locality 'hybrid': workspace and files live on your machine (README: "K-Dense does not host or store them"); models are chosen by the user: Ollama or an OpenAI-compatible local server, or hosted models through OpenRouter,
//   provider API keys or a subscription login. docs/local-models-ollama.md: a local model does not disable web tools, connectors or Modal, which can still send data off the host; docs/security.md: keyless web search uses a shared third-party fallback.
// - License: MIT (LICENSE: "Copyright (c) 2026 K-Dense"; GitHub API MIT). Price 'free': README says the app is free, provider charges and limits stay yours.
// - Install: README quick start = git clone, cd k-dense-byok, optional cp .env.example .env, ./start.sh (start.cmd on Windows; Node.js 22+, Git for Windows on Windows) -> 'terminal-setup'. No installer; the GitHub release v0.15.0 has no assets.
// - Beta: the README labels the app beta.
// - HQ flag: NOT set. privacy policy and terms live at app.k-dense.ai (returned HTTP 503 on 2026-12-23, retried once); k-dense.ai footer shows "© 2026 K-Dense" with no legal entity, address or country; GitHub org page shows no location.
// - Last upstream update: 2026-10-16 (newest commit on main; latest release v0.15.0 on 2026-10-01) -> 68 days before 2026-12-23, so the 3-month stale warning is OFF today; it turns on after 2027-01-14.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kady',
  name: 'Kady',
  categories: ['search-deep-research', 'science-research'],
  interfaces: ['web'], // browser UI served by the app on http://localhost:3000
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // README: macOS, Linux or Windows 10/11 (Node.js 22+; Git for Windows on Windows)
  worksWith: ['Ollama', 'OpenRouter', 'OpenAI API', 'Anthropic', 'LM Studio', 'vLLM', 'Modal', 'MCP'], // README + docs/local-models-ollama.md
  engine: 'external', // no model bundled; the user connects local or hosted models
  license: 'MIT', // LICENSE + GitHub API
  price: 'free', // README: the app itself is free; provider charges and limits remain the user's
  hardware: null, // depends on the chosen model and analyses; no figure published in the README or installation guide
  stars: 1555, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'k-dense.ai',
  storeLinks: { web: 'https://www.k-dense.ai', github: 'https://github.com/K-Dense-AI/k-dense-byok' },
  installEffort: 'terminal-setup',
  installEvidence: 'README "Get started in 5 minutes" (read 2026-12-23): git clone https://github.com/K-Dense-AI/k-dense-byok.git, cd k-dense-byok, optional cp .env.example .env, ./start.sh (start.cmd on Windows); first start installs dependencies, then the browser opens at http://localhost:3000. Needs Node.js 22+ (and Git for Windows on Windows). No installer; the latest GitHub release v0.15.0 lists no assets.',
  mcpSupport: true, // README: connect research tools through MCP
  compare: { localLlm: true, webSearch: true, privateDocs: true, ollama: true }, // README + docs/local-models-ollama.md read 2026-12-23
  lastUpstreamUpdate: '2026-10-16',
  lastUpstreamUpdateSource: 'https://github.com/K-Dense-AI/k-dense-byok/commits/main',
  pqReview: { date: '2026-12-23', version: '0.15.0', versionSourceUrl: 'https://github.com/K-Dense-AI/k-dense-byok/releases/tag/v0.15.0' },
  tagline: {
    en: 'Open-source research assistant for scientists that runs on your computer; analyses data, reads the literature and logs its work; local Ollama models or cloud models by key',
    de: 'Open-Source-Forschungsassistent für Wissenschaftler, der auf Ihrem Rechner läuft; analysiert Daten, liest Literatur und protokolliert seine Arbeit; lokale Ollama-Modelle oder Cloud-Modelle per Schlüssel',
    fr: 'Assistant de recherche open source pour scientifiques qui tourne sur votre ordinateur ; analyse des données, lit la littérature et consigne son travail ; modèles Ollama locaux ou modèles cloud par clé',
    ja: '科学者向けのオープンソース研究アシスタント。自分のコンピューターで動き、データ分析や文献調査を行い、作業を記録する。ローカルのOllamaモデルまたはキーで使うクラウドモデルに対応',
    zh: '面向科研人员的开源研究助手，在你的电脑上运行；可分析数据、阅读文献并记录工作过程；支持本地 Ollama 模型或通过密钥使用的云端模型',
    es: 'Asistente de investigación de código abierto para científicos que se ejecuta en tu equipo; analiza datos, lee la literatura y registra su trabajo; modelos locales de Ollama o modelos en la nube con clave',
    pt: 'Assistente de pesquisa de código aberto para cientistas que roda no seu computador; analisa dados, lê a literatura e registra o seu trabalho; modelos locais do Ollama ou modelos na nuvem por chave',
    ar: 'مساعد بحثي مفتوح المصدر للعلماء يعمل على حاسوبك؛ يحلّل البيانات ويقرأ الأدبيات ويسجّل عمله؛ نماذج Ollama محلية أو نماذج سحابية بمفتاح',
    ko: '과학자를 위한 오픈소스 연구 어시스턴트. 내 컴퓨터에서 실행되며 데이터 분석, 문헌 조사, 작업 기록을 수행합니다. 로컬 Ollama 모델 또는 키로 쓰는 클라우드 모델 지원',
  },
  reviewSlug: 'kady-review',
  lastVerifiedDate: '2026-12-23',
}
