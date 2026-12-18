// Local AI App Directory — Marker (layer: document parsing / PDF-to-Markdown conversion library)
// Added 2026-11-15. Facts read 2026-11-15 from github.com/datalab-to/marker (README, LICENSE, GitHub API repo + releases/latest)
// and datalab.to. Not tested hands-on.
// WHAT: open-source PDF-to-Markdown converter; PDF, PPTX, DOCX, XLSX, HTML, EPUB, images in,
// Markdown / JSON / HTML / chunks out; OCR via Indra ONNX (fast mode) or Surya 2.5 (balanced/vllm modes); library + CLI.
// MAKER: Datalab (datalab.to), which also runs the hosted API service. The repo moved from VikParuchuri/marker to github.com/datalab-to/marker.
// LICENSE: the CODE is Apache-2.0 (GitHub API spdx_id + LICENSE file). The MODEL WEIGHTS use a modified AI Pubs Open RAIL-M licence (MODEL_LICENSE): free for research and personal use and for organisations with no more than USD 5M gross revenue in the prior year AND no more than USD 5M total funding raised; above either threshold commercial use needs a Datalab licence (datalab.to/pricing); Attachment A 2(c) bars any use, for any purpose (no research/personal exception), by anyone whose employer or affiliated entity offers a product/service competing with Datalab or its affiliates; sections 7 and 8 require attribution and share-alike, extending to output. Never describe Marker as free for commercial use. Verified 2026-11-16. The `license` field below stays the short code licence for the validator.
// PRICE = freemium: local use is free within the weights-licence terms above; the datalab.to hosted API is billed per page after a one-time signup credit (README still cites about 5,000 free pages a month), see datalab.to/pricing.
// LOCALITY = hybrid: processes documents locally by default AND has a hosted API at datalab.to; the optional --use_llm mode can send content to the configured LLM provider.
// HARDWARE: GPU optional; fast/no_ocr run on CPU in-process; no RAM/VRAM figure published.
// PLATFORMS: Python 3.10+; mac/linux/win via PyPI. torch is no longer a dependency since v2.2.1 (CHANGELOG, pyproject, read 2026-12-18).
// RELEASES: v2.2.1 (CHANGELOG 2026-11-27, GitHub release 2026-12-07); repo pushed 2026-12-17 (GitHub API, read 2026-12-18).
// 2026-12-18 refresh: four modes (no_ocr, fast, balanced, vllm), marker_gui / marker_server local web viewer and REST API.
// datalab.to/pricing: one-time signup credit, $25/$400 monthly plans, per-page rates (replaces the $20/$10 monthly allowance read 2026-11-16).
// HQ FLAG: NOT SET — Datalab is described as "applied document intelligence R&D lab, Manhattan NY"
// per datalab.to, but no primary-source privacy policy URL with governing law or data authority was confirmed;
// left unset per owner rule 2026-11-15.
// compare (added 2026-11-15, segment 'document-parsing' in compare-schema.ts), every value read 2026-11-15 from README:
//   inputFormats  'PDF, PPTX, DOCX, XLSX, HTML, EPUB, images'
//   outputFormats 'Markdown', 'JSON', 'HTML', 'chunks'
//   ocr true       <- README: Indra ONNX (fast) / Surya 2.5 (balanced, vllm)
//   tableExtraction true <- README: TableConverter
//   boundingBoxes true   <- README: JSON output includes layout coordinates
//   languageBindings 1   <- Python only
//   mcp OMITTED: not mentioned in README
// verdict: omitted (the review carries the verdict). Stars: GitHub API 2026-11-15 (see `stars`); never typed into article text (starsFor).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'marker',
  name: 'Marker',
  categories: ['ocr-document-parsing'],
  interfaces: ['library', 'cli'], // pip install marker-pdf installs the Python library and CLI, README 2026-11-15
  locality: 'hybrid', // local by default AND has hosted API at datalab.to (one-time signup credit); optional --use_llm can send content to the configured LLM provider
  platforms: ['linux', 'mac', 'win'], // Python 3.10+; PyPI; CHANGELOG 2026-12-18
  worksWith: [],
  engine: 'library',
  license: 'Apache-2.0', // CODE licence only (GitHub API spdx_id); model weights use a modified AI Pubs Open RAIL-M licence with USD 5M revenue/funding thresholds, see header
  price: 'freemium', // local use free within weights-licence terms; datalab.to hosted API is billed per page after a one-time signup credit
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // GPU optional; fast mode runs on CPU; no RAM/VRAM figure published
  stars: 41290, // github.com/datalab-to/marker, GitHub API 2026-12-18
  addedDate: '2026-11-15',
  status: 'listed',
  uses: ['build', 'docs'],
  url: 'datalab.to',
  storeLinks: {
    web: 'https://datalab.to',
    github: 'https://github.com/datalab-to/marker',
  },
  installEffort: 'one-command',
  installEvidence: 'README, CHANGELOG and pyproject (read 2026-12-18): pip install marker-pdf; Python 3.10+. No desktop installer; marker_gui opens a local web viewer. marker-pdf[full] adds non-PDF formats; balanced and vllm modes start a local Surya server (Docker with vllm and NVIDIA Container Toolkit on NVIDIA GPUs, otherwise llama.cpp llama-server); fast and no_ocr need no server.',
  // hqCountry not set: Datalab described as "applied document intelligence R&D lab, Manhattan NY" per datalab.to,
  // but no primary-source privacy policy URL with governing law or national authorities confirmed; left unset per owner rule 2026-11-15
  tagline: {
    en: 'Open-source PDF-to-Markdown converter that also handles DOCX, PPTX, EPUB and images; outputs Markdown, JSON and HTML with table and layout preservation; runs locally or via the hosted Datalab API',
    de: 'Open-Source-Konverter von PDF zu Markdown, der auch DOCX, PPTX, EPUB und Bilder verarbeitet; gibt Markdown, JSON und HTML mit Tabellen- und Layouterhalt aus; läuft lokal oder über die gehostete Datalab-API',
    fr: 'Convertisseur open source PDF vers Markdown gérant aussi DOCX, PPTX, EPUB et images ; produit Markdown, JSON et HTML avec conservation des tableaux et de la mise en page ; fonctionne en local ou via l\u2019API Datalab hébergée',
    ja: 'PDF→Markdown変換のオープンソースツール。DOCX・PPTX・EPUB・画像にも対応し、表とレイアウトを保持したMarkdown・JSON・HTMLを出力。ローカル実行またはDatalab APIを利用可能',
    zh: '开源 PDF 转 Markdown 工具，兼容 DOCX、PPTX、EPUB 和图片，输出保留表格和布局的 Markdown、JSON 和 HTML，支持本地运行或托管 Datalab API',
    es: 'Conversor de código abierto de PDF a Markdown que también procesa DOCX, PPTX, EPUB e imágenes; genera Markdown, JSON y HTML preservando tablas y maquetación; se ejecuta localmente o mediante la API alojada de Datalab',
    pt: 'Conversor de código aberto de PDF para Markdown que também processa DOCX, PPTX, EPUB e imagens; gera Markdown, JSON e HTML preservando tabelas e layout; roda localmente ou via API hospedada Datalab',
    ar: 'محوّل مفتوح المصدر من PDF إلى Markdown يعالج أيضًا DOCX وPPTX وEPUB والصور؛ يُخرج Markdown وJSON وHTML مع الحفاظ على الجداول والتخطيط؛ يعمل محليًا أو عبر Datalab API المُستضافة',
    ko: 'DOCX·PPTX·EPUB·이미지도 처리하는 오픈소스 PDF→Markdown 변환기; 표와 레이아웃을 유지한 Markdown·JSON·HTML 출력; 로컬 실행 또는 Datalab 호스팅 API 사용 가능',
  },
  reviewSlug: 'marker-review',
  pqReview: {
    date: '2026-12-18',
    version: 'v2.2.1',
    versionSourceUrl: 'https://github.com/datalab-to/marker/releases/tag/v2.2.1',
  },
  compare: { inputFormats: 'PDF, PPTX, DOCX, XLSX, HTML, EPUB, images', outputFormats: ['Markdown', 'JSON', 'HTML', 'chunks'], ocr: true, tableExtraction: true, boundingBoxes: true, languageBindings: 1 }, // verified 2026-11-15 from README, see header
  lastVerifiedDate: '2026-12-18',
  lastUpstreamUpdate: '2026-12-17', // GitHub API: pushed_at 2026-12-17 (latest release v2.2.1 on 2026-12-07), read 2026-12-18
  lastUpstreamUpdateSource: 'https://github.com/datalab-to/marker',
}
