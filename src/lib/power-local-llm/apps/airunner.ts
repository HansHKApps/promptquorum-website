// Local AI App Directory — AI Runner (layer: headless local AI service; language, speech and image models behind an HTTP/WebSocket API).
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: airunner-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/Capsize-Games/airunner (README, services/ and native/ READMEs, RELICENSING.md, docs/art-providers.md,
// docs/mcp-image-generation.md, server.py CORS list, debian/control, GitHub API, releases v6.1.27-v6.1.29), airunner.art (HTML title + meta description only;
// the site renders client-side), capsize.online (home, privacy policy).
// Notes:
// - The Qt desktop interface (src/ client) was retired 2026-10-25 and the paid desktop storefront is retired (README, native/README): the repo is the headless service only.
//   The project site airunner.art describes a free, zero-account browser art studio that talks to a local AI Runner engine.
// - Licence history (RELICENSING.md): MIT 2023-24, Apache-2.0 part of 2025, GPL-3.0-only 2026-09..11, Apache-2.0 since 2026-11-28 (LICENSE = Apache-2.0).
// - Locality 'hybrid': local provider is the default (no network call for generation); an explicit provider "muse" sends the prompt to Meta's cloud API (docs/art-providers.md).
// - HQ: capsize.online privacy policy (2026-09-26) covers the website only and names no country; the Debian maintainer is "Capsize LLC <contact@capsizegames.com>".
//   An unpublished draft policy in the repo (release-planning, marked "not an effective notice", owner to confirm) says "a Colorado limited liability company".
//   Conflicting/unconfirmed -> hqCountry left UNSET, ask the owner.
// Last upstream update: 2026-12-18 (release v6.1.29 and last push to master) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'airunner',
  name: 'AI Runner',
  categories: ['inference-engines', 'image-generation'],
  interfaces: ['cli', 'web'],
  exposesApi: true, // HTTP/WebSocket API (README); art HTTP routes under /api/v1/art (docs/mcp-image-generation.md)
  locality: 'hybrid', // local runtimes by default; optional cloud art provider "muse" (Meta) per request
  platforms: ['linux', 'selfhosted'], // amd64 .deb in releases (Linux), Docker image ghcr.io/capsize-games/airunner/airunner:linux-headless
  worksWith: ['llama.cpp', 'whisper.cpp', 'MCP', 'Docker', 'Hugging Face'],
  engine: 'builtin', // runs its own llama.cpp / whisper.cpp sidecars and Python art pipelines
  license: 'Apache-2.0', // LICENSE; switched from GPL-3.0-only on 2026-11-28 (RELICENSING.md)
  price: 'free', // no paid tier in the README; the paid desktop storefront is retired
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README: no validated hardware matrix; Python 3.13.3+, CUDA 12.9 PyTorch stack pinned for Linux CUDA profile
  stars: 1322, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['serve', 'image', 'audio'],
  url: 'airunner.art',
  storeLinks: {
    web: 'https://airunner.art',
    github: 'https://github.com/Capsize-Games/airunner',
  },
  installEffort: 'installer',
  installOn: ['linux'],
  installEvidence: 'GitHub Releases v6.1.29 (2026-12-18) ships airunner_6.1.29-1_amd64.deb plus checksums; a Docker release compose file runs ghcr.io/capsize-games/airunner/airunner:linux-headless; the README lists no macOS or Windows build. Checked 2026-12-22.',
  compare: { nvidiaGpu: true, cpuInference: true, apiServer: true }, // README: Linux CUDA profile pins a CUDA 12.9 PyTorch stack; services README: AIRUNNER_LLAMA_BACKEND cpu option; README: HTTP/WebSocket API
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/Capsize-Games/airunner/releases/tag/v6.1.29',
  pqReview: { date: '2026-12-22', version: 'v6.1.29', versionSourceUrl: 'https://github.com/Capsize-Games/airunner/releases/tag/v6.1.29' },
  tagline: {
    en: 'Free Apache-2.0 headless service that runs language, speech and image models locally behind an HTTP and WebSocket API, with a Debian package and Docker image; the desktop interface is retired',
    de: 'Kostenloser Apache-2.0-Headless-Dienst, der Sprach-, Audio- und Bildmodelle lokal hinter einer HTTP- und WebSocket-API ausführt, mit Debian-Paket und Docker-Image; die Desktop-Oberfläche ist eingestellt',
    fr: 'Service gratuit sans interface sous Apache-2.0 qui exécute en local des modèles de langage, de voix et d’image derrière une API HTTP et WebSocket, avec paquet Debian et image Docker ; l’interface de bureau est retirée',
    ja: '言語・音声・画像モデルをローカルで動かし、HTTPとWebSocketのAPIで提供する無料のApache-2.0ヘッドレスサービス。DebianパッケージとDockerイメージがあり、デスクトップ画面は廃止',
    zh: '免费的 Apache-2.0 无界面服务，在本地运行语言、语音和图像模型，并通过 HTTP 和 WebSocket API 提供；提供 Debian 包和 Docker 镜像，桌面界面已停用',
    es: 'Servicio gratuito Apache-2.0 sin interfaz que ejecuta en local modelos de lenguaje, voz e imagen tras una API HTTP y WebSocket, con paquete Debian e imagen Docker; la interfaz de escritorio está retirada',
    pt: 'Serviço gratuito Apache-2.0 sem interface que executa localmente modelos de linguagem, voz e imagem por trás de uma API HTTP e WebSocket, com pacote Debian e imagem Docker; a interface de desktop foi aposentada',
    ar: 'خدمة مجانية بترخيص Apache-2.0 وبلا واجهة، تشغّل نماذج اللغة والصوت والصور محليًا خلف واجهة HTTP وWebSocket، مع حزمة Debian وصورة Docker؛ وقد أُوقفت واجهة سطح المكتب',
    ko: '언어·음성·이미지 모델을 로컬에서 실행하고 HTTP와 WebSocket API로 제공하는 무료 Apache-2.0 헤드리스 서비스. Debian 패키지와 Docker 이미지를 제공하며 데스크톱 화면은 폐기되었습니다',
  },
  reviewSlug: 'airunner-review',
  lastVerifiedDate: '2026-12-22',
}
