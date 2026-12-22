// Local AI App Directory — OpenDataLoader PDF (layer: document parsing / extraction library for RAG and LLM pipelines; PDF accessibility auto-tagging moved to the separate Accessure project in v2.6.0)
// Added 2026-11-15 on request. Facts read 2026-11-15 from opendataloader.org (home), github.com/opendataloader-project/opendataloader-pdf
// (README, LICENSE, GitHub API repo + releases/latest, .github/workflows) and PyPI (opendataloader-pdf 2.5.22). Refreshed 2026-12-22 against v2.7.0 (released 2026-12-17), the docs
// (hybrid-mode, ai-safety, roadmap), the Accessure repo, Haystack docs and Korean press (Byline Network, Money Today 2026-03-12). Not tested hands-on.
// WHAT: open-source PDF parser; PDF in, JSON (bounding boxes, heading levels, fonts) / Markdown / HTML / annotated PDF out; library + CLI + SDKs
// (Python, Node.js, Java). Not a desktop app, not hosted. PDF only: Word/Excel/PowerPoint are not processed.
// MAKER: GitHub org opendataloader-project, footer "© 2026 OpenDataLoader". The core README names no company. Accessure README: "developed by Hancom with
// Dual Lab (veraPDF)"; Korean press (2026-03-12) names Hancom as publisher of v2.0 (press-reported). Which legal entity maintains the core is UNVERIFIED.
// LICENSE: Apache-2.0 (GitHub API spdx_id + LICENSE file); releases before 2.0 were MPL 2.0 (README).
// PRICE = freemium: homepage lists the open-source tools as free and an enterprise tier as "Custom pricing" (Hancom Semantix Engine: OCR, layout, tables, charts,
// formulas, captioning); Accessure has its own enterprise tier (PDF/UA export, validation, remediation). No published price (requests via opendataloader.org/contact). "Hancom Data Loader" is a separate planned enterprise product ("Coming Soon"), not part of the core.
// LOCALITY = local: README "100% locally", "No API calls, no data transmission"; product page (opendataloader.org/dataloader) "No API keys, no cloud". Caveat: hybrid mode
// (AI backend, OCR): README says the Python HybridServer helper listens on 127.0.0.1, but the hybrid-mode docs list --host default 0.0.0.0 for the standalone server (set it yourself); --hybrid-url accepts any remote URL, then data goes where the
// user points it. Hybrid docs 2026-12-22: only docling-fast is Available; Hancom, Azure and Google backends are Planned; without --hybrid nothing leaves the machine. Telemetry: no statement found = UNVERIFIED.
// HARDWARE: README says no GPU required (CPU is the baseline); NVIDIA Nemotron OCR is an optional Linux x86_64 + CUDA extra. No RAM figure published.
// PLATFORMS: the project publishes no OS list. Verified: PyPI classifier "Operating System :: OS Independent", runtime = Java 11+ JVM + Python 3.11+
// (PyPI requires_python >=3.11; README says 3.11+; the quick-start page says 3.10+, a published conflict), CI workflows mostly run on ubuntu-latest (the skill smoke test also runs on Windows and macOS, read 2026-12-22); PyPI/README/quick-start all say Python 3.11+ now.
// Apple Vision OCR (ocrmac) is macOS-only. mac/win/linux are listed on the strength of the JVM/Python packaging, not on a stated support matrix.
// RELEASES: v2.7.0 published 2026-12-17T10:53Z (GitHub Releases API; PyPI the same day), repo pushed the same day = last upstream update 2026-12-17 (stale warning OFF);
// v2.6.0 2026-12-10 (tagged PDF output moved to Accessure), 2.5.25 2026-12-08. Release assets: only opendataloader-pdf-cli-2.7.0.zip, no GUI installer, no store listing. Docker is shown on the homepage but not in the
// README and no image was found: UNVERIFIED, not stated.
// HQ FLAG: OWNER DECISION 2026-11-15, hqCountry 'KR' (South Korea), based on the privacy policy linked in the site footer
// (accounts.hancom.com/policy/privacy/current/en, renders only with JavaScript): its "Rights and Interests Infringement and Protection" section
// refers users to Korean bodies (Personal Information Dispute Mediation Committee kopico.go.kr, KISA privacy.kisa.or.kr, Supreme Prosecutors'
// Office, National Police Agency cyber bureau).
// INTEGRATIONS (read 2026-12-22): langchain-opendataloader-pdf (PyPI 2.0.0), opendataloader-pdf-llamaindex (org repo, PyPI 0.0.3), opendataloader-pdf-haystack
// (Haystack docs); MCP server folder python/opendataloader-pdf-mcp in the repo, but PyPI has no package opendataloader-pdf-mcp (404 on 2026-12-22).
// BENCHMARKS: homepage/README claim "#1 in benchmarks" (self-published, opendataloader-bench; the #1 claim holds only for hybrid mode).
// Never presented as a PromptQuorum measurement.
// compare (added 2026-11-15, segment 'document-parsing' in compare-schema.ts), every value read 2026-11-15 from the RAW README
// https://raw.githubusercontent.com/opendataloader-project/opendataloader-pdf/main/README.md, exact quotes:
//   inputFormats 'PDF'   <- "Extract Markdown, JSON (with bounding boxes), and HTML from any PDF." and the capability row "Process Word/Excel/PPT | No".
//   outputFormats        <- output table rows "| **JSON** |", "| **Markdown** |", "| **HTML** |", "| **Text** | Plain text extraction |" (annotated PDF and
//                           tagged PDF exist too but are visual-debug / accessibility outputs, left out of the table).
//   tableExtraction true <- "| Table extraction (simple borders) | Yes | Free |" (complex/borderless tables need hybrid mode, covered in the review).
//   boundingBoxes true   <- "| Bounding boxes for every element | Yes | Free |".
//   languageBindings 3   <- header "sdk: Python, Node.js, Java" and "Python, Node.js, Java SDKs".
//   ocr OMITTED on purpose: "| OCR for scanned PDFs | Yes | Free (Hybrid) |" = qualified (hybrid backend only), stays in the review, not the table.
//   mcp OMITTED: the main README names no MCP server; the repo has an MCP folder but its PyPI package does not exist (2026-12-22), so no claim.
// verdict: omitted (the review carries the verdict). Stars: GitHub API 2026-11-15 (see `stars`); never typed into article text (starsFor).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opendataloader-pdf',
  name: 'OpenDataLoader PDF',
  categories: ['ocr-document-parsing', 'sdks-libraries'],
  interfaces: ['library', 'cli'], // Python/Node.js/Java SDKs plus the `opendataloader-pdf` CLI installed by the pip package, README 2026-11-15
  locality: 'local', // parsing runs on the local JVM, README "100% locally / no data transmission"; hybrid mode can be pointed at a remote --hybrid-url by the user
  platforms: ['linux', 'mac', 'win'], // not stated by the project; PyPI "OS Independent" + JVM/Python runtime, CI mostly Ubuntu (see header), checked 2026-12-22
  worksWith: ['LangChain', 'LlamaIndex', 'Haystack', 'Docling'], // langchain-opendataloader-pdf; opendataloader-pdf-llamaindex; opendataloader-pdf-haystack (Haystack docs); hybrid backend docling-fast; read 2026-12-22
  engine: 'library',
  license: 'Apache-2.0', // GitHub API spdx_id + LICENSE file, 2026-11-15 (versions before 2.0 were MPL 2.0)
  price: 'freemium', // open-source tools free; enterprise tier "Custom pricing", contact form only (homepage 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // README: no GPU required; no RAM figure published; optional Nemotron OCR needs Linux x86_64 + CUDA
  stars: 30749, // github.com/opendataloader-project/opendataloader-pdf, GitHub API 2026-12-22
  addedDate: '2026-11-15',
  status: 'listed',
  uses: ['build', 'docs'],
  url: 'opendataloader.org',
  storeLinks: {
    web: 'https://opendataloader.org',
    github: 'https://github.com/opendataloader-project/opendataloader-pdf',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README (read 2026-11-15, re-read 2026-12-22): "Requires Java 11+ and Python 3.11+", run `java -version` first and install a JDK from Adoptium if missing, then `pip install -U opendataloader-pdf` (also installs the opendataloader-pdf CLI); other routes npm @opendataloader/pdf and Maven org.opendataloader:opendataloader-pdf-core; hybrid mode needs `pip install "opendataloader-pdf[hybrid]"` and a model download. GitHub Releases v2.7.0 (read 2026-12-22) ships only opendataloader-pdf-cli-2.7.0.zip, no GUI installer, no store listing',
  hqCountry: 'KR', // owner decision 2026-11-15, see header
  hqCountrySource: 'https://accounts.hancom.com/policy/privacy/current/en',
  tagline: {
    en: 'Open-source PDF parser that turns PDFs into structured JSON, Markdown and HTML with bounding boxes for RAG and LLM pipelines, runs locally',
    de: 'Quelloffener PDF-Parser, der PDFs in strukturiertes JSON, Markdown und HTML mit Begrenzungsrahmen für RAG- und LLM-Pipelines umwandelt, lokal läuft',
    fr: 'Analyseur PDF open source qui convertit les PDF en JSON structuré, Markdown et HTML avec cadres de délimitation pour les pipelines RAG et LLM, s’exécute en local',
    ja: 'PDFをRAGやLLMパイプライン向けに、バウンディングボックス付きの構造化JSON・Markdown・HTMLへ変換するオープンソースのPDFパーサー。ローカルで動作',
    zh: '开源 PDF 解析器，可将 PDF 转换为带边界框的结构化 JSON、Markdown 和 HTML，供 RAG 与 LLM 管道使用，在本地运行',
    es: 'Analizador de PDF de código abierto que convierte los PDF en JSON estructurado, Markdown y HTML con cuadros delimitadores para pipelines de RAG y LLM, se ejecuta en local',
    pt: 'Analisador de PDF de código aberto que converte PDFs em JSON estruturado, Markdown e HTML com caixas delimitadoras para pipelines de RAG e LLM, roda localmente',
    ar: 'محلّل PDF مفتوح المصدر يحوّل ملفات PDF إلى JSON منظم وMarkdown وHTML مع مربعات إحاطة لخطوط RAG وLLM، ويعمل محليًا',
    ko: 'RAG 및 LLM 파이프라인용으로 PDF를 경계 상자가 포함된 구조화 JSON, Markdown, HTML로 변환하는 오픈소스 PDF 파서로, 로컬에서 실행',
  },
  reviewSlug: 'opendataloader-pdf-review',
  pqReview: {
    date: '2026-12-22',
    version: '2.7.0',
    versionSourceUrl: 'https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0',
  },
  compare: { inputFormats: 'PDF', outputFormats: ['JSON', 'Markdown', 'HTML', 'Text'], tableExtraction: true, boundingBoxes: true, languageBindings: 3 }, // verified 2026-11-15 against the raw README, see header
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-17', // GitHub Releases v2.7.0 published 2026-12-17T10:53Z and repo pushed_at 2026-12-17T10:53Z, read 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/opendataloader-project/opendataloader-pdf',
}
