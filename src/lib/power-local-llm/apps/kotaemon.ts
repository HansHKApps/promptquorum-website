// Local AI App Directory — Kotaemon (layer: self-hosted document chat / RAG web UI and framework)
// Added 2026-12-21. Facts read 2026-12-21 from github.com/Cinnamon/kotaemon (README, docs/index.md, docs/local_model.md, flowsettings.py,
// first-setup page, release zip, GitHub API, Releases). Not hands-on tested, no network capture.
// hybrid: the user picks the model. The first-setup screen preselects Cohere's API; "Local LLM (for completely private RAG)" = Ollama is one of four choices,
// and flowsettings.py marks Cohere reranking as default.
// HQ: JP. The repo belongs to the Cinnamon GitHub organisation (org website cinnamon.ai, support address @cinnamon.is in the README);
// Cinnamon Inc.'s privacy policy gives a Tokyo address (the policy covers the company website, not this software).
// Last upstream update 2026-07-14 (GitHub pushed_at; last commit on main 2026-05-30, latest release v0.12.0 2026-05-31). Stale warning ON.
// Install: release kotaemon-app.zip has run_windows.bat (double-click), run_macos.sh, run_linux.sh that download Miniconda and install (not a signed installer);
// README recommends Docker.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kotaemon',
  name: 'Kotaemon',
  categories: ['document-pdf-chat', 'rag-frameworks'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'], // release zip run scripts for Windows, macOS, Linux; Docker images for linux/amd64 and linux/arm64
  worksWith: ['Ollama', 'llama-cpp-python', 'OpenAI API', 'Azure OpenAI', 'Cohere', 'Google', 'Groq'],
  engine: 'both', // connects to Ollama / APIs; GGUF via llama-cpp-python and FastEmbed embeddings run locally
  license: 'Apache-2.0',
  price: 'free', // Apache-2.0 open source; cloud providers bill you directly
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs give no minimum; model size depends on your memory
  stars: 25973, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['docs', 'chat', 'build'],
  url: 'cinnamon.github.io/kotaemon',
  storeLinks: { web: 'https://cinnamon.github.io/kotaemon/', github: 'https://github.com/Cinnamon/kotaemon' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Checked 2026-12-21: release v0.12.0 ships kotaemon-app.zip (about 59 KB). docs/index.md: on Windows double-click scripts/run_windows.bat, which downloads Miniconda and installs the app (a bootstrap script, not a signed installer). macOS: run_macos.sh opened with Terminal; Linux: bash run_linux.sh. README recommends Docker (one docker run command).',
  // Verified 2026-12-21 against README, docs/local_model.md and flowsettings.py.
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: false, dockerDeploy: true, agents: true, multiVector: true },
  lastUpstreamUpdate: '2026-07-14',
  lastUpstreamUpdateSource: 'https://github.com/Cinnamon/kotaemon',
  pqReview: { date: '2026-12-21', version: '0.12.0', versionSourceUrl: 'https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0' },
  hqCountry: 'JP',
  hqCountrySource: 'https://cinnamon.ai/privacy-policy/',
  tagline: {
    en: 'Open-source web UI for asking questions about your own documents with cited answers; works with local models through Ollama or with cloud APIs',
    de: 'Quelloffene Weboberfläche für Fragen an eigene Dokumente mit Quellenangaben; nutzt lokale Modelle über Ollama oder Cloud-APIs',
    fr: 'Interface web libre pour interroger vos documents avec des réponses sourcées ; modèles locaux via Ollama ou API cloud',
    ja: '自分の文書に質問して出典付きの回答を得られるオープンソースのWeb UI。Ollama経由のローカルモデルやクラウドAPIに対応',
    zh: '开源网页界面，向自己的文档提问并获得带引用的回答；可通过 Ollama 使用本地模型，或使用云端 API',
    es: 'Interfaz web de código abierto para preguntar a tus documentos con respuestas citadas; con modelos locales vía Ollama o API en la nube',
    pt: 'Interface web de código aberto para perguntar aos seus documentos com respostas citadas; com modelos locais via Ollama ou APIs na nuvem',
    ar: 'واجهة ويب مفتوحة المصدر لطرح الأسئلة على مستنداتك مع إجابات موثّقة، بنماذج محلية عبر Ollama أو واجهات سحابية',
    ko: '내 문서에 질문하고 출처가 달린 답을 받는 오픈소스 웹 UI. Ollama의 로컬 모델이나 클라우드 API 사용 가능',
  },
  reviewSlug: 'kotaemon-review',
  lastVerifiedDate: '2026-12-21',
}
