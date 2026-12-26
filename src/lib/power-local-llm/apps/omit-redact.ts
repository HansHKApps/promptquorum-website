// Local AI App Directory — Omit Redact (layer: offline PII redaction)
// Added 2026-12-25 (batch intake). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against omitsys.com (product, download, pricing, release notes, security, privacy, EULA, blog)
// and github.com/ranjandsingh/omit-releases. Latest: macOS beta 0.9.1 (2026-11-01); Windows stable 1.0.2 (2026-10-31).
// HQ: privacy policy and EULA still carry unfilled legal-entity / governing-law placeholders, no impressum, so no flag is set.
// No compare segment exists for this category.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'omit-redact',
  name: 'Omit Redact',
  categories: ['privacy-pii'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['win', 'mac'], // macOS is a beta; no Linux build
  engine: 'builtin',
  worksWith: null,
  license: 'Proprietary (EULA)',
  price: 'freemium', // Protect clipboard guard free; file redaction: 15-day trial, then one-time licence from $24.99
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: false },
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'omitsys.com/products/redact',
  storeLinks: {
    web: 'https://omitsys.com/products/redact/',
  },
  installEffort: 'installer',
  installEvidence: 'omitsys.com/download: Windows setup .exe (offline 935 MB or light 171 MB) and macOS .dmg (beta); unsigned; checked 2026-12-25',
  tagline: {
    en: 'Offline desktop app that finds and redacts personal data in documents, PDFs, scans and emails',
    de: 'Offline-Desktop-App, die personenbezogene Daten in Dokumenten, PDFs, Scans und E-Mails findet und schwärzt',
    fr: 'Application de bureau hors ligne qui repère et caviarde les données personnelles des documents, PDF, scans et courriels',
    ja: '文書・PDF・スキャン・メール内の個人情報をオフラインで検出して黒塗りするデスクトップアプリ',
    zh: '离线查找并遮盖文档、PDF、扫描件和邮件中个人信息的桌面应用',
    es: 'App de escritorio sin conexión que detecta y oculta datos personales en documentos, PDF, escaneos y correos',
    pt: 'App de desktop offline que encontra e oculta dados pessoais em documentos, PDFs, digitalizações e e-mails',
    ar: 'تطبيق سطح مكتب يعمل دون اتصال ويكتشف البيانات الشخصية ويحجبها في المستندات وملفات PDF والمسح الضوئي والبريد',
    ko: '문서, PDF, 스캔, 이메일 속 개인정보를 오프라인으로 찾아 가리는 데스크톱 앱',
  },
  reviewSlug: 'omit-redact-review',
  pqReview: { date: '2026-12-25', version: '1.0.2', versionSourceUrl: 'https://github.com/ranjandsingh/omit-releases/releases/tag/v1.0.2' },
  verdict: 'Best for people who want to redact files on their own Windows PC and will review every result; limited by unfilled legal fields in the privacy policy and licence, unsigned installers, a beta-only macOS build, names detected in seven European languages only and no independent accuracy check. PromptQuorum did not test it hands-on.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, piiRedaction: true, fileRedaction: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-01', // macOS beta 0.9.1; Windows 1.0.2 is 2026-10-31
  lastUpstreamUpdateSource: 'https://omitsys.com/releases/',
}
