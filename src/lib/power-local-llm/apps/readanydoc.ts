// Local AI App Directory — ReadAnyDoc (document parser that reads pages with a vision model you choose)
// Added 2026-12-10 after the maker (Arpit Patel) emailed Hans. Facts verified 2026-12-10 from github.com/arpitpatel25/ReadAnyDoc
// (README, BENCHMARKS.md, docs/, source at commit dbb7c9d), the GitHub API and PyPI. Not installed or run by PromptQuorum.
// HYBRID: the default page reader is Claude Haiku 5.5 through Anthropic's API; any OpenAI-compatible server (vLLM, SGLang,
// Ollama, LM Studio) can be used instead. Source reading: in the default engine mode handwritten pages go to a separate
// reader that defaults to Claude Sonnet (readanydoc/profiles.py handwriting_reader, readanydoc/library.py _run_pipeline) unless
// handwriting_model=None or READANYDOC_HANDWRITING_READER is set; the server's task model also has its own setting (READANYDOC_TASK_LLM).
// 2026-12-12: maker's corrections checked (self-hosting guide now sets model, handwriting_model and extract_model; 12 stars).
// HQ: not set. No privacy policy or imprint found on readanydoc.com; README says "built by Unmute"; GitHub profile has no location.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'readanydoc',
  name: 'ReadAnyDoc',
  categories: ['ocr-document-parsing', 'sdks-libraries'],
  interfaces: ['library', 'cli'], // Python library, CLI, `readanydoc serve` HTTP API, MCP server (README, 2026-12-10)
  locality: 'hybrid', // cloud vision model by default; self-hosted OpenAI-compatible model optional, see header
  platforms: ['linux', 'mac'], // Python 3.12/3.13 package and Docker; install notes name brew and apt (README, 2026-12-10)
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'MCP'], // docs/concepts/models.md
  engine: 'library',
  license: 'Apache-2.0', // GitHub API + LICENSE, 2026-12-10
  price: 'free', // README: no paid tier; a hosted model provider bills per page
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // layout model and OCR run on CPU; a self-hosted vision model needs its own hardware
  stars: 12, // GitHub API 2026-12-12
  addedDate: '2026-12-10',
  status: 'listed',
  uses: ['build', 'docs', 'agent'],
  url: 'readanydoc.com',
  storeLinks: {
    web: 'https://readanydoc.com',
    github: 'https://github.com/arpitpatel25/ReadAnyDoc',
  },
  installEffort: 'one-command',
  installEvidence: 'README Install section: pip install "readanydoc[engine]" (Python 3.12/3.13); PyPI readanydoc 0.4.13; checked 2026-12-10',
  tagline: {
    en: 'Open-source Python parser that reads each page with a vision model you choose (cloud by default, or your own server) and returns Markdown, tables and typed fields with page positions',
    de: 'Quelloffener Python-Parser, der jede Seite mit einem Vision-Modell Ihrer Wahl liest (standardmäßig in der Cloud, alternativ auf eigenem Server) und Markdown, Tabellen und typisierte Felder mit Seitenpositionen liefert',
    fr: 'Analyseur Python open source qui lit chaque page avec le modèle de vision de votre choix (cloud par défaut, ou votre propre serveur) et renvoie Markdown, tableaux et champs typés avec leur position',
    es: 'Analizador Python de código abierto que lee cada página con el modelo de visión que elijas (en la nube por defecto, o en tu propio servidor) y devuelve Markdown, tablas y campos tipados con su posición',
    pt: 'Parser Python de código aberto que lê cada página com o modelo de visão que você escolher (nuvem por padrão, ou seu próprio servidor) e retorna Markdown, tabelas e campos tipados com a posição na página',
    ja: '各ページを任意の視覚モデル（標準はクラウド、自前サーバーも可）で読み取り、Markdown・表・型付き項目をページ上の位置付きで返すオープンソースのPythonパーサー',
    zh: '开源 Python 解析器，用你选择的视觉模型（默认云端，也可用自建服务器）读取每一页，返回带页面位置的 Markdown、表格和类型化字段',
    ar: 'محلل مستندات مفتوح المصدر بلغة Python يقرأ كل صفحة بنموذج رؤية تختاره (سحابي افتراضيًا أو على خادمك) ويعيد Markdown وجداول وحقولًا منظمة مع موضعها في الصفحة',
    ko: '각 페이지를 원하는 비전 모델(기본은 클라우드, 자체 서버도 가능)로 읽어 Markdown, 표, 타입이 지정된 필드를 페이지 위치와 함께 반환하는 오픈소스 Python 파서',
  },
  reviewSlug: 'readanydoc-review',
  pqReview: { date: '2026-12-12', version: 'v0.4.13', versionSourceUrl: 'https://github.com/arpitpatel25/ReadAnyDoc/releases/tag/v0.4.13' },
  mcpSupport: true,
  compare: { localLlm: true, ollama: true, mcp: true, inputFormats: 'PDF, scans, photos, Office', outputFormats: ['Markdown', 'JSON'], ocr: true, tableExtraction: true, boundingBoxes: true, languageBindings: 1 }, // README + docs, 2026-12-10
  founderReviewedDate: '2026-12-12', // owner instruction after the maker's (Arpit Patel) factual corrections of 2026-12-12
  lastVerifiedDate: '2026-12-12',
  lastUpstreamUpdate: '2026-12-12', // GitHub API: last push 2026-12-12; latest release v0.4.13 published 2026-12-06
  lastUpstreamUpdateSource: 'https://github.com/arpitpatel25/ReadAnyDoc',
}
