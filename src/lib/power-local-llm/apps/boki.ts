// Local AI App Directory — BOKI (layer: local double-entry bookkeeping with AI drafts; Finance)
// Added 2027-01-02. No maker outreach; no founder-review badge; not hands-on tested. Review: boki-review.
// Facts read 2027-01-02 from github.com/edrin09/boki (README, .github/TERMS.md, .github/PRIVACY.md, release v1.2.32; GitHub API: AGPL-3.0,
//   15 stars, created 2026-10-22, last commit 2026-12-31) and edrin09.github.io/boki. Core AGPL-3.0; official plugins stated Apache-2.0.
// Locality 'hybrid': local SQLCipher database and local model; cloud model only if the user configures one.
// HQ: TERMS name a sole proprietorship in Xi'an and PRC law.
// Last upstream update: commit 2026-12-31 (release v1.2.32 2026-12-26) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'boki',
  name: 'BOKI',
  categories: ['finance'],
  interfaces: ['desktop', 'web'],
  exposesApi: true,
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'llama.cpp', 'vLLM', 'OpenAI-compatible API', 'MCP'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 15,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'edrin09.github.io/boki',
  storeLinks: { web: 'https://edrin09.github.io/boki/', github: 'https://github.com/edrin09/boki' },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.2.32 (read 2027-01-02): BOKI-Setup-1.2.32.exe for Windows x64; README: macOS and Linux run from source.',
  hqCountry: 'CN',
  hqCountrySource: 'https://github.com/edrin09/boki/blob/main/.github/TERMS.md',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/edrin09/boki/commits/main',
  pqReview: { date: '2027-01-02', version: '1.2.32', versionSourceUrl: 'https://github.com/edrin09/boki/releases/tag/v1.2.32' },
  mcpSupport: true,
  menuLanguages: { codes: ['zh-Hans'], sourceUrl: 'https://github.com/edrin09/boki', readDate: '2027-01-02' },
  processingLanguages: [{ kind: 'speech', codes: ['zh'], sourceUrl: 'https://edrin09.github.io/boki/', readDate: '2027-01-02' }],
  smallestLlm: {
    basis: 'smallest-named',
    model: 'Qwen2.5 1.5B Instruct',
    paramSize: '1.5B',
    externalServers: ['Ollama', 'llama.cpp', 'vLLM'],
    sourceUrl: 'https://edrin09.github.io/boki/',
    readDate: '2027-01-02',
  },
  compare: { ollama: true, mcp: true, dockerDeploy: false, liveTrading: false },
  tagline: {
    en: 'Open-source local bookkeeping with an encrypted database, where AI prepares entries as drafts for your approval',
    de: 'Quelloffene lokale Buchhaltung mit verschlüsselter Datenbank, in der die KI Buchungen als Entwürfe zur Freigabe vorbereitet',
    fr: 'Comptabilité locale open source avec base chiffrée, où l’IA prépare les écritures en brouillons à valider',
    ja: '暗号化したデータベースを使うオープンソースのローカル会計。AIが仕訳を下書きし、人が承認',
    zh: '开源本地记账软件：数据库加密，AI 以草稿形式准备分录，由你确认',
    es: 'Contabilidad local de código abierto con base cifrada, donde la IA prepara asientos como borradores para que los apruebes',
    pt: 'Contabilidade local de código aberto com banco criptografado, em que a IA prepara lançamentos como rascunhos para aprovação',
    ar: 'محاسبة محلية مفتوحة المصدر بقاعدة مشفّرة، يعدّ فيها الذكاء القيود كمسودات لتعتمدها',
    ko: '암호화된 데이터베이스를 쓰는 오픈소스 로컬 회계. AI가 분개를 초안으로 만들고 사람이 승인',
  },
  reviewSlug: 'boki-review',
  verdict: 'For people keeping Chinese-style books who want AI drafts they approve themselves; check the plugin market and back up the key file.',
  lastVerifiedDate: '2027-01-02',
}
