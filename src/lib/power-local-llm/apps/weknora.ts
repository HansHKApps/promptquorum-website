// Local AI App Directory — WeKnora (layer: document Q&A / knowledge platform; self-hosted, MIT, by Tencent).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: weknora-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: weknora.weixin.qq.com (home, docs: installation, configuration), github.com/Tencent/WeKnora (README, LICENSE, VERSION, GitHub API, Releases, commits, docs/LITE.md, .env.example).
// Notes:
// - Locality 'hybrid': the platform is self-hosted (Docker Compose, Helm, or the Lite single binary) and can use Ollama for local models; the product also lists 31 cloud model vendors and
//   hosted options (WeChat Dialog Open Platform, Tencent Cloud Lighthouse template). Nothing is bundled as a model; the admin chooses what answers go to.
// - License: LICENSE file states MIT except for listed third-party components (GitHub API shows NOASSERTION because of that).
// - Install: README quick start is git clone + .env + docker compose pull/up (several steps) -> 'terminal-setup'. The desktop app is NOT published yet (README: "no installer is published yet").
// - HQ flag: NOT set. Tencent is the maintainer (LICENSE: "Tencent"), but no privacy policy, imprint or terms page of WeKnora naming a country was found (homepage footer: "Tencent Open Source · MIT License"; chatbot.weixin.qq.com not readable without a browser).
// Last upstream update: 2026-12-22 (newest commit on main; latest release v0.9.1 on 2026-11-24) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'weknora',
  name: 'WeKnora',
  categories: ['document-pdf-chat', 'rag-frameworks'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'DeepSeek', 'Qwen', 'Docker', 'PostgreSQL', 'MCP'],
  engine: 'external', // WeKnora bundles no model; the admin picks Ollama, an OpenAI-compatible API or one of 31 listed vendors
  license: 'MIT', // LICENSE file: MIT except listed third-party components
  price: 'free', // self-hosted and MIT; hosted options (WeChat Dialog Open Platform, Tencent Cloud server template) are separate Tencent services
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // docs: 4 cores / 8 GB RAM to start, not counting Ollama model weights
  stars: 39843, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'weknora.weixin.qq.com',
  storeLinks: { web: 'https://weknora.weixin.qq.com', github: 'https://github.com/Tencent/WeKnora' },
  installEffort: 'terminal-setup',
  installEvidence: 'README quick start (read 2026-12-22): git clone, cp .env.example .env and edit, docker compose pull, docker compose up -d; docs installation page lists JWT_SECRET and SYSTEM_AES_KEY to generate. Releases page has no downloadable assets; the desktop app is not published as an installer.',
  mcpSupport: true,
  compare: { localLlm: true, agents: true, multiVector: true, dockerDeploy: true, apiServer: true, multiFormat: true, citations: true },
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/Tencent/WeKnora/commits/main',
  pqReview: { date: '2026-12-22', version: '0.9.1', versionSourceUrl: 'https://github.com/Tencent/WeKnora/releases/tag/v0.9.1' },
  tagline: {
    en: 'Tencent’s open-source document Q&A platform with cited answers, agents and an auto-built wiki; self-hosted, works with Ollama or cloud model APIs',
    de: 'Open-Source-Plattform von Tencent für Dokumentenfragen mit Quellenangaben, Agenten und automatisch erzeugtem Wiki; selbst gehostet, mit Ollama oder Cloud-Modell-APIs',
    fr: 'Plateforme open source de Tencent pour interroger des documents avec citations, agents et wiki généré automatiquement ; auto-hébergée, avec Ollama ou des API de modèles cloud',
    ja: 'Tencentのオープンソース文書Q&Aプラットフォーム。出典付き回答、エージェント、自動生成Wikiを備え、セルフホストでOllamaまたはクラウドのモデルAPIに対応',
    zh: '腾讯开源的文档问答平台，带引用的回答、智能体和自动生成的 Wiki；可自托管，支持 Ollama 或云端模型 API',
    es: 'Plataforma de código abierto de Tencent para preguntar a documentos con citas, agentes y un wiki generado automáticamente; autoalojada, con Ollama o APIs de modelos en la nube',
    pt: 'Plataforma de código aberto da Tencent para perguntas sobre documentos com citações, agentes e wiki gerado automaticamente; auto-hospedada, com Ollama ou APIs de modelos na nuvem',
    ar: 'منصة مفتوحة المصدر من Tencent للأسئلة على المستندات مع المصادر ووكلاء وويكي يُبنى تلقائيًا؛ تُستضاف ذاتيًا وتعمل مع Ollama أو واجهات نماذج سحابية',
    ko: 'Tencent의 오픈소스 문서 Q&A 플랫폼. 출처가 달린 답변, 에이전트, 자동 생성 위키를 제공하며 직접 호스팅해 Ollama나 클라우드 모델 API와 사용',
  },
  reviewSlug: 'weknora-review',
  lastVerifiedDate: '2026-12-22',
}
