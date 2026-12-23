// Local AI App Directory — TrailSnap (行影集) (layer: self-hosted AI photo album with a bundled local AI runtime and OpenAI-compatible model connections, Images & Video / Photo libraries)
// Added 2026-12-23 from the owner's request (wave 4, item 28-44 list). No maker outreach; no founder-review badge; not hands-on tested. Review: trailsnap-review.
// Facts read 2026-12-23 from trailsnap.cn (home, download, docs: install, desktop-ai-extension, settings/aisetting, data-safety, mobile-app), the GitHub repo and API
// (LC044/TrailSnap: AGPL-3.0, homepage trailsnap.cn, v0.22.5 published 2026-12-20, last commit 2026-12-23) and the README (zh + en).
// Name check: the App Store app "TrailSnap: Hike, Bike & Walk" is an unrelated GPS fitness app; this entry is the open-source album LC044/TrailSnap (行影集).
// locality 'local': the website says indexing, face recognition and maps run locally and photos are not copied or modified; data-safety page: with local models "inference data stays on
//   your devices and server"; with a third-party provider (OpenAI, a remote Ollama) what is sent depends on the feature. Model connections are OpenAI-compatible (Ollama shown as the example),
//   plus a preconfigured built-in connection (MiniCPM-V-4_6-Q4_K_M). engine 'both' = bundled runtime + external connections.
// Platforms: desktop installers for Windows x64 (.exe + portable zip), macOS Apple Silicon (.dmg), Linux x64 (.deb, .AppImage); Docker one-click scripts and compose; fnOS .fpk;
//   Android = client-only APK (asset TrailSnap-0.22.5-mobile-android-universal-debug.apk, needs a TrailSnap server); no iOS app (site: use the web app via "Add to Home Screen").
// Hardware: docs give no RAM/VRAM/disk figures; the AI runtime defaults to CPU, NVIDIA CUDA and Intel OpenVINO are optional on Windows x64 -> cpuOnly true, numbers unset.
// HQ: NO flag. The site has no privacy policy, terms, imprint, about page or company name; the footer only says "TrailSnap 行影集" and shows Chinese ICP / public-security filing numbers
//   (Shaanxi codes), which is not a stated address, registered office or governing law. GitHub account LC044 is an individual. Left unset per the owner rule.
// Last upstream update: 2026-12-23 (last commit on master; latest release v0.22.5 on 2026-12-20) -> NOT stale (3-month rule).
// compare (vision-ocr segment): ocr true <- website search "OCR text" and README "OCR识别". multiImage and apiServer omitted: not stated ("—", never "no").

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'trailsnap',
  name: 'TrailSnap',
  categories: ['photo-libraries', 'vision-ocr', 'local-search'],
  interfaces: ['desktop', 'web', 'mobile'], // desktop app plus a browser UI served by the TrailSnap server (Docker/NAS); Android is a client-only APK
  locality: 'local', // per the project: library, indexing and recognition run on your machine; connecting a cloud model service sends the needed photos/text to that provider
  platforms: ['mac', 'win', 'linux', 'selfhosted', 'web', 'android'], // download page + releases: Windows, macOS (Apple Silicon), Linux, Docker, fnOS NAS, Android client; no iOS app
  worksWith: ['Docker', 'PostgreSQL', 'Ollama', 'vLLM', 'MCP', 'Claude Code', 'OpenClaw', 'NVIDIA CUDA', 'Intel OpenVINO'], // README compose file (PostgreSQL/pgvector), docs aisetting + agent pages
  engine: 'both', // bundled AI runtime (faces, OCR, classification, semantic search, local LLM) plus OpenAI-compatible connections
  license: 'AGPL-3.0', // GitHub API + LICENSE; README badge
  price: 'free', // website: free and open source; no paid tier found
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // docs/desktop-ai-extension: CPU included by default, CUDA/OpenVINO optional; no RAM/VRAM/disk figures
  stars: 982, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['image', 'agent'],
  url: 'trailsnap.cn',
  storeLinks: { web: 'https://trailsnap.cn', github: 'https://github.com/LC044/TrailSnap' },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.22.5 (2026-12-20) ships TrailSnap-0.22.5-desktop-windows-x64-setup.exe, -desktop-windows-x64-portable.zip, -desktop-macos-arm64.dmg, -desktop-linux-x64.deb and -desktop-linux-x64.AppImage; trailsnap.cn/download and docs/guide/install list the same installers (Windows 10/11 x64, macOS Apple Silicon, Linux x64). checked 2026-12-23',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/LC044/TrailSnap',
  pqReview: { date: '2026-12-23', version: '0.22.5', versionSourceUrl: 'https://github.com/LC044/TrailSnap/releases/tag/v0.22.5' },
  compare: { ocr: true },
  tagline: {"en":"Self-hosted AI photo album with face, scene and OCR search and a trip map, installed from a desktop installer, Docker or a NAS package, with local AI models or your own model server","de":"Selbst gehostetes KI-Fotoalbum mit Gesichts-, Motiv- und OCR-Suche und Reisekarte, per Desktop-Installer, Docker oder NAS-Paket, mit lokalen KI-Modellen oder eigenem Modellserver","fr":"Album photo IA auto-hébergé avec recherche par visages, scènes et OCR et carte des voyages, installé via un installateur de bureau, Docker ou un paquet NAS, avec des modèles d’IA locaux ou votre propre serveur","ja":"顔・シーン・OCR検索と旅行マップを備えたセルフホスト型AIフォトアルバム。デスクトップ版・Docker・NASパッケージで導入し、ローカルAIモデルか自前のモデルサーバーで動作","zh":"自托管 AI 相册，支持人脸、场景和 OCR 搜索及旅行地图，可用桌面安装包、Docker 或 NAS 安装包部署，使用本地 AI 模型或自己的模型服务器","es":"Álbum de fotos con IA autoalojado con búsqueda por caras, escenas y OCR y mapa de viajes, instalado con instalador de escritorio, Docker o paquete NAS, con modelos de IA locales o tu propio servidor","pt":"Álbum de fotos com IA auto-hospedado com busca por rostos, cenas e OCR e mapa de viagens, instalado por instalador desktop, Docker ou pacote NAS, com modelos de IA locais ou seu próprio servidor","ar":"ألبوم صور ذاتي الاستضافة بالذكاء الاصطناعي مع بحث بالوجوه والمشاهد وOCR وخريطة رحلات، يُثبَّت بمثبّت لسطح المكتب أو Docker أو حزمة NAS، بنماذج ذكاء اصطناعي محلية أو خادم نماذج خاص بك","ko":"얼굴·장면·OCR 검색과 여행 지도를 갖춘 자체 호스팅 AI 사진 앨범. 데스크톱 설치 프로그램, Docker, NAS 패키지로 설치하며 로컬 AI 모델이나 자체 모델 서버를 사용"},
  reviewSlug: 'trailsnap-review',
  lastVerifiedDate: '2026-12-23',
}
