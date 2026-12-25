// Local AI App Directory — PDFMathTranslate / pdf2zh (layer: translation tool for scientific PDFs)
// Added 2026-12-25 from the owner's batch intake. No maker outreach; no founder-review badge; not hands-on tested. Review: pdfmathtranslate-review.
// Facts read 2026-12-25 from pdf2zh.com (page configuration), github.com/PDFMathTranslate/PDFMathTranslate (README, docs/ADVANCED.md, docs/APIS.md, pdf2zh/gui.py,
// pyproject.toml, releases, commits; AGPL-3.0) and PyPI. Official website: pdf2zh.com (the project's public hosted demo, linked as such in the README).
// Locality 'hybrid': runs on your computer and can translate with Ollama, but the default translation service is Google (online).
// HQ flag: NOT set. Open-source project; no company, privacy policy or imprint found.
// Last upstream update: 2026-10-18 (substantive commit on main; latest release v1.9.11 is 2025-07-11, newer commits are mostly daily star-history bot runs) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pdfmathtranslate',
  name: 'PDFMathTranslate',
  categories: ['translation'],
  interfaces: ['web', 'cli'], // browser interface (pdf2zh -i) and command line
  exposesApi: true, // docs/APIS.md: Python and HTTP API
  mcpSupport: true, // README: --mcp
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux', 'selfhosted', 'web'],
  worksWith: ['Ollama', 'OpenAI API', 'DeepL', 'Google Translate', 'Xinference', 'Zotero'],
  engine: 'external', // translation by the chosen service; layout model runs locally
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 39238, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'pdf2zh.com',
  storeLinks: { web: 'https://pdf2zh.com', github: 'https://github.com/PDFMathTranslate/PDFMathTranslate' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'README (read 2026-12-25): download pdf2zh-version-win64.zip from Releases, unzip, double-click pdf2zh.exe; release v1.9.11 ships two win64 ZIPs. macOS/Linux: Python package (pip/uv) or Docker.',
  lastUpstreamUpdate: '2026-10-18',
  lastUpstreamUpdateSource: 'https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main',
  pqReview: { date: '2026-12-25', version: '1.9.11', versionSourceUrl: 'https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11' },
  // Comparison attributes (translation) from README / docs 2026-12-25; missing key = not stated, never false.
  compare: { localEngine: true, documents: true, ollama: true, apiServer: true },
  verdict: 'Best for translating papers with formulas if you can use a Windows ZIP or a terminal; the default service is Google, so choose Ollama to keep text local.',
  tagline: {
    en: 'Translates scientific PDFs while keeping formulas and layout; local models via Ollama are possible, but the default translation service is Google',
    de: 'Übersetzt wissenschaftliche PDFs mit erhaltenen Formeln und Layout; lokale Modelle über Ollama sind möglich, Standarddienst ist aber Google',
    fr: 'Traduit des PDF scientifiques en gardant formules et mise en page ; modèles locaux via Ollama possibles, mais le service par défaut est Google',
    ja: '数式とレイアウトを保って論文PDFを翻訳。Ollamaのローカルモデルも使えますが、初期の翻訳サービスはGoogleです',
    zh: '翻译论文 PDF 并保留公式和版式；可通过 Ollama 使用本地模型，但默认翻译服务是 Google',
    es: 'Traduce PDF científicos conservando fórmulas y diseño; admite modelos locales con Ollama, pero el servicio de traducción por defecto es Google',
    pt: 'Traduz PDFs científicos preservando fórmulas e layout; aceita modelos locais via Ollama, mas o serviço de tradução padrão é o Google',
    ar: 'يترجم أبحاث PDF مع حفظ المعادلات والتنسيق؛ يمكن استخدام نماذج محلية عبر Ollama لكن خدمة الترجمة الافتراضية هي Google',
    ko: '수식과 레이아웃을 유지하며 논문 PDF를 번역합니다. Ollama 로컬 모델도 쓸 수 있지만 기본 번역 서비스는 Google입니다',
  },
  reviewSlug: 'pdfmathtranslate-review',
  lastVerifiedDate: '2026-12-25',
}
