// Local AI App Directory — PandaWiki (layer: AI knowledge-base / wiki builder; self-hosted, AGPL-3.0 open-source edition plus paid editions, by Chaitin Tech, Beijing).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: pandawiki-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22/23: pandawiki.docs.baizhi.cloud (intro, install, edition comparison, local-model, intranet/offline install; read through the site's share API because the docs are client-rendered),
// github.com/chaitin/PandaWiki (README, GitHub API, Releases, commits, backend/telemetry/client.go), baizhi.cloud (footer).
// Notes:
// - Locality 'hybrid': the wiki is self-hosted (Docker, Linux only) and the docs describe connecting local models (Ollama, Xinference, GPUStack) and an intranet/offline install. The default one-click mode uses
//   the Baizhi Cloud model service (cloud), and the source contains a telemetry client that reports install/usage counts to baizhi.cloud (no document text in the payload fields read; no opt-out switch found).
// - Editions: open source (free, AGPL-3.0, 1 wiki site / 300 docs per wiki / 1 admin), Professional and Enterprise (contact sales), Commercial (CNY 5,000 per year) — docs edition-comparison page, read 2026-12-23.
//   MCP server, Q&A bot API and SSO are not in the open-source edition. Price kept in CNY (vendor-billed).
// - Install: README one-line script `bash -c "$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)"` as root on Linux with Docker -> 'one-command'. Linux only (docs: "pandawiki only supports Linux").
// - HQ: CN. baizhi.cloud footer (the maker's AI services site that the docs link to): "© 2026 北京长亭科技有限公司" (Beijing Chaitin Technology Co., Ltd.) with a Beijing ICP filing. No privacy policy page found at baizhi.cloud.
// Last upstream update: 2026-12-15 (newest commit on main; latest stable release v3.87.9 on 2026-12-02, v3.88.0 is a pre-release) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pandawiki',
  name: 'PandaWiki',
  categories: ['notes-integrations'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Ollama', 'Xinference', 'GPUStack', 'Docker', 'DingTalk', 'Feishu', 'WeCom', 'Discord'],
  engine: 'external', // PandaWiki bundles no model; the admin uses the Baizhi Cloud model service or connects Ollama, Xinference, GPUStack or another OpenAI-compatible endpoint
  license: 'AGPL-3.0', // intro page and GitHub API; paid editions are commercially licensed without source
  price: 'freemium', // open-source edition free; Commercial edition CNY 5,000 per year, Professional and Enterprise on request (docs edition comparison, read 2026-12-23)
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // docs: recommended 2 cores / 4 GB RAM / 40 GB disk (minimum 1 core / 2 GB); the wiki needs no GPU, local models depend on the endpoint you run
  stars: 10697, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'pandawiki.docs.baizhi.cloud',
  hqCountry: 'CN',
  hqCountrySource: 'https://baizhi.cloud', // footer "© 2026 北京长亭科技有限公司" (Beijing Chaitin Technology Co., Ltd.), read 2026-12-23
  storeLinks: { web: 'https://pandawiki.docs.baizhi.cloud', github: 'https://github.com/chaitin/PandaWiki' },
  installEffort: 'one-command',
  installEvidence: 'README (read 2026-12-22): on a Linux server with Docker 20.10.14+ and Compose 2.0.0+, run one script as root (bash -c "$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)") and follow the prompts; the console address and admin password are printed at the end, then a model is configured in the browser. Linux only; no macOS or Windows installer.',
  compare: { noteApp: 'PandaWiki (own wiki)', localLlm: true, chatNotes: true }, // local models documented (Ollama/Xinference/GPUStack); AI Q&A over the wiki documents; semantic search not stated explicitly, so omitted
  lastUpstreamUpdate: '2026-12-15',
  lastUpstreamUpdateSource: 'https://github.com/chaitin/PandaWiki/commits/main',
  pqReview: { date: '2026-12-22', version: '3.87.9', versionSourceUrl: 'https://github.com/chaitin/PandaWiki/releases/tag/v3.87.9' },
  tagline: {
    en: 'Open-source (AGPL-3.0) wiki and knowledge-base builder from Chaitin with AI writing, Q&A and search; Linux self-hosted, local models via Ollama, but the default setup uses a cloud model service',
    de: 'Open-Source-Wiki und Wissensdatenbank-Baukasten (AGPL-3.0) von Chaitin mit KI-Schreiben, Fragen und Suche; Linux-Selbsthosting, lokale Modelle über Ollama, die Standardeinrichtung nutzt aber einen Cloud-Modelldienst',
    fr: 'Générateur open source (AGPL-3.0) de wiki et de base de connaissances par Chaitin, avec rédaction, questions-réponses et recherche par IA ; auto-hébergé sous Linux, modèles locaux via Ollama, mais la configuration par défaut utilise un service de modèles cloud',
    ja: 'Chaitin製のオープンソース（AGPL-3.0）Wiki・ナレッジベース構築ツール。AIによる執筆、質問応答、検索に対応。Linuxでセルフホストし、Ollamaでローカルモデルも使えますが、標準設定はクラウドのモデルサービスです',
    zh: '长亭科技开源（AGPL-3.0）的 Wiki 与知识库搭建系统，提供 AI 创作、问答和搜索；Linux 自托管，可通过 Ollama 使用本地模型，但默认配置使用云端模型服务',
    es: 'Constructor de wiki y base de conocimiento de código abierto (AGPL-3.0) de Chaitin con redacción, preguntas y búsqueda con IA; autoalojado en Linux, modelos locales con Ollama, aunque la configuración por defecto usa un servicio de modelos en la nube',
    pt: 'Construtor de wiki e base de conhecimento de código aberto (AGPL-3.0) da Chaitin, com escrita, perguntas e busca por IA; auto-hospedado em Linux, modelos locais via Ollama, mas a configuração padrão usa um serviço de modelos na nuvem',
    ar: 'أداة مفتوحة المصدر (AGPL-3.0) من Chaitin لبناء الويكي وقواعد المعرفة مع كتابة وأسئلة وبحث بالذكاء الاصطناعي؛ تُستضاف ذاتيًا على لينكس وتدعم نماذج محلية عبر Ollama، لكن الإعداد الافتراضي يستخدم خدمة نماذج سحابية',
    ko: 'Chaitin의 오픈소스(AGPL-3.0) 위키·지식베이스 구축 도구. AI 글쓰기, 질의응답, 검색을 제공하며 Linux에 직접 호스팅하고 Ollama로 로컬 모델을 쓸 수 있지만 기본 설정은 클라우드 모델 서비스를 씁니다',
  },
  reviewSlug: 'pandawiki-review',
  lastVerifiedDate: '2026-12-22',
}
