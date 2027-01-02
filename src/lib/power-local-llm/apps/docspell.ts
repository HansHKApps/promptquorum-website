// Local AI App Directory — Docspell (layer: self-hosted document management with OCR and a local text-classification model; Documents & Research / File organization)
// Added 2026-12-23 from the owner's request (wave-2 documents batch, app 1 of 3). No maker outreach; no founder-review badge; not hands-on tested. Review: docspell-review.
// Facts read 2026-12-23 from docspell.org (home page source, docs: features, install quickstart/prerequisites/docker/Raspberry Pi/changelog, configure: file processing, registration,
// fulltext search, custom mapping; Android client page) and the GitHub repo + API + Releases (eikek/docspell: AGPL-3.0, v0.44.0 published 2026-12-12, last push 2026-12-12).
// Docspell is NOT an LLM app. Its "AI features" (the docs' own wording: "Docspell relies on the Stanford NLP Library for its AI features") are a text classifier trained on your own
//   documents plus Stanford CoreNLP named-entity recognition (models for German, English, French, Spanish) that suggest tags, correspondents and dates. OCR is Tesseract / OCRmyPDF.
//   Listed because all of it runs on the user's own server with no cloud model (same reasoning as Photonix, Immich and PhotoPrism).
// Locality 'local': REST server + joex (processing) run on your server; the docs name no cloud service for OCR or text analysis. Optional integrations (IMAP mailboxes, e-mail,
//   Matrix/Gotify notifications) contact the services you configure. PromptQuorum did not inspect the traffic.
// Install: README/docs quick start = clone the docspell/docker repo, change the secrets, `docker-compose up -d`, then register in the browser; also .deb/zip (needs Java 17 plus tesseract, ghostscript,
//   unoserver, ...), Nix, Helm -> 'terminal-setup'. Releases v0.44.0 ships docspell-restserver / docspell-joex .zip and .deb only (no desktop installer).
// Android: a separate upload-only client (APK from GitHub); it is not a chat/LLM app and not listed as a platform.
// HQ flag: NOT set. Single maintainer (meta author "Eike Kettner"); docspell.org has no privacy policy, imprint, terms or about page (they return 404), and the GitHub profile shows no location.
// Last upstream update: 2026-12-12 (release v0.44.0 and last push on master) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'docspell',
  name: 'Docspell',
  categories: ['file-organization', 'ocr-document-parsing', 'local-search'],
  interfaces: ['web', 'cli'], // browser UI served by your own server; `dsc` command-line tool for uploads and folder watching; a separate Android client only uploads
  exposesApi: true, // documented REST API (docs: Features)
  locality: 'local', // server, OCR and the Stanford NLP models run on your own machine; optional mail/notification integrations contact the services you configure
  platforms: ['linux', 'selfhosted', 'web', 'rpi'], // docs: Docker (also arm64/armv7 images, Raspberry Pi page), .deb and zip with a launch script, Nix, Helm; clients are browsers
  worksWith: ['Docker', 'PostgreSQL', 'Apache Solr', 'Tesseract', 'OCRmyPDF', 'LibreOffice', 'Stanford CoreNLP', 'OpenID Connect'], // docs: Features and Prerequisites
  engine: 'builtin', // the classifier and NLP models are trained and run inside the joex component
  license: 'AGPL-3.0', // GitHub API; docs and README: "AGPLv3 or later"
  price: 'free', // no paid tier or hosted edition found; donations via Liberapay and PayPal
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // docs/install/rpi: joex board "should provide 4G of RAM" with a database and Solr beside it; the classifier default "might require a heap of 1.4G" (file processing page)
  stars: 2364, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['docs', 'serve'],
  url: 'docspell.org',
  storeLinks: { web: 'https://docspell.org', github: 'https://github.com/eikek/docspell' },
  installEffort: 'terminal-setup',
  installEvidence: 'docspell.org/docs/install/docker and quickstart (read 2026-12-23): git clone github.com/docspell/docker, cd docker-compose, change the secrets in the compose file, docker-compose up -d, open http://localhost:7880 and sign up; the compose stack starts PostgreSQL, Solr, the REST server, joex and a folder-import container. GitHub Releases v0.44.0 assets: docspell-restserver and docspell-joex as .zip and .deb only (Java 17 and external tools required); no desktop installer.',
  lastUpstreamUpdate: '2026-12-30', // last push, GitHub API 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/eikek/docspell/commits/master',
  pqReview: { date: '2026-12-23', version: '0.44.0', versionSourceUrl: 'https://github.com/eikek/docspell/releases/tag/v0.44.0' },
  // Comparison attributes verified 2026-12-23 against docspell.org/docs/features (OCR with Tesseract; file types; conversion to PDF and searchable PDF/A; full-text search); a missing key = not stated, never false.
  compare: { inputFormats: 'PDF, Office, OpenDocument, RTF, images, HTML, text, zip, eml', outputFormats: ['PDF', 'PDF/A'], ocr: true, privateDocs: true },
  tagline: {
    en: 'Self-hosted document manager that OCRs scans and suggests tags and correspondents with a model trained on your own documents; runs on your server with Docker',
    de: 'Selbst gehostetes Dokumentenmanagement, das Scans per OCR erfasst und Tags und Korrespondenten mit einem auf Ihren eigenen Dokumenten trainierten Modell vorschlägt; läuft per Docker auf Ihrem Server',
    fr: 'Gestionnaire de documents auto-hébergé qui applique l’OCR aux numérisations et suggère étiquettes et correspondants avec un modèle entraîné sur vos propres documents ; tourne sur votre serveur avec Docker',
    ja: 'スキャン文書にOCRをかけ、自分の文書で学習したモデルがタグや取引先を提案する、セルフホスト型の文書管理。Dockerで自分のサーバーで動かします',
    zh: '自托管的文档管理系统，对扫描件做 OCR，并用基于你自己文档训练的模型建议标签和往来对象；通过 Docker 在你自己的服务器上运行',
    es: 'Gestor de documentos autoalojado que aplica OCR a los escaneos y sugiere etiquetas y corresponsales con un modelo entrenado con tus propios documentos; se ejecuta en tu servidor con Docker',
    pt: 'Gerenciador de documentos auto-hospedado que aplica OCR aos digitalizados e sugere tags e correspondentes com um modelo treinado nos seus próprios documentos; roda no seu servidor com Docker',
    ar: 'نظام إدارة مستندات مستضاف ذاتيًا يطبّق التعرف الضوئي على الحروف على الممسوحات ويقترح الوسوم والمراسلين بنموذج مُدرَّب على مستنداتك؛ يعمل على خادمك عبر Docker',
    ko: '스캔 문서에 OCR을 적용하고 내 문서로 학습한 모델이 태그와 거래처를 제안하는 셀프 호스팅 문서 관리 도구로, Docker로 내 서버에서 실행됩니다',
  },
  reviewSlug: 'docspell-review',
  lastVerifiedDate: '2026-12-23',
}
