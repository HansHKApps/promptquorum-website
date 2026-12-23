// Local AI App Directory — Meme Search (layer: self-hosted image search that indexes pictures by what they show and say, using small local vision-language models)
// Added 2026-12-23 from the owner's request (wave-2 media batch). No maker outreach; no founder-review badge; not hands-on tested. Review: meme-search-review.
// Facts read 2026-12-23 from meme-search.neonwatty.com (home), the GitHub repo and API (meme-search/meme-search, formerly neonwatty/meme_search: Apache-2.0, README,
// CHANGELOG, docker-compose.yml, docs/search-api.md, VERSION 2.3.2), the GitHub Releases page (v2.3.2 published 2026-08-05) and the commit log.
// locality 'local': README says "By default, processing from image-to-text extraction, to vector embedding, to search is performed locally." An optional OpenAI-compatible vision API
//   (IMAGE_DESCRIPTION_PROVIDER=openai) sends the images chosen for description to that endpoint while embeddings, metadata and search stay local (README) -> stated plainly in the review.
// The web UI has no user authentication and binds to 127.0.0.1 by default; non-loopback exposure is documented as unsupported (README) -> stated in the review.
// HQ: NO flag. The site and README name one person (Jeremy Watt, neonwatty.com) and no company, address, privacy policy or imprint; neonwatty.com (home, about) names no country
//   or jurisdiction; there is no privacy policy or terms page on the project site or in the repo (checked 2026-12-23). Not clear -> hqCountry left unset, listed in the report.
// Last upstream update: 2026-10-19 (last commit on main, "connect project landing page to blog navigation"); latest release v2.3.2 on 2026-08-05. Dependabot branches were pushed
//   up to 2026-12-01 (GitHub pushed_at) but are not merged work and are not counted. -> NOT stale (3-month rule, 65 days).
// compare (vision-ocr segment): apiServer true <- README "Search API and local integrations": a documented, token-authenticated, read-only /api/v1 supported on loopback.
//   ocr and multiImage omitted: the README says it indexes memes "by their content and text" but only names text extraction for Moondream2, and says nothing on multiple images per prompt ("—", never "no").
// Mobile apps: none listed on the site or in the README.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'meme-search',
  name: 'Meme Search',
  categories: ['photo-libraries', 'local-search', 'vision-ocr'],
  interfaces: ['web'], // browser UI served by your own Docker stack; also a read-only Search API v1, a local CLI and an experimental unpacked Chromium popup (README)
  locality: 'local', // default: description generation, embeddings and search run in the local stack; optional OpenAI-compatible vision provider is opt-in (README)
  platforms: ['linux', 'selfhosted', 'web'], // README: Docker and Docker Compose; Linux notes (extra_hosts), Synology/Unraid/Portainer mentioned; clients are browsers
  worksWith: ['Docker', 'PostgreSQL', 'pgvector', 'Florence-2', 'SmolVLM', 'Moondream2', 'OpenAI-compatible API'], // README
  engine: 'builtin', // the bundled Python image_to_text_generator service runs the selected vision-language model (weights downloaded on first use)
  license: 'Apache-2.0', // GitHub API + LICENSE
  price: 'free', // no paid tier found; an optional external vision API is billed by its own provider
  hardware: { ramGb: 12, vramGb: null, cpuOnly: true, variesByModel: true }, // docker-compose.yml: generator memory limit 12GB, comment "roughly tested min memory for cpu usage"; GPU reservation is commented out (optional); Moondream2-INT8 cuts memory from ~5GB to ~1.5-2GB (README)
  stars: 788, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'meme-search.neonwatty.com',
  storeLinks: { web: 'https://meme-search.neonwatty.com', github: 'https://github.com/meme-search/meme-search' },
  installEffort: 'terminal-setup',
  installEvidence: 'README quick start checked 2026-12-23: install Docker and Docker Compose, git clone the repo, run "docker compose up", open http://localhost:3000; your own picture folders are added by editing volume mounts in docker-compose.yml for two services and registering the path in Settings. GitHub Releases (v2.3.2) carries no binary assets; no installer, desktop app, store listing or hosted option found.',
  lastUpstreamUpdate: '2026-10-19',
  lastUpstreamUpdateSource: 'https://github.com/meme-search/meme-search',
  pqReview: { date: '2026-12-23', version: '2.3.2', versionSourceUrl: 'https://github.com/meme-search/meme-search/releases/tag/v2.3.2' },
  compare: { apiServer: true },
  tagline: {
    en: 'Self-hosted, Apache-2.0 image search that indexes your memes by content and text with small local vision-language models, installed with Docker Compose',
    de: 'Selbst gehostete Bildsuche unter Apache-2.0, die Memes mit kleinen lokalen Bild-Sprach-Modellen nach Inhalt und Text indiziert, Installation per Docker Compose',
    fr: 'Recherche d’images auto-hébergée (Apache-2.0) qui indexe vos mèmes selon leur contenu et leur texte avec de petits modèles vision-langage locaux, installée avec Docker Compose',
    ja: 'ミームの内容と文字を小型のローカル画像言語モデルでインデックス化する、Apache-2.0のセルフホスト型画像検索。Docker Composeでインストールします',
    zh: '自托管的 Apache-2.0 图片搜索，用小型本地视觉语言模型按内容和文字为表情包建立索引，通过 Docker Compose 安装',
    es: 'Buscador de imágenes autoalojado (Apache-2.0) que indexa tus memes por contenido y texto con pequeños modelos de visión y lenguaje locales; se instala con Docker Compose',
    pt: 'Busca de imagens auto-hospedada (Apache-2.0) que indexa seus memes por conteúdo e texto com pequenos modelos locais de visão e linguagem, instalada com Docker Compose',
    ar: 'محرك بحث صور مستضاف ذاتيًا (Apache-2.0) يفهرس الميمات بمحتواها ونصها عبر نماذج رؤية ولغة محلية صغيرة، ويُثبَّت عبر Docker Compose',
    ko: '작은 로컬 비전-언어 모델로 밈을 내용과 글자 기준으로 색인하는 Apache-2.0 셀프 호스팅 이미지 검색, Docker Compose로 설치합니다',
  },
  reviewSlug: 'meme-search-review',
  lastVerifiedDate: '2026-12-23',
}
