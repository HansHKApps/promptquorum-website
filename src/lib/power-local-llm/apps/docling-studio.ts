// Local AI App Directory — Docling Studio
// Added 2026-12-25 (batch intake). No maker outreach, no founder badge. Not tested hands-on.
// Separate from the docling tile (the parsing library). Facts read 2026-12-25 from the README, docs (getting started, user guide, configuration, MCP server, troubleshooting), releases API and the Hugging Face demo /api/health.
// Latest release v0.7.6 published 2026-12-22 -> not stale. MIT. Website = the project docs site (scub-france.github.io/docling-Studio); the Hugging Face Space is a hosted demo.
// HQ: no privacy policy or impressum found, so no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'docling-studio',
  name: 'Docling Studio',
  categories: ['ocr-document-parsing'],
  interfaces: ['web'],
  exposesApi: true,
  mcpSupport: true,
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Docling', 'Ollama', 'Claude Code', 'Claude Desktop'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: {
    ramGb: 6,
    vramGb: null,
    cpuOnly: true,
  },
  stars: 287,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'build'],
  url: 'scub-france.github.io/docling-Studio',
  storeLinks: {
    web: 'https://scub-france.github.io/docling-Studio/',
    github: 'https://github.com/scub-france/Docling-Studio',
  },
  installEffort: 'one-command',
  installEvidence: 'README and Get started page (read 2026-12-25): one docker run command for ghcr.io/scub-france/docling-studio:latest-local; needs Docker with at least 6 GB of memory; no GPU needed; no release assets or installer',
  tagline: {
    en: 'Self-hosted web app that shows what Docling extracted from a PDF, box by box, and lets AI agents read and cite it over MCP',
    de: 'Selbst gehostete Web-App, die zeigt, was Docling aus einem PDF extrahiert hat, Box für Box, und KI-Agenten das Lesen und Zitieren über MCP ermöglicht',
    fr: 'Application web auto-hébergée qui montre ce que Docling a extrait d\'un PDF, bloc par bloc, et permet aux agents IA de le lire et de le citer via MCP',
    es: 'Aplicación web autoalojada que muestra lo que Docling extrajo de un PDF, bloque a bloque, y permite a agentes de IA leerlo y citarlo por MCP',
    pt: 'Aplicativo web auto-hospedado que mostra o que o Docling extraiu de um PDF, bloco a bloco, e deixa agentes de IA lerem e citarem via MCP',
    ja: 'DoclingがPDFから抽出した内容を領域ごとに表示し、AIエージェントがMCP経由で読んで引用できるセルフホスト型Webアプリ',
    zh: '自托管 Web 应用，逐框展示 Docling 从 PDF 提取的内容，并让 AI 智能体通过 MCP 阅读和引用',
    ar: 'تطبيق ويب ذاتي الاستضافة يعرض ما استخرجه Docling من ملف PDF عنصرًا عنصرًا، ويتيح لوكلاء الذكاء الاصطناعي قراءته والاستشهاد به عبر MCP',
    ko: 'Docling이 PDF에서 추출한 내용을 영역별로 보여 주고 AI 에이전트가 MCP로 읽고 인용할 수 있는 자체 호스팅 웹 앱',
  },
  reviewSlug: 'docling-studio-review',
  pqReview: {
    date: '2026-12-25',
    version: 'v0.7.6',
    versionSourceUrl: 'https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6',
  },
  compare: {
    inputFormats: 'PDF',
    outputFormats: ['Markdown', 'Docling JSON', 'DocLang'],
    ocr: true,
    tableExtraction: true,
    boundingBoxes: true,
    mcp: true,
  },
  verdict: 'Best for people who want to see and correct what Docling extracted from their PDFs before using it; needs Docker, imports PDFs only, hides the question feature by default, and serves MCP without authentication.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/scub-france/Docling-Studio/releases/tag/v0.7.6',
}
