// Local AI App Directory — Lumio by STRUEX UG: self-hosted photo and video gallery for photographers with optional local AI tagging (CLIP)
// (layer: self-hosted gallery server; the AI part is an optional extra worker that is off in the standard setup)
// Added 2026-12-25 in the app intake batch b21. No maker outreach — independent PromptQuorum entry; no founder badge; not hands-on tested.
// Facts verified 2026-12-25 against: lumio-app.de (home, impressum, datenschutz), the markusthiel/lumio README, docs/ML.md, docs/REQUIREMENTS.md,
// docs/SELFHOSTING.md and the GitHub release v1.2.0 (published 2026-12-22T17:12:44Z; repository created 2026-05-31; license FSL-1.1-ALv2, source-available).
// Last upstream update: 2026-12-22 (release v1.2.0) -> NOT stale (3-month rule).
// HQ: impressum and privacy policy name STRUEX UG (haftungsbeschränkt), Eberbach, Deutschland -> DE.
// Prices: free to self-host; Lumio Cloud (hosted, paid) was not read; no currency figures.
// Placed in photo-libraries only: the vision-ocr comparison segment does not list Lumio, so no compare block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lumio',
  name: 'Lumio',
  categories: ['photo-libraries'],
  interfaces: ['web'],
  locality: 'local', // ML.md: CLIP tagging runs on the user's own server, no external API; the model downloads once from Hugging Face
  platforms: ['linux', 'selfhosted'], // Docker Compose stack on Linux (amd64 or arm64, Raspberry Pi 5 listed); Docker Desktop on Apple Silicon Macs only for testing
  worksWith: ['Docker', 'PostgreSQL', 'Redis', 'S3-compatible storage', 'CLIP (open_clip)'],
  engine: 'builtin', // the optional ML worker bundles its own CLIP model
  license: 'FSL-1.1-ALv2 (source-available)', // each version converts to Apache-2.0 two years after release; competing hosted service not permitted
  price: 'free', // self-hosting costs only the server; Lumio Cloud is a separate paid service
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null }, // photos only 2 vCPU / 4 GB; video 8 GB; AI tagging adds +2 vCPU and +4 GB (REQUIREMENTS.md)
  stars: 94, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'lumio-app.de',
  hqCountry: 'DE',
  hqCountrySource: 'https://lumio-app.de/impressum/',
  storeLinks: {
    github: 'https://github.com/markusthiel/lumio',
    web: 'https://lumio-app.de',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: the README quick start is git clone, fill the .env file and docker compose up -d (first start 3 to 5 minutes); the AI worker needs the extra docker-compose.ml.yml file and downloads the CLIP model (about 150 MB) on first start (commands not run)',
  tagline: {
    en: 'Self-hosted photo and video gallery for photographers and studios, run with Docker Compose, with optional local AI tagging using the CLIP model on your own server',
    de: 'Selbst gehostete Foto- und Videogalerie für Fotografen und Studios per Docker Compose, mit optionaler lokaler KI-Verschlagwortung durch das CLIP-Modell auf dem eigenen Server',
    fr: 'Galerie photo et vidéo auto-hébergée pour photographes et studios, lancée avec Docker Compose, avec un étiquetage IA local optionnel par le modèle CLIP sur votre propre serveur',
    ja: '写真家とスタジオ向けのセルフホスト型の写真・動画ギャラリー。Docker Composeで動かし、自分のサーバー上のCLIPモデルによるローカルAIタグ付けを任意で追加できる',
    zh: '面向摄影师和工作室的自托管照片与视频图库，用 Docker Compose 运行，可选在自己的服务器上用 CLIP 模型做本地 AI 标签',
    es: 'Galería de fotos y vídeos autoalojada para fotógrafos y estudios, con Docker Compose y etiquetado opcional con IA local mediante el modelo CLIP en tu propio servidor',
    pt: 'Galeria de fotos e vídeos auto-hospedada para fotógrafos e estúdios, com Docker Compose e marcação opcional por IA local com o modelo CLIP no seu próprio servidor',
    ar: 'معرض صور وفيديو ذاتي الاستضافة للمصورين والاستوديوهات، يعمل عبر Docker Compose مع وسم اختياري بالذكاء الاصطناعي المحلي بنموذج CLIP على خادمك',
    ko: '사진가와 스튜디오를 위한 셀프 호스팅 사진·영상 갤러리로, Docker Compose로 실행하며 내 서버의 CLIP 모델로 로컬 AI 태깅을 선택적으로 쓸 수 있음',
  },
  reviewSlug: 'lumio-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.2.0',
    versionSourceUrl: 'https://github.com/markusthiel/lumio/releases/tag/v1.2.0',
  },
  verdict: 'Best for photographers and studios who can run Docker and want a self-hosted client-review gallery with optional local AI tagging; limited by an AI worker that adds about 4 GB RAM, a source-available license and a repository created in May 2026, with no hands-on testing by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // release v1.2.0 published 2026-12-22 (GitHub), read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/markusthiel/lumio/releases/tag/v1.2.0',
}
