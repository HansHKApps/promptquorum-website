// Local AI App Directory — Papyrus (layer: self-hosted document-to-Markdown API with optional OCR backend)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from docs.axelered.com/papyrus (forwards to docs2.axelered.com, page labelled v0.4), github.com/axelered/papyrus
// (README, docs/ocr.mdx, docs/security.mdx, docs/sizing.mdx, config.example.yml, release v0.8.0, commits) and axelered.com/legal/privacy and /legal/terms.
// LOCALITY = local: runs as the user's own Docker container; with no OCR backend no document leaves the server (docs/ocr.mdx). OCR through Mistral OCR sends pages to a third party, so the review says so.
// ENGINE = external: the OCR model (Qwen VL on vLLM/Ollama/OpenAI-compatible, or Mistral OCR) is connected by the operator; Papyrus ships none.
// HQ: SI. Privacy policy names Axelered D.o.o., Sežana, Slovenia; terms are governed by Slovenian law (courts of Koper). The company page also lists a Dubai office (Axelered FZ LLC) and names no headquarters; README licence names both entities.
// Compare: ocr, boundingBoxes and mcp left out on purpose (OCR needs an added backend; boxes only with Mistral; MCP not stated).
// Last upstream update: 2026-12-21 (release v0.8.0) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'papyrus',
  name: 'Papyrus',
  categories: ['ocr-document-parsing'],
  interfaces: ['library'],
  locality: 'local',
  platforms: ['linux', 'selfhosted'],
  worksWith: ['Docker', 'vLLM', 'Ollama'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs/sizing.mdx: about 1 GB idle at 4 worker processes; OCR model hardware depends on the model you connect
  stars: 107,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'docs.axelered.com/papyrus',
  storeLinks: {
    web: 'https://docs.axelered.com/papyrus',
    github: 'https://github.com/axelered/papyrus',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'Checked 2026-12-25: the README quickstart starts it with one docker run command from the ghcr.io/axelered/papyrus:latest image and an API key; OCR needs a backend you configure separately.',
  tagline: {
    en: 'Self-hosted Docker API that turns PDF, Office files, images and URLs into Markdown or chunks; scans need an OCR model you connect yourself',
    de: 'Selbst gehostete Docker-API, die PDF, Office-Dateien, Bilder und URLs in Markdown oder Textstücke umwandelt; für Scans binden Sie selbst ein OCR-Modell an',
    fr: 'API Docker auto-hébergée qui convertit PDF, fichiers Office, images et URL en Markdown ou en blocs ; pour les scans, vous branchez vous-même un modèle OCR',
    ja: 'PDF、Office文書、画像、URLをMarkdownやチャンクに変換する自己ホスト型のDocker API。スキャンの読み取りには自分でOCRモデルを接続',
    zh: '自托管的 Docker API，可把 PDF、Office 文件、图片和网址转换为 Markdown 或文本块；读取扫描件需自行接入 OCR 模型',
    es: 'API Docker autoalojada que convierte PDF, archivos Office, imágenes y URL en Markdown o fragmentos; para escaneos conectas tú mismo un modelo OCR',
    pt: 'API Docker auto-hospedada que converte PDF, arquivos Office, imagens e URLs em Markdown ou trechos; para digitalizações você conecta um modelo OCR',
    ar: 'واجهة Docker مستضافة ذاتياً تحوّل PDF وملفات Office والصور والروابط إلى Markdown أو مقاطع؛ وتحتاج الممسوحات إلى نموذج OCR تربطه بنفسك',
    ko: 'PDF, Office 파일, 이미지, URL을 Markdown이나 청크로 바꾸는 자체 호스팅 Docker API. 스캔 읽기에는 OCR 모델을 직접 연결',
  },
  reviewSlug: 'papyrus-review',
  pqReview: { date: '2026-12-25', version: '0.8.0', versionSourceUrl: 'https://github.com/axelered/papyrus/releases/tag/v0.8.0' },
  compare: { inputFormats: 'PDF, Word, PowerPoint, Excel, Outlook, HTML, EPUB, ZIP, images', outputFormats: ['Markdown', 'chunks'], tableExtraction: true, languageBindings: 2 },
  verdict: 'For developers who want one self-hosted service for reading many file types and can run or choose an OCR backend; scans are not read until you connect one.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/axelered/papyrus/releases/tag/v0.8.0',
}
