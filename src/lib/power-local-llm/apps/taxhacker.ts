// Local AI App Directory — TaxHacker (layer: self-hosted receipt and invoice extraction with OCR, optionally with a local OpenAI-compatible model; Finance / OCR & document parsing)
// Added 2026-12-23 from the owner's request (wave-2 documents batch, app 2 of 3). No maker outreach; no founder-review badge; not hands-on tested. Review: taxhacker-review.
// Facts read 2026-12-23 from github.com/vas3k/TaxHacker (README, GitHub API: MIT, 6960 stars, not archived, release v0.8.5 on 2026-07-20, last push 2026-11-20; lib/llm-providers.ts has an
//   `openai_compatible` provider with the default base URL http://localhost:11434/v1) and taxhacker.app (/cloud, /docs/privacy_policy, /docs/ai, /docs/terms).
// Locality 'hybrid': the self-hosted version can use OpenAI, Google Gemini, Mistral or "your local LLM" through an OpenAI-compatible endpoint (Ollama, LM Studio, vLLM, LocalAI); the README says
//   "make sure that your local model is good in OCR tasks, results are not guaranteed". The cloud edition (EUR 10/month early-adopter plan) sends uploaded documents unredacted to OpenAI
//   (gpt-4o-mini, gpt-4.1-mini) and cannot disable AI, per its own AI Use Disclosure and privacy policy; it is hosted on Hetzner servers in Germany, files stored unencrypted (privacy policy).
// README status: "still in early development. Use at your own risk". Maker (vas3k) states it is not a substitute for a certified accountant or tax advisor (AI Use Disclosure).
// Install: README quick start = `curl -O .../docker-compose.yml` then `docker compose up` (app + PostgreSQL 17, port 7331); the AI provider key or local endpoint is entered in the app settings -> 'one-command'.
// HQ flag DE: terms (taxhacker.app/docs/terms) state German law and German courts; privacy policy says servers in Germany; footer "Made in Berlin".
// Last upstream update: 2026-11-20 (last push on main, 33 days before 2026-12-23; the last feature commit was 2026-09-21; release v0.8.5 on 2026-07-20) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'taxhacker',
  name: 'TaxHacker',
  categories: ['finance', 'ocr-document-parsing'],
  interfaces: ['web'], // browser UI served by your own instance (Next.js); no desktop or CLI client
  locality: 'hybrid', // self-hosted app, document analysis by an AI provider you choose: a cloud API or a local OpenAI-compatible endpoint; the cloud edition always uses OpenAI per its own disclosure
  platforms: ['selfhosted', 'web'], // README: Docker image and Docker Compose; hosted cloud edition at taxhacker.app
  worksWith: ['Docker', 'PostgreSQL', 'Ollama', 'LM Studio', 'vLLM', 'LocalAI', 'OpenAI API', 'Google Gemini', 'Mistral'], // README feature 3 and Deployment sections
  engine: 'external', // extraction runs through the configured LLM provider; no model is bundled
  license: 'MIT', // GitHub API and README badge
  price: 'freemium', // self-hosted free (MIT); the cloud edition is paid (EUR 10/month early-adopter plan on taxhacker.app/cloud); AI provider costs are separate
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirements stated; depends on the model you connect
  stars: 6960, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['docs', 'serve'],
  url: 'taxhacker.app',
  storeLinks: { web: 'https://taxhacker.app', github: 'https://github.com/vas3k/TaxHacker' },
  installEffort: 'one-command',
  installEvidence: 'github.com/vas3k/TaxHacker README (read 2026-12-23), Deployment and Self-hosting: `curl -O https://raw.githubusercontent.com/vas3k/TaxHacker/main/docker-compose.yml` then `docker compose up` starts the app and PostgreSQL 17 with automatic migrations on port 7331; the AI provider (cloud key or local OpenAI-compatible endpoint) is then entered in the app settings. Requires Docker; no desktop installer.',
  hqCountry: 'DE',
  hqCountrySource: 'https://taxhacker.app/docs/terms', // terms: governed by German law, German courts; privacy policy: servers in Germany (Hetzner); site footer "Made in Berlin"
  lastUpstreamUpdate: '2026-11-20',
  lastUpstreamUpdateSource: 'https://github.com/vas3k/TaxHacker/commits/main',
  pqReview: { date: '2026-12-23', version: '0.8.5', versionSourceUrl: 'https://github.com/vas3k/TaxHacker/releases/tag/v0.8.5' },
  // Comparison attributes verified 2026-12-23 against the README: receipts and invoice PDFs, photos, bank statements, letters; OCR through the connected AI model; no bounding boxes or table output stated, so those keys stay out.
  compare: { inputFormats: 'Receipt photos, invoice PDFs, bank statements', outputFormats: ['CSV'], ocr: true, ollama: true, dockerDeploy: true },
  tagline: {
    en: 'Self-hosted accounting app that reads receipt photos and invoice PDFs with an AI model you choose, including a local one, and files them in a searchable database; MIT licence',
    de: 'Selbst gehostete Buchhaltungs-App, die Belegfotos und Rechnungs-PDFs mit einem KI-Modell Ihrer Wahl liest, auch einem lokalen, und in einer durchsuchbaren Datenbank ablegt; MIT-Lizenz',
    fr: 'Application de comptabilité auto-hébergée qui lit photos de reçus et factures PDF avec un modèle d’IA de votre choix, y compris local, et les range dans une base consultable ; licence MIT',
    ja: 'レシート写真や請求書PDFを、ローカルモデルも選べるAIモデルで読み取り、検索できるデータベースに整理するセルフホスト型の会計アプリ。MITライセンス',
    zh: '自托管的记账应用，用你选择的 AI 模型（包括本地模型）读取收据照片和发票 PDF，并存入可搜索的数据库；MIT 许可',
    es: 'App de contabilidad autoalojada que lee fotos de recibos y facturas en PDF con un modelo de IA a tu elección, también local, y las guarda en una base de datos con búsqueda; licencia MIT',
    pt: 'App de contabilidade auto-hospedado que lê fotos de recibos e faturas em PDF com um modelo de IA à sua escolha, inclusive local, e as guarda em um banco de dados pesquisável; licença MIT',
    ar: 'تطبيق محاسبة مستضاف ذاتيًا يقرأ صور الإيصالات وفواتير PDF بنموذج ذكاء اصطناعي تختاره، بما في ذلك نموذج محلي، ويحفظها في قاعدة بيانات قابلة للبحث؛ ترخيص MIT',
    ko: '영수증 사진과 청구서 PDF를 로컬 모델을 포함해 직접 고른 AI 모델로 읽고 검색 가능한 데이터베이스에 정리하는 셀프 호스팅 회계 앱입니다. MIT 라이선스',
  },
  reviewSlug: 'taxhacker-review',
  lastVerifiedDate: '2026-12-23',
}
