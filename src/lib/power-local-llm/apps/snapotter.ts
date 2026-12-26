// Local AI App Directory — SnapOtter (layer: self-hosted file toolkit for PDF, image, video and audio, with local AI tools)
// Added 2026-12-22 from the owner's request (wave-1 media batch). No maker outreach; no founder-review badge; not hands-on tested. Review: snapotter-review.
// Facts read 2026-12-22 from snapotter.com (home, privacy, terms), docs.snapotter.com (getting-started, deployment, api/ai, telemetry, llms.txt),
// the GitHub repo and API (snapotter-hq/snapotter: AGPL-3.0, v2.4.0 published 2026-12-03, last commit 2026-12-22) and the v2.4.0 release notes.
// locality 'local': files stay on the user's server and the AI models run locally after a one-time download (docs: "All models run locally - no internet required after
//   initial model download"). Anonymous product analytics (PostHog) and crash reports (Sentry) are ON by default and can be disabled (docs/guide/telemetry); no file content is sent per the docs.
// HQ: Chocolate Wafers General Trading Pte. Ltd., "registered in Singapore" (privacy policy and terms).
// Note: repo commits mention a desktop app, but the log says its downloads stay hidden until installers are published; the docs describe Docker only -> installEffort 'one-command'.
// Last upstream update: 2026-12-22 (last commit on main; latest release v2.4.0 on 2026-12-03) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'snapotter',
  name: 'SnapOtter',
  categories: ['editing-upscaling', 'ocr-document-parsing'],
  interfaces: ['web'], // browser UI served by your own server; the docs say it also works in mobile browsers and can be installed as an app over HTTPS
  locality: 'local',
  platforms: ['linux', 'mac', 'win', 'selfhosted', 'web', 'rpi'], // docs/deployment: Linux amd64 (CUDA), Linux arm64 incl. Raspberry Pi 4/5 (CPU only), macOS and Windows via Docker Desktop
  worksWith: ['Docker', 'PostgreSQL', 'Redis', 'NVIDIA CUDA', 'OIDC', 'FFmpeg'], // docs/deployment and website
  engine: 'builtin', // AI models (rembg/BiRefNet, RealESRGAN, GFPGAN, LaMa, Tesseract, RapidOCR, faster-whisper) are installed as bundles into /data/ai
  license: 'AGPL-3.0 (dual-licensed; commercial license available)', // README + LICENSE via GitHub API
  price: 'freemium', // open-source edition free ("Open Source (free forever)"); Enterprise edition with commercial license is custom-priced (snapotter.com)
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // docs/deployment: 2 GB RAM minimum for non-AI tools; recommended 4 GB (8 GB for HQ inpainting) for AI on CPU; NVIDIA GPU optional
  stars: 3120, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs', 'image', 'audio'],
  url: 'snapotter.com',
  hqCountry: 'SG',
  hqCountrySource: 'https://snapotter.com/privacy/',
  storeLinks: { web: 'https://snapotter.com', github: 'https://github.com/snapotter-hq/snapotter' },
  installEffort: 'one-command',
  installEvidence: 'README + docs.snapotter.com/guide/getting-started: install Docker Desktop, then one command "docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest". GitHub Releases v2.4.0 ships docker-compose.yml, docker-compose-gpu.yml and linux tar.gz archives only (no .dmg/.exe). checked 2026-12-22',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/snapotter-hq/snapotter',
  pqReview: { date: '2026-12-22', version: '2.4.0', versionSourceUrl: 'https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0' },
  // compare (document-parsing segment): ocr true <- repo description "Compress, convert, OCR, remove backgrounds and transcribe on your own server" and docs/api/ai (ocr, ocr-pdf: Tesseract, RapidOCR).
  // inputFormats, outputFormats, tableExtraction, boundingBoxes, languageBindings, mcp omitted: not stated in what was read ("—", never "no").
  compare: { ocr: true, upscaling: true, backgroundRemoval: true, faceTools: true, objectRemoval: true, batch: true },
  tagline: {"en":"Self-hosted toolkit of 200+ PDF, image, video and audio tools with local AI for OCR, background removal and transcription, installed with Docker","de":"Selbst gehosteter Werkzeugkasten mit über 200 PDF-, Bild-, Video- und Audiotools und lokaler KI für OCR, Hintergrundentfernung und Transkription, per Docker","fr":"Boîte à outils auto-hébergée de plus de 200 outils PDF, image, vidéo et audio, avec IA locale pour l’OCR, le détourage et la transcription, installée via Docker","ja":"PDF・画像・動画・音声の200以上のツールを備えたセルフホスト型ツール集。OCR・背景除去・文字起こしのローカルAIも搭載し、Dockerで導入","zh":"自托管工具集，含 200 多个 PDF、图片、视频和音频工具，带用于 OCR、抠图和转写的本地 AI，用 Docker 安装","es":"Conjunto autoalojado de más de 200 herramientas de PDF, imagen, vídeo y audio con IA local para OCR, quitar fondos y transcribir, instalado con Docker","pt":"Conjunto auto-hospedado com mais de 200 ferramentas de PDF, imagem, vídeo e áudio e IA local para OCR, remover fundo e transcrever, instalado com Docker","ar":"مجموعة ذاتية الاستضافة تضم أكثر من 200 أداة لملفات PDF والصور والفيديو والصوت، مع ذكاء اصطناعي محلي لـ OCR وإزالة الخلفية والتفريغ النصي، تُثبَّت عبر Docker","ko":"PDF·이미지·동영상·오디오 도구 200여 개와 OCR·배경 제거·받아쓰기용 로컬 AI를 갖춘 자체 호스팅 도구 모음, Docker로 설치"},
  reviewSlug: 'snapotter-review',
  lastVerifiedDate: '2026-12-22',
}
