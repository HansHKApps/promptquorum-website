// Local AI App Directory — OfinTech Desk (layer: open-source finance and accounting workspace with local model option; Finance)
// Added 2027-01-02. No maker outreach; no founder-review badge; not hands-on tested. Review: ofintech-desk-review.
// Facts read 2027-01-02 from ofintech.ai (home, /pricing, /privacy, /terms) and github.com/OfinTech/ofinTech-Desk
//   (README, docs/DATA_BOUNDARIES.md, docs/LANGUAGES.md, v1.7.0 release notes; GitHub API: Apache-2.0, 116 stars, created 2026-11-15, not archived).
// Locality 'hybrid': Ollama / LM Studio locally, cloud providers with own key, hosted service also offered.
// HQ: privacy policy and terms name OFIN INC, Delaware corporation, Dover (governing law Delaware); wholly owned Saudi subsidiary in Riyadh.
// Last upstream update: commit 2027-01-02 (release v1.7.0 on 2026-12-29) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ofintech-desk',
  name: 'OfinTech Desk',
  categories: ['finance'],
  interfaces: ['desktop', 'web'],
  exposesApi: true, // README: Team Server HTTP API and /mcp endpoint
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web', 'selfhosted'], // macOS build is Apple silicon only
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Anthropic', 'Google Gemini', 'OpenRouter', 'QuickBooks Online', 'Xero', 'Zoho Books', 'Odoo', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // self-hosted free; hosted Free, Team $99/mo, Business $249/mo (ofintech.ai/pricing)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 116,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'ofintech.ai',
  storeLinks: { web: 'https://ofintech.ai', github: 'https://github.com/OfinTech/ofinTech-Desk' },
  installEffort: 'installer',
  installEvidence: 'GitHub release v1.7.0 (read 2027-01-02): OfinTech.Desk.Setup.1.7.0.exe, OfinTech.Desk-1.7.0-arm64.dmg, AppImage, amd64.deb; release notes say the installers are not code-signed.',
  hqCountry: 'US',
  hqCountrySource: 'https://ofintech.ai/privacy',
  lastUpstreamUpdate: '2027-01-02',
  lastUpstreamUpdateSource: 'https://github.com/OfinTech/ofinTech-Desk/commits/main',
  pqReview: { date: '2027-01-02', version: '1.7.0', versionSourceUrl: 'https://github.com/OfinTech/ofinTech-Desk/releases/tag/v1.7.0' },
  mcpSupport: true,
  menuLanguages: { codes: ['en', 'ar', 'es', 'fr'], sourceUrl: 'https://github.com/OfinTech/ofinTech-Desk/blob/main/docs/LANGUAGES.md', readDate: '2027-01-02' },
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama', 'LM Studio'], sourceUrl: 'https://github.com/OfinTech/ofinTech-Desk', readDate: '2027-01-02' },
  compare: { liveTrading: false, scheduledReports: true, ollama: true, mcp: true, dockerDeploy: true },
  tagline: {
    en: 'Open-source finance workspace that answers from your ledger, traces figures to their source and can use a local model',
    de: 'Quelloffener Finanz-Arbeitsbereich, der aus Ihrem Hauptbuch antwortet, Zahlen bis zur Quelle verfolgt und lokale Modelle nutzen kann',
    fr: 'Espace finance open source qui répond à partir de votre grand livre, relie les chiffres à leur source et accepte un modèle local',
    ja: '総勘定元帳をもとに回答し、数字を出どころまでたどれるオープンソースの財務ワークスペース。ローカルモデルにも対応',
    zh: '开源财务工作区：基于你的总账回答问题，数字可追溯到出处，支持本地模型',
    es: 'Espacio financiero de código abierto que responde desde tu libro mayor, rastrea cada cifra hasta su origen y admite modelos locales',
    pt: 'Espaço financeiro de código aberto que responde a partir do seu razão, rastreia números até a origem e aceita modelos locais',
    ar: 'مساحة عمل مالية مفتوحة المصدر تجيب من دفتر الأستاذ وتتتبّع الأرقام إلى مصادرها وتدعم نموذجًا محليًا',
    ko: '총계정원장으로 답하고 숫자를 출처까지 추적하며 로컬 모델도 쓸 수 있는 오픈소스 재무 작업 공간',
  },
  reviewSlug: 'ofintech-desk-review',
  verdict: 'For finance teams that want answers traceable to ledger entries on their own hardware; young project, unsigned installers, check every figure.',
  lastVerifiedDate: '2027-01-02',
}
