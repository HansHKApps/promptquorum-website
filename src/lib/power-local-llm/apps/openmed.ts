// Local AI App Directory — OpenMed (local clinical NLP and PII de-identification SDK)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: github.com/maziyarpanahi/openmed (README, release v4.2.0, docs/compliance.md), openmed.life. HQ unset: no privacy policy or impressum found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openmed',
  name: 'OpenMed',
  categories: ['privacy-pii', 'health-wellness'],
  interfaces: ['library', 'cli'],
  locality: 'local',
  platforms: ['linux', 'mac', 'win', 'ios', 'android', 'selfhosted'],
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 6313,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'openmed.life',
  storeLinks: { web: 'https://openmed.life/', github: 'https://github.com/maziyarpanahi/openmed' },
  installEffort: 'one-command',
  installOn: ['linux', 'mac', 'win'],
  installEvidence: 'README: pip install --upgrade "openmed[hf]" (Python 3.11+); checked 2026-12-25',
  tagline: {
    en: "Local SDK for clinical entity extraction and removal of personal data; no compliance guarantee",
    de: "Lokales SDK für klinische Begriffserkennung und das Entfernen von Personendaten; ohne Konformitätsgarantie",
    fr: "SDK local pour extraire des entités cliniques et retirer les données personnelles ; sans garantie de conformité",
    ja: "臨床用語の抽出と個人情報の除去を行うローカルSDK。順守の保証はありません",
    zh: "本地 SDK：抽取临床实体并去除个人信息；不保证合规",
    es: "SDK local para extraer entidades clínicas y eliminar datos personales; sin garantía de cumplimiento",
    pt: "SDK local para extrair entidades clínicas e remover dados pessoais; sem garantia de conformidade",
    ar: "حزمة محلية لاستخراج الكيانات السريرية وإزالة البيانات الشخصية دون ضمان امتثال",
    ko: "임상 개체 추출과 개인정보 제거를 위한 로컬 SDK. 규정 준수 보장은 없음",
  },
  reviewSlug: 'openmed-review',
  pqReview: { date: '2026-12-25', version: 'v4.2.0', versionSourceUrl: 'https://github.com/maziyarpanahi/openmed/releases/tag/v4.2.0' },
  verdict: 'Best for developers who need local building blocks for clinical entity extraction and de-identification and can validate the output; limited by no compliance guarantee, residual redaction risk, model terms that vary and documentation that names a 4.3.0 release without a matching tag as read. Not medical or legal advice.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, piiRedaction: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/maziyarpanahi/openmed/commits/master',
}
