// Local AI App Directory — Pictaria Server (layer: self-hosted companion server for the Immich photo library with insights, optional AI enrichment, best-shot curation and Smart Albums; Photos, Cameras & Home / Photo libraries + Vision)
// Added 2026-12-24. Facts read 2026-12-24 from github.com/pictaria-ai/pictaria-server (README, GitHub API, Releases v1.2.6, SECURITY.md, CHANGELOG, docs/ENRICH.md, docs/RECOMMENDED-MODELS.md, docs/GETTING-STARTED.md) and pictaria.ai (home, server, privacy, terms, support). Not hands-on tested by PromptQuorum.
// locality hybrid: the server itself runs only on your own hardware (privacy policy: no telemetry, no Pictaria-operated backend). AI enrichment is optional and OFF by default (docs/ENRICH.md); the provider is the operator's choice: local (Ollama, LM Studio, llama.cpp / OpenAI-compatible) or cloud (OpenAI, OpenRouter, Venice, Ollama Cloud, Claude). The maker's reference installation uses cloud models for Enrich (docs/RECOMMENDED-MODELS.md); DEFAULT_PROVIDER falls back to cloud_openai when nothing is saved.
// HQ US: the terms (https://pictaria.ai/terms) say Pictaria is made by AEDR Advisors LLC and are governed by the laws of the State of Wyoming; the privacy policy names the same LLC (doing business as Pictaria). No imprint page (404).
// Stale warning OFF: last push and release v1.2.6 both 2026-12-19.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pictaria-server',
  name: 'Pictaria Server',
  categories: ['photo-libraries', 'vision-ocr'],
  interfaces: ['web'], // private web dashboard on port 4080 served by the container
  locality: 'hybrid', // see header: server is self-hosted; AI provider (local or cloud) is the operator's choice, enrichment off by default
  platforms: ['selfhosted', 'linux', 'mac', 'web'], // README: Docker Compose (GHCR image linux/amd64 + linux/arm64) and bare Node.js with launchd (macOS) and systemd (Linux) service guides in docs/RUNNING.md; clients are browsers
  worksWith: ['Immich', 'Docker', 'Ollama', 'LM Studio', 'llama.cpp', 'OpenAI-compatible servers', 'Tailscale', 'Pictaria Frame'], // README + docs
  engine: 'external', // no bundled model: Enrich sends images to the Ollama / LM Studio / llama.cpp or cloud endpoint the operator configures
  license: 'AGPL-3.0-only', // LICENSE file and README (GitHub API: agpl-3.0)
  price: 'free', // README/site: free, no licence keys or feature gates; optional supporter key is a thank-you, not a purchase (terms)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs state no RAM/VRAM minimum for the server; AI hardware depends on the model the operator connects
  stars: 208, // GitHub API stargazers_count, read 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'pictaria.ai',
  storeLinks: { web: 'https://pictaria.ai/server', github: 'https://github.com/pictaria-ai/pictaria-server' },
  installEffort: 'terminal-setup',
  installEvidence: 'README Quick start and pictaria.ai/server checked 2026-12-24: download docker-compose.yml and .env.example for the chosen release, edit .env (IMMICH_BASE_URL, IMMICH_API_KEY, APP_PASSWORD), then docker compose pull and docker compose up -d; needs an existing Immich 2.0+ server and an API key. Releases v1.2.6 (2026-12-19) has no downloadable assets, only the GHCR container image (linux/amd64, linux/arm64); the bare-Node path is git clone plus npm start. No installer, no store listing for the server.',
  // Verified 2026-12-24 against docs/ENRICH.md and docs/RECOMMENDED-MODELS.md: the Curate AI referee needs multi-image input in one request. OCR is not claimed anywhere and no OpenAI-compatible API is served, so `ocr` and `apiServer` stay unset.
  compare: { multiImage: true },
  hqCountry: 'US',
  hqCountrySource: 'https://pictaria.ai/terms',
  lastUpstreamUpdate: '2026-12-19', // GitHub release v1.2.6 (2026-12-19T05:49Z) and last push to main (2026-12-19T05:59Z), read 2026-12-24
  lastUpstreamUpdateSource: 'https://github.com/pictaria-ai/pictaria-server',
  pqReview: { date: '2026-12-24', version: '1.2.6', versionSourceUrl: 'https://github.com/pictaria-ai/pictaria-server/releases' },
  tagline: {
    en: 'Self-hosted add-on for the Immich photo library with insights, best-shot curation and Smart Albums; optional AI tagging runs on a local or cloud model you choose',
    de: 'Selbst gehostete Erweiterung für die Fotobibliothek Immich mit Insights, Bestbild-Auswahl und Smart Albums; die optionale KI-Verschlagwortung läuft mit einem lokalen oder Cloud-Modell Ihrer Wahl',
    fr: 'Module auto-hébergé pour la photothèque Immich avec statistiques, tri des meilleures photos et Smart Albums ; l’étiquetage par IA facultatif utilise un modèle local ou cloud de votre choix',
    ja: 'Immich写真ライブラリ向けのセルフホスト型拡張。統計、ベストショット選別、スマートアルバムを提供し、任意のAIタグ付けは自分で選んだローカルまたはクラウドのモデルで動作します',
    zh: 'Immich 照片库的自托管扩展，提供统计、最佳照片筛选和智能相册；可选的 AI 打标签使用你自选的本地或云端模型',
    es: 'Complemento autoalojado para la fototeca Immich con estadísticas, selección de las mejores fotos y Smart Albums; el etiquetado con IA opcional usa un modelo local o en la nube que tú eliges',
    pt: 'Complemento auto-hospedado para a biblioteca de fotos Immich com estatísticas, seleção das melhores fotos e Smart Albums; a marcação por IA opcional usa um modelo local ou na nuvem à sua escolha',
    ar: 'إضافة مستضافة ذاتيًا لمكتبة الصور Immich مع إحصاءات واختيار أفضل الصور وألبومات ذكية؛ ويعمل الوسم الاختياري بالذكاء الاصطناعي بنموذج محلي أو سحابي تختاره',
    ko: 'Immich 사진 라이브러리용 셀프 호스팅 확장으로 통계, 베스트 샷 선별, 스마트 앨범을 제공하며, 선택형 AI 태깅은 직접 고른 로컬 또는 클라우드 모델로 실행됩니다',
  },
  reviewSlug: 'pictaria-server-review',
  verdict: 'Best for Immich users who run their own server and want library statistics, best-shot review and rule-based albums, with the option to keep AI on a local model; limited by its need for an existing Immich server, a LAN-only design with one shared password, local AI that you must set up yourself while the maker’s own model list names cloud models as its starting point, a repository created in August 2026, and no hands-on testing by PromptQuorum.',
  lastVerifiedDate: '2026-12-24',
}
