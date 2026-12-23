// Local AI App Directory — Stirling PDF: open-core PDF toolkit (desktop app, browser via Stirling Cloud, self-hosted server, API)
// Added 2026-11-16 from an EXTERNAL research package (app_research.py, research-2026-11-16/packages/stirling-pdf); refreshed 2026-12-23 from the maker's pricing, download, docs, privacy-policy, terms and GitHub pages.
// Last upstream update: 2026-12-21 (latest commit on main, GitHub); latest release v3.6.2 published 2026-12-18. 3-month stale warning is OFF.
// Licence: MIT with exceptions. LICENSE lists eight directories under the separate Stirling PDF User License (app/proprietary, app/saas, engine/, frontend/src/editor/{proprietary,desktop,saas,cloud}, frontend/src/processor); production use needs a valid User License, internal trial/evaluation/minimal use is allowed without a paid subscription (read 2026-12-23).
// Not hands-on tested by PromptQuorum; RAM/GPU/disk minimums are not stated in the maker's docs. Locality is hybrid: Local Only desktop mode runs tools on the device, Stirling Cloud sends server tools to the maker, cloud AI uses Anthropic + Voyage AI per the privacy policy.
// Mapping notes (package -> ToolRecord): categories/platforms were free text in the package and are mapped by hand; interfaces, engine, worksWith, uses and hardware are the minimum honest values (see inline comments).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'stirling-pdf',
  name: 'Stirling PDF',
  categories: ['ocr-document-parsing'], // package: "PDF editor", "Document processing", "Self-hosted" (free text) -> closest repo key
  interfaces: ['desktop', 'web'], // not in package; desktop installers + browser UI served by the self-hosted server
  locality: 'hybrid', // docs 2026-12-23: Local Only desktop mode runs on-device; Stirling Cloud server tools and the cloud AI (Anthropic, Voyage AI) leave the device; self-hosted server keeps files on your infrastructure
  platforms: ['win', 'mac', 'linux', 'selfhosted', 'web'], // package: Windows, macOS, Linux, Docker, Kubernetes, Web (self-hosted)
  worksWith: [], // not in package
  engine: 'builtin', // not in package; ships its own processing engine
  license: 'MIT with exceptions (open-core; some directories under separate licenses)',
  price: 'freemium', // pricing page (stirling.com/pricing), read 2026-12-23: Free $0/month (1,000 automation credits), Team $1/user/month on yearly billing (2,500 credits), Enterprise by quote
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // package: RAM, GPU, disk, Java version not stated
  stars: 99542, // GitHub API 2026-12-23; refresh with npm run refresh-app-stars
  addedDate: '2026-11-16',
  status: 'listed',
  uses: ['docs'], // not in package
  url: 'stirling.com',
  storeLinks: {
    web: 'https://www.stirling.com',
    github: 'https://github.com/Stirling-Tools/Stirling-PDF',
  },
  installEffort: 'installer',
  installEvidence: 'Desktop install guide and GitHub v3.6.2 release (read 2026-12-23): .msi, setup .exe, .dmg, .deb, .rpm and .AppImage files plus winget and Homebrew packages; Docker is a single command but needs Docker installed.',
  installOn: ['win', 'mac', 'linux'],
  tagline: {
    en: 'Open-core PDF toolkit that edits, converts, OCRs, redacts and batch-processes PDFs on the desktop, on a self-hosted server or through an API.',
    de: "Open-Core-PDF-Toolkit, das PDFs auf dem Desktop, auf einem selbst gehosteten Server oder per API bearbeitet, konvertiert, per OCR erkennt, schwärzt und stapelweise verarbeitet.",
    fr: "Boîte à outils PDF open-core qui modifie, convertit, passe à l'OCR, caviarde et traite par lots des PDF sur poste, sur un serveur auto-hébergé ou via une API.",
    ja: "デスクトップ、セルフホストサーバー、APIで、PDFの編集、変換、OCR、墨消し、一括処理ができるオープンコアのPDFツールキットです。",
    zh: "开放核心 PDF 工具包，可在桌面、自托管服务器或通过 API 编辑、转换、OCR、涂黑脱敏并批量处理 PDF。",
    es: "Kit de herramientas PDF open-core que edita, convierte, aplica OCR, censura y procesa PDF por lotes en el escritorio, en un servidor autoalojado o mediante una API.",
    pt: "Kit de ferramentas PDF open-core que edita, converte, aplica OCR, oculta dados sensíveis (redação) e processa PDFs em lote no desktop, em um servidor próprio ou via API.",
    ar: "مجموعة أدوات PDF مفتوحة النواة (open-core) تحرّر ملفات PDF وتحوّلها وتطبّق عليها OCR وتحجب بياناتها وتعالجها دفعة واحدة على سطح المكتب أو على خادم مستضاف ذاتياً أو عبر API.",
    ko: "데스크톱, 셀프 호스팅 서버, API에서 PDF를 편집·변환·OCR·가림 처리·일괄 처리하는 오픈코어 PDF 툴킷입니다.",
  },
  hqCountry: 'US', // package value; source says "U.S. company" (see hqCountrySource), package also lists HQ as unverified (mailbox address only)
  hqCountrySource: 'https://www.stirling.com/legal/privacy-policy',
  reviewSlug: 'stirling-pdf-review',
  pqReview: {
    date: '2026-12-23',
    version: '3.6.2',
    versionSourceUrl: 'https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2',
  },
  // compare (document-parsing segment), read 2026-11-17 from the RAW README (raw.githubusercontent.com/Stirling-Tools/Stirling-PDF/main/README.md):
  //   ocr true <- "50+ PDF tools - Edit, merge, split, sign, redact, convert, OCR, compress, and more."
  //   inputFormats, outputFormats, tableExtraction, boundingBoxes, languageBindings, mcp omitted: the README states none of them (shown as "—", never "no").
  compare: { ocr: true },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-21', // GitHub: latest commit on main (release v3.6.2 published 2026-12-18)
  lastUpstreamUpdateSource: 'https://github.com/Stirling-Tools/Stirling-PDF',
}
