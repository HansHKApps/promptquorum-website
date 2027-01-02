// Local AI App Directory — LibrePhotos (layer: self-hosted photo manager with on-server face recognition, captions, semantic search and OCR; Images & Video / Vision & OCR + Local search)
// Added 2026-12-20. Facts read 2026-12-20 from github.com/LibrePhotos/librephotos (README, GitHub API, Releases v1.9.0) and docs.librephotos.com (download, Windows / Mac / Linux / single-container install pages, offline setup, error reporting, desktop privacy policy). Not hands-on tested by PromptQuorum.
// locality local: models (InsightFace, OpenCLIP, LFM2.5-VL, PP-OCRv6) run on your own computer or server through ONNX Runtime; the docs say photos are not uploaded. Optional/default outbound: first-run model downloads (Hugging Face, GitHub), map tiles from cdn.photoprism.app (default map style), optional online geocoding providers.
// HQ: no flag (not clear). Docs site has no privacy, imprint, terms, about or contact page for the server (404); the only privacy policy covers the separate LibrePhotos Viewer desktop app and names no country. Maintainer's GitHub profile shows a city, which is not a primary-source company statement and is not used.
// Stale warning OFF: last push 2026-12-31 (checked 2027-01-01), latest release 1.9.0 (2026-12-17).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'librephotos',
  name: 'LibrePhotos',
  categories: ['photo-libraries', 'vision-ocr', 'local-search'],
  interfaces: ['desktop', 'web'], // Windows and Mac programs open in their own window; Linux and Docker installs are used in a browser
  locality: 'local',
  platforms: ['win', 'mac', 'linux', 'web'], // Windows 10/11 64-bit, Mac with Apple chip (macOS 14+), Linux one-command install, Docker/Kubernetes/Unraid; clients are browsers (mobile app not released yet)
  worksWith: ['Docker', 'PostgreSQL', 'SQLite', 'OpenID Connect', 'Kubernetes', 'Unraid'],
  engine: 'builtin', // InsightFace, OpenCLIP, LFM2.5-VL and PP-OCRv6 run through the bundled ONNX Runtime; models download on first use
  license: 'MIT',
  price: 'free', // MIT, no paid edition found on the docs site or README; the maintainer takes voluntary sponsorship
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // README: minimum 4 GB RAM and 2 cores, 8 GB+ recommended ("strongly recommended" for the ML features); GPU optional in Docker
  stars: 8240, // GitHub API, 2026-12-20
  addedDate: '2026-12-20',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'docs.librephotos.com',
  storeLinks: { web: 'https://docs.librephotos.com', github: 'https://github.com/LibrePhotos/librephotos' },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'GitHub Releases 1.9.0 and docs.librephotos.com/download checked 2026-12-20: LibrePhotos-Setup.exe (Windows 10/11, no admin rights, installer not signed yet) and LibrePhotos-Server-macos-arm64.dmg (Apple silicon, macOS 14+) as drag-to-Applications installers. Linux is one pasted command (curl ... install-linux.sh | sh); Docker is a separate single-container route.',
  // Verified 2026-12-20 against the README (Machine Learning, API Documentation) and docs: text in photos is read by PP-OCRv6; Swagger/ReDoc API documented.
  compare: { ocr: true, apiServer: true },
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/LibrePhotos/librephotos',
  pqReview: { date: '2026-12-20', version: '1.9.0', versionSourceUrl: 'https://github.com/LibrePhotos/librephotos/releases' },
  tagline: {
    en: 'Self-hosted photo manager with face recognition, captions, semantic search and place names, running its AI models on your own computer or server',
    de: 'Selbst gehostete Fotoverwaltung mit Gesichtserkennung, Bildbeschreibungen, semantischer Suche und Ortsnamen; die KI-Modelle laufen auf Ihrem eigenen Rechner oder Server',
    fr: 'Gestionnaire de photos auto-hébergé avec reconnaissance faciale, légendes, recherche sémantique et noms de lieux ; les modèles d\'IA tournent sur votre propre ordinateur ou serveur',
    ja: '顔認識、キャプション、セマンティック検索、地名表示を備えた自己ホスト型の写真管理。AIモデルは自分のPCやサーバーで動作します',
    zh: '自托管照片管理工具，提供人脸识别、图片说明、语义搜索和地名显示，AI 模型在你自己的电脑或服务器上运行',
    es: 'Gestor de fotos autoalojado con reconocimiento facial, descripciones, búsqueda semántica y nombres de lugares; los modelos de IA se ejecutan en tu propio equipo o servidor',
    pt: 'Gerenciador de fotos auto-hospedado com reconhecimento facial, legendas, busca semântica e nomes de lugares; os modelos de IA rodam no seu próprio computador ou servidor',
    ar: 'مدير صور مستضاف ذاتيًا مع تعرّف على الوجوه ووصف للصور وبحث دلالي وأسماء أماكن، وتعمل نماذج الذكاء الاصطناعي على حاسوبك أو خادمك',
    ko: '얼굴 인식, 캡션, 시맨틱 검색, 장소 이름을 제공하는 셀프 호스팅 사진 관리 도구로, AI 모델이 내 컴퓨터나 서버에서 실행됩니다',
  },
  reviewSlug: 'librephotos-review',
  lastVerifiedDate: '2026-12-20',
}
