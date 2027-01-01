// Local AI App Directory — Lingarr (layer: self-hosted subtitle translation service that can use a local model via Ollama/LocalAI or LibreTranslate, or cloud APIs)
// Added 2026-12-22 from the owner's request (wave-1 media batch). No maker outreach; no founder-review badge; not hands-on tested. Review: lingarr-review.
// Facts read 2026-12-22 from lingarr.com (home, getting-started installation and configuration, translation-services overview, AI services, machine translation, HTTP API),
// the GitHub repo and API (lingarr-translate/lingarr: LICENSE is AGPL-3.0, API licence field NOASSERTION, latest release 1.5.0 published 2026-11-20, default-branch commits up to 2026-12-05)
// and Docker Hub (lingarr/lingarr).
// locality 'hybrid': the translator is chosen per setup. Local path = LocalAI service (Ollama or any OpenAI-compatible endpoint, e.g. LOCAL_AI_ENDPOINT=http://ollama:11434/v1/chat/completions)
//   or a self-hosted LibreTranslate; cloud path = OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI (AI services) and DeepL, Google, Bing, Microsoft, Yandex (machine translation) which send subtitle text out.
//   Fallback order is configurable. Telemetry is opt-in (TELEMETRY_ENABLED defaults to false; at most one report every 7 days with a random installation id).
// No privacy policy, imprint or terms were found on lingarr.com (docs-only site) and the GitHub organisation shows no name or location -> hqCountry NOT set (not clear), reported to the owner.
// No `compare` block: no category-comparison segment covers translation / subtitles-dubbing.
// Last upstream update: 2026-12-05 (last commit on the default branch main, dependency bumps; last substantive code commit 2026-11-29; latest release 1.5.0 on 2026-11-20). GitHub pushed_at 2026-12-16
//   comes from other branches and is not used. -> NOT stale (3-month rule).
// Re-read 2027-01-01: release 1.5.0 unchanged; main branch latest commit 2026-12-25 (dependency bumps).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lingarr',
  name: 'Lingarr',
  categories: ['translation', 'subtitles-dubbing'],
  interfaces: ['web'], // web interface served by your own server, plus a REST API and a plugin API (docs: developers/http-api, plugins)
  locality: 'hybrid', // local models (Ollama/LocalAI, LibreTranslate) or cloud APIs, chosen per setup
  platforms: ['linux', 'mac', 'selfhosted', 'web', 'rpi'], // docs/installation: multi-arch Docker images, amd64 (Intel/AMD) and arm64 (Raspberry Pi, Apple Silicon)
  worksWith: ['Docker', 'Ollama', 'LocalAI', 'LibreTranslate', 'Radarr', 'Sonarr', 'MySQL/MariaDB', 'PostgreSQL', 'SQLite'], // installation, configuration and translation-services docs
  engine: 'external', // Lingarr runs no model itself; it calls a translation service you configure
  license: 'AGPL-3.0', // LICENSE file and README badge; GitHub API reports NOASSERTION
  price: 'free', // no paid tier found; cloud translation services you add bill you themselves
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs state no RAM or GPU requirement; it depends on the translator (e.g. an Ollama model) you connect
  stars: 936, // GitHub API stargazers_count, read 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs'],
  url: 'lingarr.com',
  storeLinks: { web: 'https://lingarr.com', github: 'https://github.com/lingarr-translate/lingarr' },
  installEffort: 'terminal-setup',
  installEvidence: 'lingarr.com/getting-started/installation checked 2026-12-22: Lingarr runs as a Docker container (ghcr.io/lingarr-translate/lingarr:latest or lingarr/lingarr:latest, amd64 and arm64); the documented setup is a Docker Compose file or a Docker CLI sequence with a MySQL/MariaDB database (PostgreSQL and SQLite supported), media volumes and port 9876. No installer or hosted option found.',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/lingarr-translate/lingarr',
  pqReview: { date: '2027-01-01', version: '1.5.0', versionSourceUrl: 'https://github.com/lingarr-translate/lingarr/releases' },
  tagline: {
    en: 'Self-hosted subtitle translation for Radarr and Sonarr libraries that can use a local Ollama model or LibreTranslate instead of cloud APIs, installed with Docker',
    de: 'Selbst gehostete Untertitelübersetzung für Radarr- und Sonarr-Bibliotheken, die statt Cloud-APIs ein lokales Ollama-Modell oder LibreTranslate nutzen kann, Installation per Docker',
    fr: 'Traduction de sous-titres auto-hébergée pour les bibliothèques Radarr et Sonarr, qui peut utiliser un modèle Ollama local ou LibreTranslate plutôt que des API cloud, installée avec Docker',
    ja: 'RadarrやSonarrのライブラリ向けのセルフホスト型字幕翻訳。クラウドAPIの代わりにローカルのOllamaモデルやLibreTranslateを使え、Dockerでインストールします',
    zh: '面向 Radarr 和 Sonarr 媒体库的自托管字幕翻译工具，可用本地 Ollama 模型或 LibreTranslate 代替云端 API，通过 Docker 安装',
    es: 'Traducción de subtítulos autoalojada para bibliotecas de Radarr y Sonarr que puede usar un modelo local de Ollama o LibreTranslate en lugar de APIs en la nube; se instala con Docker',
    pt: 'Tradução de legendas auto-hospedada para bibliotecas do Radarr e do Sonarr que pode usar um modelo local do Ollama ou o LibreTranslate em vez de APIs na nuvem, instalada com Docker',
    ar: 'ترجمة ترجمات نصية مستضافة ذاتيًا لمكتبات Radarr وSonarr، يمكنها استخدام نموذج Ollama محلي أو LibreTranslate بدلًا من واجهات السحابة، وتُثبَّت عبر Docker',
    ko: 'Radarr·Sonarr 라이브러리를 위한 셀프 호스팅 자막 번역 도구로, 클라우드 API 대신 로컬 Ollama 모델이나 LibreTranslate를 쓸 수 있으며 Docker로 설치합니다',
  },
  reviewSlug: 'lingarr-review',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { localEngine: true, subtitles: true, ollama: true, apiServer: true },
  lastVerifiedDate: '2027-01-01',
}
