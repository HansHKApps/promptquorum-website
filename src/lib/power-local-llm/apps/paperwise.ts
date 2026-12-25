// Local AI App Directory — Paperwise (layer: self-hosted document archive with OCR and cited Q&A)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: paperwise-review.
// Facts read 2026-12-25 from paperwise.dev and its docs, and github.com/zellux/paperwise at v0.10.2 (README, compose file, parsing.py, llm_preferences.py, upload template).
// Licence: the website says MIT; the repository holds no LICENSE file for the app (GitHub reports no licence).
// Locality 'hybrid': the user assigns the model connection (OpenAI, Gemini or a custom OpenAI-compatible server such as Ollama); the OCR engine defaults to the model, Tesseract is optional.
// HQ flag: NOT set. paperwise.dev has no privacy policy or imprint (404); only the maintainer's GitHub profile gives a location.
// Last upstream update: 2026-11-27 (tag v0.10.2 and last push) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'paperwise',
  name: 'Paperwise',
  categories: ['document-pdf-chat', 'file-organization'],
  interfaces: ['web'],
  exposesApi: true, // README: Paperless-compatible API
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted', 'web'], // README: Docker Engine or Docker Desktop with Compose
  worksWith: ['Docker', 'Ollama', 'LM Studio', 'llama.cpp', 'OpenAI API', 'Gemini', 'Tesseract', 'PostgreSQL', 'Paperless Mobile'],
  engine: 'external',
  license: 'MIT (per website)', // no LICENSE file in the repository on 2026-12-25
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum published
  stars: 75, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'serve'],
  url: 'paperwise.dev',
  storeLinks: { web: 'https://paperwise.dev', github: 'https://github.com/zellux/paperwise' },
  installEffort: 'terminal-setup',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Checked 2026-12-25: README and paperwise.dev/docs/getting-started: create a docker-compose.yml, set a secret, docker compose up -d (API, worker, Redis, PostgreSQL), then add a model connection in the web UI. No GitHub release assets and no desktop installer.',
  lastUpstreamUpdate: '2026-11-27',
  lastUpstreamUpdateSource: 'https://github.com/zellux/paperwise/releases/tag/v0.10.2',
  pqReview: { date: '2026-12-25', version: '0.10.2', versionSourceUrl: 'https://github.com/zellux/paperwise/releases/tag/v0.10.2' },
  // Verified 2026-12-25 against README, docs and the upload template; a missing key = not stated, never false.
  compare: { localLlm: true, multiFormat: true, citations: true, dockerDeploy: true, apiServer: true },
  verdict: 'Best for Docker users who want cited answers over text-based PDFs and documents; limited by a three-page cap on local OCR in version 0.10.2 and by a missing LICENSE file.',
  tagline: {
    en: 'Self-hosted document archive that extracts, tags and answers questions with page citations, using a model you connect; runs with Docker',
    de: 'Selbst gehostetes Dokumentenarchiv, das Inhalte ausliest, verschlagwortet und Fragen mit Seitenangaben beantwortet, mit einem angebundenen Modell; läuft mit Docker',
    fr: 'Archive documentaire auto-hébergée qui extrait, étiquette et répond avec des citations de pages, avec le modèle de votre choix ; tourne avec Docker',
    es: 'Archivo documental autoalojado que extrae, etiqueta y responde citando páginas con el modelo que conectes; funciona con Docker',
    pt: 'Arquivo de documentos auto-hospedado que extrai, etiqueta e responde citando páginas com o modelo que você conectar; roda com Docker',
    ja: '文書を抽出・タグ付けし、接続したモデルでページを示して回答するセルフホスト型の書類保管庫。Dockerで動作します',
    zh: '自托管文档库，用你接入的模型提取内容、打标签并附页码回答问题；通过 Docker 运行',
    ar: 'أرشيف مستندات مستضاف ذاتيًا يستخرج البيانات ويوسمها ويجيب مع أرقام الصفحات بالنموذج الذي تربطه؛ يعمل عبر Docker',
    ko: '연결한 모델로 내용을 추출하고 태그를 달며 쪽 번호와 함께 답하는 셀프 호스팅 문서 보관함. Docker로 실행합니다',
  },
  reviewSlug: 'paperwise-review',
  lastVerifiedDate: '2026-12-25',
}
