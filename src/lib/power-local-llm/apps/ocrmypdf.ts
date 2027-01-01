// Local AI App Directory — OCRmyPDF (layer: OCR text layer for scanned PDFs)
// Added 2026-12-25 (owner's list). Official page: documentation site (repository homepage); repository ocrmypdf/OCRmyPDF.
// Facts verified 2026-12-25 against the docs (introduction, installation, cookbook, docker, pdfsecurity, languages) and release v17.16.0.
// HQ: no country stated in repository or docs -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ocrmypdf',
  name: 'OCRmyPDF',
  categories: ['ocr-document-parsing'],
  interfaces: ['cli', 'library'],
  locality: 'local', // OCR runs on your machine with Tesseract
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'library',
  license: 'MPL-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 35612,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'ocrmypdf.readthedocs.io',
  storeLinks: {
    web: 'https://ocrmypdf.readthedocs.io',
    github: 'https://github.com/ocrmypdf/OCRmyPDF',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'Docs installation page: brew install ocrmypdf (macOS/Linux), apt install ocrmypdf; Windows needs Tesseract and uv (Ghostscript recommended); checked 2027-01-01',
  tagline: {
    en: 'Adds a searchable text layer to scanned PDFs with Tesseract OCR, locally from the command line or Python',
    de: 'Ergänzt gescannte PDFs lokal um eine durchsuchbare Textebene (Tesseract), per Kommandozeile oder Python',
    fr: 'Ajoute en local une couche de texte aux PDF numérisés avec Tesseract, en ligne de commande ou Python',
    ja: 'TesseractでスキャンPDFに検索可能な文字層を追加するローカル実行ツール。コマンドラインとPythonに対応',
    zh: '用 Tesseract 在本地为扫描版 PDF 添加可搜索文本层，支持命令行和 Python',
    es: 'Añade en local una capa de texto a PDF escaneados con Tesseract, desde la terminal o Python',
    pt: 'Adiciona localmente uma camada de texto a PDFs digitalizados com Tesseract, via terminal ou Python',
    ar: 'يضيف محليا طبقة نص قابلة للبحث إلى ملفات PDF الممسوحة عبر Tesseract من سطر الأوامر أو Python',
    ko: 'Tesseract로 스캔 PDF에 검색 가능한 텍스트 층을 로컬에서 추가. 명령줄과 Python 지원',
  },
  reviewSlug: 'ocrmypdf-review',
  pqReview: { date: '2027-01-01', version: '17.16.1', versionSourceUrl: 'https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1' },
  compare: { inputFormats: 'PDF, images', outputFormats: ['PDF/A', 'PDF', 'Plain text (sidecar)'], ocr: true, languageBindings: 1 },
  verdict: 'Best for anyone who wants searchable scans without a cloud service and is comfortable with a terminal; no handwriting recognition, no document structure, and the docs say to use it only on trusted PDFs.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30', // release v17.16.1 (published 2026-12-30) -> NOT stale
  lastUpstreamUpdateSource: 'https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1',
}
