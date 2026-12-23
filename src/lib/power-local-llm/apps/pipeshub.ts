// Local AI App Directory — PipesHub (layer: self-hosted enterprise search / context layer for AI agents; Apache-2.0 core, paid Business/Enterprise editions, PipesHub Cloud).
// Added 2026-12-23 from the owner's request (wave-4, app 1 of 3). Review: pipeshub-review. No maker outreach; no founder-review badge; not hands-on tested.
// Sources read 2026-12-23: github.com/pipeshub-ai/pipeshub-ai (README, LICENSE, GitHub API, Releases v1.3.0, commits, frontend/scripts/electron/README.md, deployment/native/README.md,
//   backend/nodejs/apps/src/plugins/telemetry/README.md + flag.ts), docs.pipeshub.com (quickstart), pipeshub.com (home, /privacy-policy, /terms).
// Notes:
// - Locality 'hybrid': the platform is self-hosted (Docker Compose installer, Helm) and the README says "any LLM provider ... or a local model (Ollama); a local embedding server is the default";
//   PipesHub Cloud is a separate hosted option. Nothing is bundled as a chat model; the admin chooses in onboarding (an AI model and an embedding model are both required, per the quickstart).
// - License: LICENSE = Apache-2.0 except `ee` folders (PipesHub Enterprise License: free to read/run for development/evaluation, production needs a Business licence key) and third-party components.
//   GitHub API shows NOASSERTION because of that split. Price 'freemium': Community Edition free; Business licence key (14-day trial) and Enterprise Edition paid; no prices published on the homepage.
// - Install: README quick start is one command (`curl -fsSL https://get.pipeshub.com/install | bash`, needs Docker with Compose 2.20+; docs: 4 CPU cores, 16 GB-class machine, 20 GB free disk) -> 'one-command'.
//   Release v1.3.0 also lists Windows .exe and Linux AppImage/.deb files; the repo's Electron notes say that desktop app asks for the URL of a PipesHub server, so it is a client, not a standalone install.
//   No macOS file in the latest release assets. A native no-Docker bundle exists in deployment/native (launcher notes), not offered as a download on the Releases page.
// - Telemetry: the repo's telemetry plug-in README says usage telemetry is switched by TELEMETRY_COLLECTION_FLAG and each organisation's Data Collection setting and sends no document or query content;
//   the default of a given build was not verified. Quoted as the developer's statement in the review.
// - HQ flag US: pipeshub.com/terms names PipesHub, Inc. and says the agreement "is governed by the laws of the State of Delaware"; the privacy policy says PipesHub Cloud is deployed in the United States.
//   No street address on either page (homepage footer "Designed at San Francisco" not used).
// Last upstream update: 2026-12-23 (newest commit on main; latest release v1.3.0 on 2026-11-22) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pipeshub',
  name: 'PipesHub',
  categories: ['rag-frameworks', 'document-pdf-chat', 'local-search'],
  interfaces: ['web'],
  exposesApi: true, // REST API with Python, TypeScript and Go SDKs (README)
  locality: 'hybrid',
  platforms: ['selfhosted', 'web'], // Docker Compose / Helm self-hosting; PipesHub Cloud is a separate hosted option
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic', 'Docker', 'Neo4j', 'Qdrant', 'MongoDB', 'Redis', 'Docling', 'MCP'], // README FAQ "What is the tech stack?"
  engine: 'external', // bring your own LLM and embedding model
  license: 'Apache-2.0 (ee folders under a separate Enterprise License)', // LICENSE + README License section
  price: 'freemium', // Community Edition free; Business licence key and Enterprise Edition paid, prices not published on the homepage
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null, variesByModel: true }, // docs quickstart: 4 CPU cores, 16 GB-class machine (8 GB for the eval type), 20 GB free disk; model weights extra
  stars: 4221, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['docs', 'agent', 'serve'],
  url: 'pipeshub.com',
  storeLinks: { web: 'https://www.pipeshub.com', github: 'https://github.com/pipeshub-ai/pipeshub-ai' },
  installEffort: 'one-command',
  installEvidence: 'README quick start and docs.pipeshub.com/quickstart (read 2026-12-23): `curl -fsSL https://get.pipeshub.com/install | bash` runs an interactive installer (needs Docker with Compose 2.20+), then the UI opens at http://localhost:3000. Releases v1.3.0 also carries Windows .exe and Linux AppImage/.deb files that the repo notes describe as a client asking for a server URL; no macOS file.',
  mcpSupport: true, // README: MCP server and MCP client support
  compare: { localLlm: true, agents: true, dockerDeploy: true, apiServer: true, multiFormat: true, citations: true }, // README read 2026-12-23 (Features, FAQ)
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/pipeshub-ai/pipeshub-ai/commits/main',
  hqCountry: 'US',
  hqCountrySource: 'https://www.pipeshub.com/terms',
  pqReview: { date: '2026-12-23', version: '1.3.0', versionSourceUrl: 'https://github.com/pipeshub-ai/pipeshub-ai/releases/tag/v1.3.0' },
  tagline: {
    en: 'Open-source enterprise search and context layer for AI agents: cited, permission-aware answers across 50+ business apps; self-hosted with local or cloud models',
    de: 'Open-Source-Unternehmenssuche und Kontextschicht für KI-Agenten: Antworten mit Quellen und Berechtigungsprüfung über 50+ Business-Apps; selbst gehostet, mit lokalen oder Cloud-Modellen',
    fr: 'Recherche d’entreprise open source et couche de contexte pour agents IA : réponses citées et filtrées par droits sur plus de 50 applications métier ; auto-hébergée, avec modèles locaux ou cloud',
    ja: '業務アプリ50以上を横断する、出典付きで権限を考慮した回答を返すオープンソースの企業向け検索とAIエージェント用コンテキスト層。セルフホストでローカルまたはクラウドのモデルに対応',
    zh: '开源企业搜索与智能体上下文层：跨 50 多个业务应用给出带引用、按权限过滤的回答；可自托管，支持本地或云端模型',
    es: 'Búsqueda empresarial de código abierto y capa de contexto para agentes de IA: respuestas con citas y control de permisos sobre más de 50 apps de empresa; autoalojada, con modelos locales o en la nube',
    pt: 'Busca corporativa de código aberto e camada de contexto para agentes de IA: respostas com citações e controle de permissões em mais de 50 apps de trabalho; auto-hospedada, com modelos locais ou na nuvem',
    ar: 'بحث مؤسسي مفتوح المصدر وطبقة سياق لوكلاء الذكاء الاصطناعي: إجابات مع المصادر ومراعاة للصلاحيات عبر أكثر من 50 تطبيق عمل؛ تُستضاف ذاتيًا مع نماذج محلية أو سحابية',
    ko: '50개 이상의 업무 앱을 가로지르는 출처 표시·권한 반영 답변을 제공하는 오픈소스 기업 검색 및 AI 에이전트용 컨텍스트 계층. 직접 호스팅하며 로컬 또는 클라우드 모델 사용 가능',
  },
  reviewSlug: 'pipeshub-review',
  lastVerifiedDate: '2026-12-23',
}
