// Local AI App Directory — PaddleOCR (layer: OCR and document parsing toolkit)
// Added 2026-12-25 from the owner's batch intake. No maker outreach; no founder-review badge; not hands-on tested. Review: paddleocr-review.
// Facts read 2026-12-25 from paddleocr.com (meta-refresh redirect to aistudio.baidu.com/paddleocr), github.com/PaddlePaddle/PaddleOCR (README, v3.8.0 release
// notes, LICENSE via GitHub API: Apache-2.0, docs: installation, PaddleOCR-VL usage, MCP server) and paddleocr.ai.
// Locality 'local': the package runs inference on your own hardware; the website, official API and Qianfan are hosted options you have to choose.
// HQ flag: NOT set. No privacy policy/imprint read for the project.
// Last upstream update: 2026-12-03 (release v3.8.0 and commit on main) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'paddleocr',
  name: 'PaddleOCR',
  categories: ['ocr-document-parsing', 'sdks-libraries'],
  interfaces: ['library', 'cli'],
  locality: 'local',
  platforms: ['linux', 'win', 'mac'], // README platform badge: linux, win, mac
  worksWith: ['MCP', 'Docker', 'vLLM', 'Transformers'],
  engine: 'builtin', // ships its own OCR and document models, downloaded on first use
  license: 'Apache-2.0',
  price: 'free', // the toolkit; the hosted service/API are separate
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // docs: x64 CPU inference documented
  stars: 94959, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'build'],
  url: 'paddleocr.com',
  storeLinks: { web: 'https://www.paddleocr.com', github: 'https://github.com/PaddlePaddle/PaddleOCR' },
  installEffort: 'terminal-setup',
  installEvidence: 'docs/version3.x/installation.en.md (read 2026-12-25): pip install paddleocr, plus optional dependency group and a separately installed inference engine (PaddlePaddle or Transformers); no desktop installer; release v3.8.0 has no binary assets.',
  lastUpstreamUpdate: '2026-12-03',
  lastUpstreamUpdateSource: 'https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0',
  pqReview: { date: '2026-12-25', version: '3.8.0', versionSourceUrl: 'https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0' },
  mcpSupport: true,
  // Comparison attributes (document-parsing) from README / docs 2026-12-25; missing key = not stated, never false.
  compare: { inputFormats: 'PDF, images, Word, Excel, PowerPoint', outputFormats: ['Markdown', 'JSON', 'DOCX'], ocr: true, tableExtraction: true, boundingBoxes: true, mcp: true },
  verdict: 'Best for developers who want OCR and layout parsing on their own hardware, ideally with an NVIDIA GPU; it is a Python toolkit, not a finished desktop app, and paddleocr.com leads to a hosted service.',
  tagline: {
    en: 'Open-source OCR and document parsing toolkit that turns images and PDFs into Markdown or JSON on your own hardware; its .com address leads to a hosted service',
    de: 'Open-Source-Toolkit für OCR und Dokumentenanalyse, das Bilder und PDFs auf eigener Hardware in Markdown oder JSON wandelt; die .com-Adresse führt zu einem Online-Dienst',
    fr: 'Boîte à outils OCR et d’analyse de documents open source qui convertit images et PDF en Markdown ou JSON sur votre matériel ; son adresse .com mène à un service en ligne',
    ja: '画像やPDFを自分のハードウェアでMarkdownやJSONに変換するオープンソースのOCR・文書解析ツール。.comはホスト型サービスに繋がります',
    zh: '开源 OCR 与文档解析工具包，在你自己的硬件上把图片和 PDF 转为 Markdown 或 JSON；其 .com 地址指向托管服务',
    es: 'Kit de OCR y análisis de documentos de código abierto que convierte imágenes y PDF en Markdown o JSON en tu hardware; su dirección .com lleva a un servicio alojado',
    pt: 'Kit de OCR e análise de documentos de código aberto que converte imagens e PDFs em Markdown ou JSON no seu hardware; o endereço .com leva a um serviço hospedado',
    ar: 'مجموعة أدوات OCR وتحليل مستندات مفتوحة المصدر تحوّل الصور وملفات PDF إلى Markdown أو JSON على عتادك؛ وعنوان .com يقود إلى خدمة مستضافة',
    ko: '이미지와 PDF를 내 하드웨어에서 Markdown이나 JSON으로 바꾸는 오픈소스 OCR·문서 분석 도구이며, .com 주소는 호스팅 서비스로 연결됩니다',
  },
  reviewSlug: 'paddleocr-review',
  lastVerifiedDate: '2026-12-25',
}
