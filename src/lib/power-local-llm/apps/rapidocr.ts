// Local AI App Directory — RapidOCR (layer: offline OCR library and command-line tool)
// Added 2026-12-25 (batch intake). No maker outreach — independent entry; no founder badge.
// Facts read 2026-12-25 from github.com/RapidAI/RapidOCR (README, python/MODEL_LICENSES.md, default_models.yaml,
// releases v3.10.1), the 3.10.1 wheel on PyPI (file list) and rapidai.github.io/RapidOCRDocs (quick start, usage, model list).
// HQ: no privacy policy or impressum found -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'rapidocr',
  name: 'RapidOCR',
  categories: ['ocr-document-parsing', 'sdks-libraries'],
  interfaces: ['cli', 'library'],
  locality: 'local', // bundled models run offline; other models are downloaded once
  platforms: ['mac', 'linux', 'win'], // Python package; Android and other ports live in separate repositories
  worksWith: null,
  engine: 'builtin', // ships OCR models; an inference runtime (e.g. onnxruntime) is installed alongside
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // default ONNX Runtime setup has CUDA off
  stars: 8918,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'rapidai.github.io/RapidOCRDocs',
  storeLinks: {
    web: 'https://rapidai.github.io/RapidOCRDocs',
    github: 'https://github.com/RapidAI/RapidOCR',
  },
  installEffort: 'one-command',
  installEvidence: 'README: "pip install rapidocr onnxruntime"; no desktop installer; read 2026-12-25',
  tagline: {
    en: 'Offline OCR library and command-line tool that reads text in images, with models converted from PaddleOCR',
    de: 'Offline-OCR als Bibliothek und Kommandozeile: liest Text in Bildern, mit Modellen aus PaddleOCR',
    fr: 'OCR hors ligne, en bibliothèque et en ligne de commande, avec des modèles issus de PaddleOCR',
    ja: '画像内の文字を読むオフラインOCR（ライブラリ／CLI）。モデルはPaddleOCR由来',
    zh: '离线 OCR 库与命令行工具，识别图片中的文字，模型转换自 PaddleOCR',
    es: 'OCR sin conexión, como biblioteca y terminal, con modelos convertidos de PaddleOCR',
    pt: 'OCR offline, como biblioteca e terminal, com modelos convertidos do PaddleOCR',
    ar: 'مكتبة وأداة سطر أوامر للتعرف على النص في الصور دون اتصال، بنماذج محولة من PaddleOCR',
    ko: '이미지 속 글자를 읽는 오프라인 OCR 라이브러리·CLI, PaddleOCR 기반 모델',
  },
  reviewSlug: 'rapidocr-review',
  pqReview: { date: '2026-12-25', version: '3.10.1', versionSourceUrl: 'https://github.com/RapidAI/RapidOCR/releases' },
  compare: { inputFormats: 'Images', outputFormats: ['Plain text', 'JSON', 'Markdown'], ocr: true, tableExtraction: false, boundingBoxes: true, languageBindings: 4 },
  verdict: 'Best for developers who need offline text recognition inside their own code; limited to images, with no table structure in the main package, and with further language models downloaded from ModelScope on first use.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20', // substantive commit on main; release v3.10.1 is 2026-12-08
  lastUpstreamUpdateSource: 'https://github.com/RapidAI/RapidOCR/commits/main',
}
