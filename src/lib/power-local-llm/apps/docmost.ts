// Local AI App Directory — Docmost (layer: team wiki / documentation; self-hosted, AGPL-3.0 community edition plus commercial Business and Enterprise editions).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: docmost-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: docmost.com (home, /pricing, /privacy, /terms), docmost.com/docs (installation, editions, AI search setup, user-guide AI),
// github.com/docmost/docmost (README, GitHub API, Releases v0.98.2 and v0.98.1, commits).
// Notes:
// - Locality 'hybrid': the wiki is self-hosted (Docker, PostgreSQL) and the pricing FAQ says data never leaves your servers; AI features (Ask AI, AI Answers, AI Chat, MCP) are Business/Enterprise
//   (plus the free Starter licence for up to 2 members, release v0.99.0, read 2027-01-01) and use OpenAI/Azure/OpenAI-compatible, Google Gemini or Ollama (local) providers chosen by the admin, so AI traffic goes to a cloud provider unless Ollama or another local endpoint is used.
// - Editions: Open Source (AGPL-3.0, free) / Business ($6 per seat per month billed annually, minimum 10 seats, pricing page) / Enterprise (custom). A licence key activates paid features.
// - HQ: US. Terms (docmost.com/terms) are governed by the laws of Delaware, U.S.A. and the owner/data controller is Docmost, Inc. (docmost.com/privacy).
// Last upstream update: 2026-12-31 (release v0.99.0, read 2027-01-01) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'docmost',
  name: 'Docmost',
  categories: ['notes-integrations'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['selfhosted'],
  worksWith: ['Docker', 'PostgreSQL', 'Ollama', 'OpenAI', 'Google Gemini', 'Draw.io', 'Excalidraw', 'Mermaid', 'MCP'],
  engine: 'external', // AI runs on a provider the admin configures (Ollama, OpenAI-compatible endpoint, OpenAI, Gemini); Docmost does not bundle a model
  license: 'AGPL-3.0', // Open Source edition (docmost.com/docs/editions, GitHub API spdx AGPL-3.0); Business and Enterprise are commercially licensed
  price: 'freemium', // Open Source edition free; Business $6 per seat per month billed annually, minimum 10 seats (docmost.com/pricing, 2026-12-22); Enterprise custom
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // the wiki itself needs no GPU; local AI depends on the Ollama or other endpoint the admin runs
  stars: 22709, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'docmost.com',
  hqCountry: 'US',
  hqCountrySource: 'https://docmost.com/terms',
  storeLinks: {
    web: 'https://docmost.com',
    github: 'https://github.com/docmost/docmost',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'docmost.com/docs/installation (read 2026-12-22): Docker is the recommended mode; download docker-compose.yml, edit the settings and start it; AI search additionally needs PostgreSQL with the pgvector extension and a licence key.',
  compare: { noteApp: 'Docmost (own wiki)', localLlm: true, semanticSearch: true, chatNotes: true }, // AI features need the paid Business or Enterprise edition; Ollama is a supported local provider
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/docmost/docmost/releases/tag/v0.99.0',
  pqReview: { date: '2027-01-01', version: '0.99.0', versionSourceUrl: 'https://github.com/docmost/docmost/releases/tag/v0.99.0' },
  tagline: {
    en: 'Self-hosted team wiki (AGPL-3.0 community edition) with real-time collaboration and diagrams; a licence key (free for up to 2 members) adds AI chat, semantic search and an MCP server that can run on Ollama or cloud models',
    de: 'Selbst gehostetes Team-Wiki (Community-Edition unter AGPL-3.0) mit Echtzeit-Zusammenarbeit und Diagrammen; ein Lizenzschlüssel (für bis zu 2 Mitglieder gratis) ergänzt KI-Chat, semantische Suche und einen MCP-Server, die mit Ollama oder Cloud-Modellen laufen können',
    fr: 'Wiki d’équipe auto-hébergé (édition communautaire sous AGPL-3.0) avec collaboration en temps réel et diagrammes ; une clé de licence (gratuite jusqu’à 2 membres) ajoute chat IA, recherche sémantique et serveur MCP, utilisables avec Ollama ou des modèles cloud',
    ja: 'リアルタイム共同編集と図表を備えたセルフホスト型チームWiki（コミュニティ版はAGPL-3.0）。ライセンスキー（2人まで無料）でAIチャット、セマンティック検索、MCPサーバーを追加でき、Ollamaまたはクラウドモデルで動かせます',
    zh: '可自托管的团队维基（社区版为 AGPL-3.0），支持实时协作和图表；许可证密钥（2 人以内免费）可增加 AI 聊天、语义搜索和 MCP 服务器，可使用 Ollama 或云端模型',
    es: 'Wiki de equipo autoalojada (edición comunitaria AGPL-3.0) con colaboración en tiempo real y diagramas; una clave de licencia (gratis hasta 2 miembros) añade chat de IA, búsqueda semántica y un servidor MCP que pueden usar Ollama o modelos en la nube',
    pt: 'Wiki de equipe auto-hospedada (edição comunitária AGPL-3.0) com colaboração em tempo real e diagramas; uma chave de licença (grátis até 2 membros) acrescenta chat de IA, busca semântica e um servidor MCP que podem usar Ollama ou modelos na nuvem',
    ar: 'ويكي فِرَق ذاتي الاستضافة (إصدار المجتمع برخصة AGPL-3.0) بتعاون لحظي ومخططات؛ ويضيف مفتاح ترخيص (مجاني حتى عضوين) محادثة ذكاء اصطناعي وبحثًا دلاليًا وخادم MCP يمكن تشغيلها عبر Ollama أو نماذج سحابية',
    ko: '실시간 협업과 다이어그램을 갖춘 자체 호스팅 팀 위키(커뮤니티 에디션은 AGPL-3.0). 라이선스 키(2명까지 무료)를 넣으면 AI 채팅, 시맨틱 검색, MCP 서버를 추가하며 Ollama 또는 클라우드 모델로 쓸 수 있습니다',
  },
  reviewSlug: 'docmost-review',
  lastVerifiedDate: '2026-12-22',
}
