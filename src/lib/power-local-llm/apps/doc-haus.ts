// Local AI App Directory — doc.haus (layer: document workspace for legal teams)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from doc.haus (home, /changelog, /contact), surescale.ai (privacy-policy, terms) and the archived
// public repository github.com/sure-scale/doc-haus (retired 2026-12-14, GPL-3.0). No hands-on test.
// License: no public source found for the current product. Price and hardware requirements are not published; installEffort unset
// on purpose (self-hosting is arranged with the vendor).
// HQ: publisher's privacy policy and terms give Sure Scale Private Limited, Singapore.
// Last upstream update: 2026-12-22 (changelog release 2.10.0) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'doc-haus',
  name: 'doc.haus',
  categories: ['contract-review', 'document-pdf-chat', 'legal-compliance'],
  interfaces: ['web', 'plugin'],
  locality: 'hybrid',
  platforms: ['web', 'selfhosted'],
  worksWith: [],
  engine: 'external',
  license: 'Closed source',
  price: 'paid',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'doc.haus',
  storeLinks: { web: 'https://doc.haus' },
  tagline: {
    en: 'Document workspace for legal teams, self-hosted or cloud; the free public edition has been retired',
    de: 'Dokumenten-Arbeitsplatz für Rechtsteams, selbst gehostet oder Cloud; die freie öffentliche Edition ist eingestellt',
    fr: 'Espace documentaire pour juristes, auto-hébergé ou cloud ; l’édition publique gratuite est abandonnée',
    ja: '法務チーム向け文書ワークスペース。自社ホストかクラウド。無料の公開版は提供終了',
    zh: '面向法务团队的文件工作区，可自托管或云托管；免费公开版已停止维护',
    es: 'Espacio documental para equipos legales, autoalojado o en la nube; la edición pública gratuita está retirada',
    pt: 'Espaço documental para equipes jurídicas, auto-hospedado ou em nuvem; a edição pública gratuita foi descontinuada',
    ar: 'مساحة مستندات للفرق القانونية باستضافة ذاتية أو سحابية؛ وقد أوقفت النسخة العامة المجانية',
    ko: '법무팀용 문서 작업 공간, 자체 호스팅 또는 클라우드. 무료 공개판은 종료',
  },
  reviewSlug: 'doc-haus-review',
  hqCountry: 'SG',
  hqCountrySource: 'https://surescale.ai/privacy-policy',
  pqReview: { date: '2026-12-25', version: '2.10.0', versionSourceUrl: 'https://doc.haus/changelog' },
  compare: { localLlm: true, multiFormat: true, citations: true }, // home page: local model choice; Word, PDF, email, Excel, ZIP; source-linked answers
  verdict: 'For legal teams that want contract review and drafting with a self-hosting option and can deal with a vendor; the free public edition is retired, and price, requirements and data terms are not published.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://doc.haus/changelog',
}
