// Local AI App Directory — PDFMathTranslate-next / pdf2zh-next (layer: translation tool for scientific PDFs, 2.x line)
// Added 2026-12-25 from the owner's batch intake. No maker outreach; no founder-review badge; not hands-on tested. Review: pdfmathtranslate-next-review.
// Separate product from the `pdfmathtranslate` entry: own repository, PyPI package, website and releases; the existing review says it covers only the original.
// Facts read 2026-12-25 from pdf2zh-next.com, github.com/PDFMathTranslate-next/PDFMathTranslate-next (README, docs/en, v2.10.2 source and release; AGPL-3.0).
// Locality 'hybrid': runs locally and can use Ollama, but the default engine (SiliconFlowFree) is an online proxy.
// HQ flag: NOT set. Open-source project; no company, privacy policy or imprint found.
// Last upstream update: 2026-11-07 (release v2.10.2, a dependency-driven release; last feature commits 2026-05) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pdfmathtranslate-next',
  name: 'PDFMathTranslate-next',
  categories: ['translation'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'Xinference', 'OpenAI API', 'DeepSeek', 'SiliconFlow'],
  engine: 'external', // translation by the chosen service; layout model runs locally
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 3252, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'pdf2zh-next.com',
  storeLinks: { web: 'https://pdf2zh-next.com', github: 'https://github.com/PDFMathTranslate-next/PDFMathTranslate-next' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Release v2.10.2 (read 2026-12-25) ships two win64 ZIPs; guide: unzip and double-click pdf2zh.exe. macOS: uv package; Linux: Docker.',
  lastUpstreamUpdate: '2026-11-07',
  lastUpstreamUpdateSource: 'https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2',
  pqReview: { date: '2026-12-25', version: '2.10.2', versionSourceUrl: 'https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2' },
  verdict: 'Best for layout-preserving paper translation if you choose the engine yourself; the default free engine sends text online.',
  tagline: {
    en: '2.x line of PDFMathTranslate for scientific PDFs; Ollama works, but the default free engine is online',
    de: '2.x-Linie von PDFMathTranslate für Fach-PDFs; Ollama geht, der kostenlose Standarddienst ist aber online',
    fr: 'Lignée 2.x de PDFMathTranslate pour PDF scientifiques ; Ollama possible, mais le moteur gratuit par défaut est en ligne',
    ja: '論文PDF向けPDFMathTranslateの2.x系。Ollama対応ですが、初期の無料エンジンはオンラインです',
    zh: 'PDFMathTranslate 的 2.x 版本线，用于论文 PDF；支持 Ollama，但默认免费引擎在线',
    es: 'Línea 2.x de PDFMathTranslate para PDF científicos; admite Ollama, pero el motor gratuito por defecto está en línea',
    pt: 'Linha 2.x do PDFMathTranslate para PDFs científicos; aceita Ollama, mas o motor gratuito padrão é online',
    ar: 'خط 2.x من PDFMathTranslate لأبحاث PDF؛ يدعم Ollama لكن المحرك المجاني الافتراضي عبر الإنترنت',
    ko: '논문 PDF용 PDFMathTranslate 2.x 계열. Ollama를 지원하지만 기본 무료 엔진은 온라인입니다',
  },
  reviewSlug: 'pdfmathtranslate-next-review',
  compare: { documents: true, ollama: true },
  lastVerifiedDate: '2026-12-25',
}
