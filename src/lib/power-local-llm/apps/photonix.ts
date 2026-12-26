// Local AI App Directory — Photonix (layer: self-hosted photo manager with on-server ML classifiers, Images & Video / Local search)
// Added 2026-12-22 from the owner's request (wave-1 media batch). No maker outreach; no founder-review badge; not hands-on tested. Review: photonix-review.
// Facts read 2026-12-22 from photonix.org (home, features, docs install and memory notes, privacy policy), the GitHub repo and API
// (photonixapp/photonix: AGPL-3.0, README, docker-compose example, MODELS_HOSTING.md, commit log) and Docker Hub (photonixapp/photonix tags).
// Photonix is NOT an LLM app: its "AI" is classifier models (face, object, style, colour, location) plus an optional local CLIP model for semantic search.
// Listed because the models run on the user's own server (same reasoning as Immich and PhotoPrism).
// Release state: the last tagged GitHub release is v0.24.0 (2021-11-18) and the Docker `latest` tag dates from the same day; development continues on master
//   (commits 2026-12-21 and 2026-12-20 "ML analysis improvements: ONNX, CLIP search, events") and on the `edge` Docker tag (updated 2026-12-21). The README says the
//   project "is currently in development and not feature complete for a version 1.0". The review states this plainly.
// The example docker-compose.yml on master pulls photonixapp/photonix:latest (pushed 2021-11-18, i.e. the v0.24.0 build), while the docs' memory table and the CLIP/ONNX
//   features describe newer code; the README says its measurements used the `edge` image. photonix-ml (optional sidecar) was pushed 2026-12-21. The review says this plainly.
// Mobile apps: photonix.org links an App Store id and a Google Play id, but both returned 404 on 2026-12-22 -> NOT listed as ios/android.
// HQ: privacy policy says "Photonix is a project of Epix Studios Limited, United Kingdom." -> GB.
// Last upstream update: 2026-12-21 (last commit on master) -> NOT stale (3-month rule); it is not a tagged release.
// No `compare` block: the vision-ocr segment attributes (ocr, multiImage, apiServer) are not stated for Photonix.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'photonix',
  name: 'Photonix',
  categories: ['photo-libraries', 'vision-ocr', 'local-search'],
  interfaces: ['web'], // browser UI served by your own server; the mobile apps linked on the website did not resolve on 2026-12-22
  locality: 'local', // library, classifiers and CLIP search run on your server; the server downloads model files and optional map tiles from external hosts (privacy policy)
  platforms: ['linux', 'selfhosted', 'web', 'rpi'], // docs: Docker on x86/amd64 and arm32/arm64 incl. Raspberry Pi; clients are browsers
  worksWith: ['Docker', 'PostgreSQL', 'Redis', 'Raspberry Pi'], // example docker-compose file and docs
  engine: 'builtin', // classifier models and the optional CLIP model run inside the Photonix containers (optional separate photonix-ml container)
  license: 'AGPL-3.0', // GitHub API + LICENSE
  price: 'free', // no paid tier found; donations via Patreon and GitHub Sponsors
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null, variesByModel: true }, // docs/installing (measured on the edge image per the README): about 1 GB with no classifiers, 4 GB with LOW_MEMORY=1 and object detection off, 5 GB with everything on and LOW_MEMORY=1, more than 6 GB by default
  stars: 1952, // GitHub API stargazers_count, read 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'photonix.org',
  hqCountry: 'GB',
  hqCountrySource: 'https://photonix.org/privacy-policy/',
  storeLinks: { web: 'https://photonix.org', github: 'https://github.com/photonixapp/photonix' },
  installEffort: 'terminal-setup',
  installEvidence: 'photonix.org/docs/installing checked 2026-12-22: install Docker and Docker Compose, mkdir photonix, curl the example docker-compose.yml, mkdir -p data/photos, run docker compose up -d, open http://localhost:8888 where a browser wizard creates the admin user and first library; extra users and libraries need command-line manage.py commands. No installer or hosted option found; mobile app links on the website returned 404.',
  compare: { privateDocs: true },
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/photonixapp/photonix',
  pqReview: { date: '2026-12-22', version: 'v0.24.0', versionSourceUrl: 'https://github.com/photonixapp/photonix/releases' },
  tagline: {
    en: 'Self-hosted photo manager whose face, object, style and CLIP search models run on your own server, installed with Docker Compose',
    de: 'Selbst gehosteter Fotomanager, dessen Modelle für Gesichter, Objekte, Stil und CLIP-Suche auf dem eigenen Server laufen, Installation per Docker Compose',
    fr: 'Gestionnaire de photos auto-hébergé dont les modèles de visages, d’objets, de style et de recherche CLIP tournent sur votre propre serveur, installé avec Docker Compose',
    ja: '顔・物体・スタイルの分類モデルとCLIP検索が自分のサーバー上で動く、セルフホスト型の写真管理ツール。Docker Composeでインストールします',
    zh: '自托管的照片管理器，人脸、物体、风格分类和 CLIP 搜索模型都在你自己的服务器上运行，通过 Docker Compose 安装',
    es: 'Gestor de fotos autoalojado cuyos modelos de caras, objetos, estilo y búsqueda CLIP se ejecutan en tu propio servidor; se instala con Docker Compose',
    pt: 'Gerenciador de fotos auto-hospedado cujos modelos de rostos, objetos, estilo e busca CLIP rodam no seu próprio servidor, instalado com Docker Compose',
    ar: 'مدير صور مستضاف ذاتيًا تعمل نماذجه للوجوه والأجسام والنمط وبحث CLIP على خادمك الخاص، ويُثبَّت عبر Docker Compose',
    ko: '얼굴·사물·스타일 분류와 CLIP 검색 모델이 내 서버에서 실행되는 셀프 호스팅 사진 관리 도구로, Docker Compose로 설치합니다',
  },
  reviewSlug: 'photonix-review',
  lastVerifiedDate: '2026-12-22',
}
