// Local AI App Directory — Document by ranuts (browser office editor, edit.chaxus.com).
// Added 2026-12-25. No maker outreach; no founder badge.
// Facts read 2026-12-25 from edit.chaxus.com (landing page and source, /help), the GitHub README, NOTICE, docs/reference.md,
// packages/agent-core/src/llm/webllm.ts (one on-device model, Qwen3 4B, 3431.59 MB), change note 2026-12-21 and release v0.0.10.
// The page source contains a Google Analytics tag (skipped with DNT/GPC and on localhost); /help names a Cloudflare beacon.
// No privacy-policy page or company name found, so no HQ flag. No hands-on testing.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ranuts-document',
  name: 'Document (ranuts)',
  categories: ['writing-email'],
  interfaces: ['web'],
  locality: 'hybrid', // editing runs in the browser; the optional AI uses an in-browser model, a localhost server or a cloud API you configure
  platforms: ['web', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'WebMCP'],
  engine: 'both', // WebLLM model in the browser, or an external local/cloud service
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // editing needs no GPU; the on-device model lists about 3.4 GB video memory
  stars: 2075, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'edit.chaxus.com',
  storeLinks: {
    web: 'https://edit.chaxus.com/',
    github: 'https://github.com/ranuts/document',
  },
  installEffort: 'hosted',
  installEvidence: 'edit.chaxus.com opens in the browser with no account; README also gives a one-line docker run for self-hosting (checked 2026-12-25)',
  tagline: {
    en: 'Browser editor for Word, Excel, PowerPoint and CSV files with PDF annotation and an optional assistant that can use a local model',
    de: 'Browser-Editor für Word-, Excel-, PowerPoint- und CSV-Dateien mit PDF-Kommentaren und optionalem Assistenten mit lokalem Modell',
    fr: 'Éditeur dans le navigateur pour Word, Excel, PowerPoint et CSV, avec annotation de PDF et assistant facultatif pouvant utiliser un modèle local',
    ja: 'Word・Excel・PowerPoint・CSVを編集でき、PDF注釈とローカルモデルも使える任意のアシスタントを備えたブラウザエディター',
    zh: '浏览器中编辑 Word、Excel、PowerPoint 和 CSV 文件，支持 PDF 批注，可选使用本地模型的助手',
    es: 'Editor en el navegador para Word, Excel, PowerPoint y CSV con anotación de PDF y un asistente opcional que puede usar un modelo local',
    pt: 'Editor no navegador para Word, Excel, PowerPoint e CSV, com anotação de PDF e assistente opcional que pode usar um modelo local',
    ar: 'محرّر في المتصفح لملفات Word وExcel وPowerPoint وCSV مع التعليق على PDF ومساعد اختياري يمكنه استخدام نموذج محلي',
    ko: 'Word, Excel, PowerPoint, CSV를 편집하고 PDF에 주석을 달며 로컬 모델도 쓸 수 있는 선택형 도우미를 갖춘 브라우저 편집기',
  },
  reviewSlug: 'ranuts-document-review',
  pqReview: { date: '2026-12-25', version: '0.0.10', versionSourceUrl: 'https://github.com/ranuts/document/releases/tag/v0.0.10' },
  compare: { documentEditor: true, summarize: true, ollama: true, customEndpoint: true },
  verdict: 'Best for quick office editing in a browser, ideally self-hosted, with an optional local assistant; limited by its early version, a beta AI feature, about 3.4 GB of GPU memory for the in-browser model and analytics scripts on the hosted site.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/ranuts/document/commits/main',
}
