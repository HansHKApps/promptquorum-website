// Local AI App Directory — Paperless-ngx (layer: self-hosted document management with OCR and optional local LLM features)
// Added 2026-12-25 from the owner's batch intake. No maker outreach; no founder-review badge; not hands-on tested. Review: paperless-ngx-review.
// Facts read 2026-12-25 from github.com/paperless-ngx/paperless-ngx (README, docs/index.md, docs/setup.md, docs/ai.md, docs/configuration.md, docs/migration-v3.md,
// Releases, security advisories, GitHub API: GPL-3.0). Official website docs.paperless-ngx.com answered an automated request with 403 (not retried); its content was read
// from the documentation source in the repository.
// Locality 'local': the app, OCR (Tesseract) and classifier run on your server; LLM features are off by default and can use Ollama. Remote OCR (Azure AI) and hosted OpenAI-compatible APIs are opt-in.
// HQ flag: NOT set. Community project; no company, privacy policy or imprint found.
// Last upstream update: 2026-12-24 (substantive commit on the default branch dev; release v3.6.3 published 2026-12-21) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'paperless-ngx',
  name: 'Paperless-ngx',
  categories: ['file-organization', 'ocr-document-parsing', 'local-search'],
  interfaces: ['web', 'cli'], // browser UI served by your server; management commands
  exposesApi: true, // documented REST API
  locality: 'local',
  platforms: ['linux', 'mac', 'selfhosted', 'web', 'rpi'], // setup guide: Docker (amd64, arm, arm64), macOS notes for the install script, Raspberry Pi
  worksWith: ['Docker', 'Ollama', 'Tesseract', 'Apache Tika', 'PostgreSQL'],
  engine: 'both', // built-in classifier; optional LLM via Ollama or an OpenAI-compatible API
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // setup guide: runs on Raspberry Pi; no RAM floor stated
  stars: 49683, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'serve'],
  url: 'docs.paperless-ngx.com',
  storeLinks: { web: 'https://docs.paperless-ngx.com', github: 'https://github.com/paperless-ngx/paperless-ngx' },
  installEffort: 'one-command',
  installOn: ['linux', 'mac'],
  installEvidence: 'docs/setup.md (read 2026-12-25): installation script run with one bash -c "$(curl ... install-paperless-ngx.sh)" command, asks questions and starts containers; Docker and Docker Compose required first, macOS also GNU sed and wget. No desktop installer; release v3.6.3 ships a .tar.xz only.',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/paperless-ngx/paperless-ngx/commits/dev',
  pqReview: { date: '2026-12-25', version: '3.6.3', versionSourceUrl: 'https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.6.3' },
  // Comparison attributes (document-parsing) from README / docs/index.md 2026-12-25; missing key = not stated, never false.
  compare: { inputFormats: 'PDF, images, plain text; Office and e-mail with Apache Tika', outputFormats: ['PDF/A'], ocr: true },
  verdict: 'Best for people who want their own searchable paper archive on a server they control and can run Docker; documents are stored without encryption and there is no desktop installer.',
  tagline: {
    en: 'Self-hosted document archive that OCRs scans, files them and can add local AI suggestions and chat through Ollama; documents are stored unencrypted',
    de: 'Selbst gehostetes Dokumentenarchiv mit OCR und Ablage, auf Wunsch mit lokalen KI-Vorschlägen und Chat über Ollama; Dokumente liegen unverschlüsselt',
    fr: 'Archive de documents auto-hébergée avec OCR et classement, suggestions et discussion par IA locale via Ollama en option ; documents stockés sans chiffrement',
    ja: 'スキャン文書をOCRして整理するセルフホスト型アーカイブ。OllamaでローカルAIの提案とチャットも可能。保存文書は暗号化されません',
    zh: '自托管文档档案库：对扫描件做 OCR 并归类，可通过 Ollama 使用本地 AI 建议和对话；文档以未加密方式存储',
    es: 'Archivo de documentos autoalojado con OCR y clasificación, y sugerencias y chat de IA local opcionales con Ollama; los documentos se guardan sin cifrar',
    pt: 'Arquivo de documentos auto-hospedado com OCR e organização, com sugestões e chat de IA local opcionais via Ollama; os documentos ficam sem criptografia',
    ar: 'أرشيف مستندات مستضاف ذاتيًا يطبّق OCR ويصنّف، مع اقتراحات ومحادثة اختيارية بذكاء اصطناعي محلي عبر Ollama؛ المستندات تُخزَّن بلا تشفير',
    ko: '스캔을 OCR로 읽어 정리하는 셀프 호스팅 문서 보관함. Ollama로 로컬 AI 제안과 채팅도 가능하며 문서는 암호화되지 않고 저장됩니다',
  },
  reviewSlug: 'paperless-ngx-review',
  lastVerifiedDate: '2026-12-25',
}
