// Local AI App Directory — Unstract (layer: document-to-structured-data platform "Unstract Document Studio"; self-hosted AGPL-3.0, plus Unstract Cloud and enterprise editions).
// Added 2026-12-23 from the owner's request (wave-4, app 2 of 3). Review: unstract-review. No maker outreach; no founder-review badge; not hands-on tested.
// Sources read 2026-12-23: github.com/Zipstack/unstract (README, LICENSE, GitHub API, Releases v0.207.0, commits, adapter folders under unstract/sdk1/.../adapters), unstract.com (home, /privacy-policy/, /terms-of-service/, /pricing/),
//   docs.unstract.com (setup accounts "what's needed", Ollama LLM adapter).
// Notes:
// - Locality 'hybrid': the platform runs on your own machine with Docker (README), and the README lists Ollama (local) among the LLM providers. Other LLM, embedding and text-extractor options are cloud APIs
//   (OpenAI, Anthropic, Bedrock, Gemini, LLMWhisperer, LlamaIndex Parse ...). The docs "what's needed" page uses OpenAI, an embedding model, Qdrant and LLMWhisperer for its walkthrough and says OCR is built into the text extractors.
//   The repo's Unstructured IO Community adapter has a default URL pointing to a container on the compose network (adapter JSON schema); which extractor works fully offline was not verified.
// - License: AGPL-3.0 (LICENSE + GitHub API). The README lists LLMChallenge, SSO, human-in-the-loop, compliance certifications etc. under "Cloud & Enterprise", i.e. not in the open-source edition.
// - Install: README quick start = git clone, cd unstract, ./run-platform.sh (Docker + Compose, 8 GB RAM minimum, Linux or macOS), then http://frontend.unstract.localhost -> 'terminal-setup'.
//   Latest release v0.207.0 has no downloadable assets. Windows is not listed as supported by the README.
// - Analytics: README section "A Note on Analytics": Document Studio integrates PostHog for minimal usage analytics, disabled with REACT_APP_ENABLE_POSTHOG=false in the frontend .env (developer statement; not verified).
// - HQ flag US: unstract.com/privacy-policy/ names "Zipstack Inc. d/b/a Unstract" at 23175 Eastbrook Avenue, Los Altos, California 94024 and says it mainly processes personal data in the United States; the terms are governed by Delaware law.
// Last upstream update: 2026-12-22 (newest commit on main; latest release v0.207.0 on 2026-12-14) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'unstract',
  name: 'Unstract',
  categories: ['ocr-document-parsing'],
  interfaces: ['web'],
  exposesApi: true, // API deployment: send a document over REST, get JSON back (README)
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'selfhosted'], // README: Linux or macOS (Intel or M-series), Docker Compose; Windows not listed
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic', 'Docker', 'PostgreSQL', 'Qdrant', 'LLMWhisperer', 'n8n', 'MCP'], // README connectors and adapters
  engine: 'external', // the platform bundles no model; LLM, embedding, vector DB and text-extractor adapters are chosen by the user
  license: 'AGPL-3.0', // LICENSE + GitHub API
  price: 'freemium', // open-source Document Studio free to self-host; Cloud and Enterprise paid, prices not shown on the homepage
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // README: 8 GB RAM minimum; model weights extra
  stars: 7519, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['docs', 'serve'],
  url: 'unstract.com',
  storeLinks: { web: 'https://unstract.com', github: 'https://github.com/Zipstack/unstract' },
  installEffort: 'terminal-setup',
  installEvidence: 'README quick start (read 2026-12-23): git clone https://github.com/Zipstack/unstract.git, cd unstract, ./run-platform.sh; needs Docker and Docker Compose, Git, 8 GB RAM, Linux or macOS; UI at http://frontend.unstract.localhost. Latest GitHub release v0.207.0 has no downloadable assets.',
  mcpSupport: true, // README: MCP Server feature
  compare: { inputFormats: 'PDF, Word, Excel, PowerPoint, images', outputFormats: ['JSON'], ocr: true, mcp: true }, // README read 2026-12-23 (Document File Formats, Key Features, Current State table)
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/Zipstack/unstract/commits/main',
  hqCountry: 'US',
  hqCountrySource: 'https://unstract.com/privacy-policy/',
  pqReview: { date: '2026-12-23', version: '0.207.0', versionSourceUrl: 'https://github.com/Zipstack/unstract/releases/tag/v0.207.0' },
  tagline: {
    en: 'Open-source platform that turns PDFs, scans and Office files into structured JSON with prompts; self-hosted with Docker, works with Ollama or cloud models',
    de: 'Open-Source-Plattform, die PDFs, Scans und Office-Dateien per Prompt in strukturiertes JSON umwandelt; selbst gehostet mit Docker, mit Ollama oder Cloud-Modellen',
    fr: 'Plateforme open source qui transforme PDF, scans et fichiers Office en JSON structuré à partir de prompts ; auto-hébergée avec Docker, avec Ollama ou des modèles cloud',
    ja: 'PDF、スキャン、Officeファイルをプロンプトで構造化JSONに変換するオープンソースのプラットフォーム。Dockerでセルフホストでき、Ollamaやクラウドモデルに対応',
    zh: '用提示词把 PDF、扫描件和 Office 文件转成结构化 JSON 的开源平台；可用 Docker 自托管，支持 Ollama 或云端模型',
    es: 'Plataforma de código abierto que convierte PDF, escaneos y archivos de Office en JSON estructurado mediante prompts; autoalojada con Docker, con Ollama o modelos en la nube',
    pt: 'Plataforma de código aberto que converte PDFs, digitalizações e arquivos do Office em JSON estruturado com prompts; auto-hospedada com Docker, com Ollama ou modelos na nuvem',
    ar: 'منصة مفتوحة المصدر تحوّل ملفات PDF والمستندات الممسوحة وملفات Office إلى JSON منظّم عبر التعليمات؛ تُستضاف ذاتيًا بواسطة Docker وتعمل مع Ollama أو نماذج سحابية',
    ko: '프롬프트로 PDF, 스캔 문서, Office 파일을 구조화된 JSON으로 바꾸는 오픈소스 플랫폼. Docker로 직접 호스팅하며 Ollama나 클라우드 모델과 함께 사용',
  },
  reviewSlug: 'unstract-review',
  lastVerifiedDate: '2026-12-23',
}
