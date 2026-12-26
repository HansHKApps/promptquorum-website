// Local AI App Directory — Papra (self-hosted document archive with OCR and optional LLM auto-tagging)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: papra-review.
// Facts read 2026-12-25 from papra.app (home, pricing, privacy, terms), docs.papra.app, github.com/papra-hq/papra and Google Play.
// Locality 'hybrid': self-hosted defaults are local (Tesseract OCR, AI off); cloud AI/OCR providers and a managed cloud are options.
// HQ FR: terms of service are governed by French law (privacy policy names no country; no legal notice exists); GitHub org: France.
// Android: official companion app by Corentin Thomasset (app.papra.android). No official iOS app found.
// Last upstream update: 2026-12-18 (release @papra/app@26.8.0) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'papra',
  name: 'Papra',
  categories: ['file-organization', 'ocr-document-parsing', 'local-search'],
  interfaces: ['web', 'cli'],
  exposesApi: true,
  locality: 'hybrid',
  platforms: ['linux', 'selfhosted', 'web', 'android'],
  worksWith: ['Docker', 'Ollama', 'LM Studio', 'vLLM', 'Tesseract', 'Docling', 'OpenAI API', 'Anthropic', 'Mistral'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum published
  stars: 5869, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'serve'],
  url: 'papra.app',
  storeLinks: { web: 'https://papra.app', github: 'https://github.com/papra-hq/papra', googlePlay: 'https://play.google.com/store/apps/details?id=app.papra.android' },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'Checked 2026-12-25: README and docs.papra.app/self-hosting/using-docker: one "docker run" command with a self-generated AUTH_SECRET serves the web UI on port 1221 (Docker required).',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0',
  pqReview: { date: '2026-12-25', version: '26.8.0', versionSourceUrl: 'https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0' },
  // Verified 2026-12-25 against docs and the extraction library; a missing key = not stated, never false.
  compare: { inputFormats: 'PDF, images, text, Markdown, CSV, Word, OpenDocument, RTF, PowerPoint, spreadsheets', ocr: true, localLlm: true, privateDocs: true, },
  verdict: 'Best for Docker users who want a simple searchable document archive with optional local auto-tagging; limited by encryption and AI being off until configured and by open OCR reports.',
  hqCountry: 'FR',
  hqCountrySource: 'https://papra.app/terms-of-service',
  tagline: {
    en: 'Self-hosted document archive with OCR, full-text search and optional auto-tagging through local models; also offered as a cloud service',
    de: 'Selbst gehostetes Dokumentenarchiv mit OCR, Volltextsuche und optionalem Tagging über lokale Modelle; auch als Cloud-Dienst erhältlich',
    fr: 'Archive documentaire auto-hébergée avec OCR, recherche plein texte et étiquetage facultatif par modèle local ; aussi proposée en cloud',
    es: 'Archivo documental autoalojado con OCR, búsqueda de texto completo y etiquetado opcional con modelos locales; también en la nube',
    pt: 'Arquivo de documentos auto-hospedado com OCR, busca de texto completo e marcação opcional com modelos locais; também em nuvem',
    ja: 'OCRと全文検索、ローカルモデルによる任意の自動タグ付けを備えたセルフホスト型の書類保管庫。クラウド版もあります',
    zh: '自托管文档库，带 OCR、全文搜索，并可用本地模型自动打标签；也提供云服务',
    ar: 'أرشيف مستندات مستضاف ذاتيًا مع تعرف ضوئي وبحث نصي ووسم اختياري بنماذج محلية، ويتوفر أيضًا كخدمة سحابية',
    ko: 'OCR, 전문 검색, 로컬 모델 자동 태깅(선택)을 갖춘 셀프 호스팅 문서 보관함. 클라우드 서비스도 제공',
  },
  reviewSlug: 'papra-review',
  lastVerifiedDate: '2026-12-25',
}
