// Local AI App Directory — RagLeap Core (layer: self-hosted document answers plus approval-gated AI assistants; Autonomous Agents + RAG)
// Added 2027-01-02. No maker outreach; no founder-review badge; not hands-on tested. Review: ragleap-core-review.
// Facts read 2027-01-02 from github.com/ragleap/ragleap-core (README, install.sh, SECURITY.md, security advisories, release v0.14.13;
//   GitHub API: MIT, 34 stars, created 2026-07-04) and ragleap.com (privacy page covers the websites only).
// Locality 'hybrid': self-hosted; default setup uses a cloud model, Ollama is an option.
// HQ: no country found on any page -> no flag.
// Advisory GHSA-fg9g-772q-rr9c (voice server without authentication, <= 0.12.0) fixed in 0.12.1.
// Menu languages: not stated -> unset. Last upstream update: release v0.14.13 on 2027-01-02 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ragleap-core',
  name: 'RagLeap Core',
  categories: ['autonomous-agents', 'rag-frameworks'],
  interfaces: ['web'],
  exposesApi: true,
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI-compatible API', 'Gemini', 'Anthropic', 'MCP', 'Docker'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 34,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'ragleap.com',
  storeLinks: { web: 'https://ragleap.com', github: 'https://github.com/ragleap/ragleap-core' },
  installEffort: 'one-command',
  installEvidence: 'README (read 2027-01-02): curl -fsSL .../install.sh | bash (install.ps1 on Windows); needs Docker.',
  lastUpstreamUpdate: '2027-01-02',
  lastUpstreamUpdateSource: 'https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13',
  pqReview: { date: '2027-01-02', version: '0.14.13', versionSourceUrl: 'https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13' },
  mcpSupport: true,
  smallestLlm: {
    basis: 'smallest-named',
    model: 'qwen2.5:3b (installer default for local setup)',
    paramSize: '3B',
    externalServers: ['Ollama'],
    sourceUrl: 'https://github.com/ragleap/ragleap-core/blob/main/install.sh',
    readDate: '2027-01-02',
  },
  compare: { localLlm: true, agents: true, dockerDeploy: true, apiServer: true },
  tagline: {
    en: 'Self-hosted, open-source document answers and role-based AI assistants whose actions wait for your approval',
    de: 'Quelloffene Dokumentantworten und Rollen-Assistenten zum Selbsthosten, deren Aktionen auf Ihre Freigabe warten',
    fr: 'Réponses sur documents et assistants IA par métier, auto-hébergés et open source, avec validation des actions',
    ja: '文書への回答と、承認してから動く役割別AIアシスタントを備えたセルフホスト型オープンソース',
    zh: '开源自托管：文档问答，外加操作需经批准的角色型 AI 助手',
    es: 'Respuestas sobre documentos y asistentes de IA por funciones, autoalojados y de código abierto, con aprobación de acciones',
    pt: 'Respostas sobre documentos e assistentes de IA por função, auto-hospedados e de código aberto, com aprovação de ações',
    ar: 'إجابات من المستندات ومساعدون أذكياء حسب الدور، مفتوح المصدر وتستضيفه بنفسك، تنتظر إجراءاتهم موافقتك',
    ko: '문서 답변과 승인 후 작업하는 역할별 AI 도우미를 갖춘 셀프 호스팅 오픈소스',
  },
  reviewSlug: 'ragleap-core-review',
  verdict: 'For self-hosters who want document answers and approval-gated actions; young and broad project, so start with non-sensitive data.',
  lastVerifiedDate: '2027-01-02',
}
