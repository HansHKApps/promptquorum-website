// Local AI App Directory — Guaardvark (layer: images and video; self-hosted AI studio with local chat and RAG over your files, agents, coding swarm, MCP server and local video, image, music and voice generation)
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: guaardvark-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: guaardvark.com (home, /pricing/, /privacy/, /download/; the site footer names "Albenze, Inc."), github.com/guaardvark/guaardvark (README, LICENSE MIT, SECURITY.md, TRADEMARK.md,
// INSTALL.md, VERSION 3.11.0, GitHub API: not archived, created 2026-03-11, last push 2026-12-23, releases v3.8.0 to v3.11.0 between 2026-12-01 and 2026-12-22, 17 contributors),
// the Google Play listing id com.guaardvark.mobile (named by the README).
// Notes:
// - Official-site check: the README names guaardvark.com as the homepage, the GitHub repo sets homepage guaardvark.com, and the site links to github.com/guaardvark/guaardvark. The repo is the only app repo.
// - Local/cloud (maker statements, attributed in the review): README "Everything runs locally, on your own GPU ... No cloud API keys, no per-token or per-minute fees, nothing reported home"; every outbound path is
//   declared in egress.json and off until a setting or a person turns it on; privacy page: "Guaardvark runs on your computer" and "sends no usage or crash reports". Optional: an install counter (off until switched
//   on), web access (off by default), and "Uncle Claude", an optional second opinion that calls Anthropic's API only with a user-set ANTHROPIC_API_KEY. Label: local.
// - Licence: MIT (LICENSE file, GitHub API, README badge; site footer "Engine: MIT License"). The licence file names Dean Albenze; the site footer names Albenze, Inc.; the README says the MIT licence covers the
//   code, not the name (TRADEMARK.md). Price: free (pricing page: "costs $0, every feature included in the one release"; any future commercial services are separate, per the maker).
// - Platforms: Linux with an NVIDIA card is the primary target (curl install script); Windows 11 through WSL2 or Docker Desktop on an NVIDIA card; Apple Silicon supported with GPU features arriving through Metal
//   (partial, per INSTALL.md); AMD Radeon on Linux through the ROCm image. Docker documented. The Android app (Guaardvark Mobile, Google Play, free per the README) is a remote control: "The phone runs no models",
//   so 'android' is NOT listed under platforms and the app is not a candidate for the Android roundup (step 4b: N/A).
// - Hardware (maker): README requirements table "CUDA GPU 8 GB+ VRAM, 16 GB recommended for video generation"; no GPU or no NVIDIA card runs chat and RAG, voice, the coding Swarm, the video editor and the MCP server
//   only; 16 GB card runs the whole studio except the two larger MiniMax H3 builds. Python 3.12, PostgreSQL, Redis, Node and Ollama are installed by ./start.sh.
// - HQ: no page read names a country (home, pricing, privacy, download; no imprint/terms page found; repo files name a person and a company without an address or governing law). hqCountry UNSET on purpose.
// Re-read 2027-01-01: release v3.12.3 (2026-12-30), last commit 2027-01-01.
// Earlier: last upstream update 2026-12-23 (last push to main, commit d97392b, 2026-12-23T22:52Z); latest release v3.11.0 published 2026-12-22 -> NOT stale (3-month rule). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'guaardvark',
  name: 'Guaardvark',
  categories: ['image-generation', 'video-generation', 'document-pdf-chat'],
  interfaces: ['web', 'cli'],
  exposesApi: true, // README: REST and Socket.IO API plus an MCP server with more than 50 tools
  locality: 'local', // maker: models, retrieval, agents and generators run on your own hardware; every outbound path is declared and off until switched on (optional install counter, web access, optional Anthropic-backed "Uncle Claude")
  platforms: ['linux', 'win', 'mac', 'selfhosted'], // Linux + NVIDIA primary; Windows 11 via WSL2 or Docker Desktop; Apple Silicon partial (Metal); Docker documented. Android app is a remote control, not listed
  worksWith: ['Ollama', 'ComfyUI', 'Wan 2.2', 'FLUX', 'LTX', 'Claude Code', 'Cursor', 'MCP clients'],
  engine: 'both', // runs chat models through Ollama and ships its own GPU services plus a ComfyUI integration for media generation
  license: 'MIT', // LICENSE file, GitHub API and site footer, 2026-12-24
  price: 'free', // pricing page read 2027-01-01: the MIT studio costs $0; packs and a later packaged Windows Studio are paid extras
  hardware: { ramGb: null, vramGb: 8, cpuOnly: false, variesByModel: true }, // maker: CUDA GPU 8 GB+ VRAM, 16 GB recommended for video; with no NVIDIA GPU only chat/RAG, voice, Swarm, video editor and MCP run
  stars: 429, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat', 'docs', 'image', 'audio', 'agent', 'serve'],
  url: 'guaardvark.com',
  storeLinks: {
    web: 'https://guaardvark.com',
    github: 'https://github.com/guaardvark/guaardvark',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.guaardvark.mobile',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README quick start: on Linux with an NVIDIA GPU run `curl -fsSL https://guaardvark.com/install.sh | bash`, which clones to ~/guaardvark and runs ./start.sh (installs everything on first run), then open http://localhost:5173; the README says to download and read install.sh first if preferred. Windows 11 needs WSL2 or Docker Desktop; macOS on Apple Silicon is partial; PyPI CLI and Docker images also exist. Checked 2026-12-24.',
  mcpSupport: true, // README: built-in MCP server (more than 50 tools) and an MCP client
  // Comparison attributes from the maker's README, verified 2026-12-24. Image and video segment: inpainting and outpainting, 15 local video models, plugin manager, REST/MCP API, low-VRAM mode for Wan and CogVideoX;
  // no node/graph editor of its own is stated (it hands off to ComfyUI). Document-chat segment: works with local Ollama models, PDF/DOCX/PPTX parsing, citations with page numbers, Docker documented, REST/MCP API;
  // no desktop app stated, so desktopApp is omitted (never false).
  compare: { inpainting: true, videoGeneration: true, extensions: true, lowVram: true, apiServer: true, localLlm: true, multiFormat: true, citations: true, dockerDeploy: true },
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/guaardvark/guaardvark/commits/main',
  pqReview: { date: '2027-01-01', version: '3.12.3', versionSourceUrl: 'https://github.com/guaardvark/guaardvark/releases/tag/v3.12.3' },
  tagline: {
    en: 'Free, MIT-licensed self-hosted AI studio that, according to the maker, runs chat with your files, screen and coding agents and local video, image, music and voice generation on your own GPU, with an MCP server',
    de: 'Kostenloses, selbst gehostetes KI-Studio unter MIT-Lizenz, das laut Entwickler Chat mit eigenen Dateien, Bildschirm- und Coding-Agenten sowie lokale Video-, Bild-, Musik- und Sprachgenerierung auf Ihrer eigenen GPU bietet, mit MCP-Server',
    fr: 'Studio d’IA auto-hébergé, gratuit et sous licence MIT, qui propose selon l’éditeur un chat avec vos fichiers, des agents d’écran et de code et une génération locale de vidéo, d’images, de musique et de voix sur votre propre GPU, avec un serveur MCP',
    ja: '開発元によれば、自分のファイルとのチャット、画面操作・コーディングエージェント、動画・画像・音楽・音声のローカル生成を自分のGPUで実行できる、MITライセンスの無料セルフホスト型AIスタジオ。MCPサーバー付き',
    zh: '免费的 MIT 许可自托管 AI 工作室，据开发者介绍，可在你自己的 GPU 上运行文件对话、屏幕与编程智能体以及本地视频、图像、音乐和语音生成，并带有 MCP 服务器',
    es: 'Estudio de IA autoalojado, gratuito y con licencia MIT que, según el desarrollador, ofrece chat con tus archivos, agentes de pantalla y de código y generación local de vídeo, imágenes, música y voz en tu propia GPU, con servidor MCP',
    pt: 'Estúdio de IA hospedado por você, gratuito e com licença MIT que, segundo o desenvolvedor, oferece chat com seus arquivos, agentes de tela e de código e geração local de vídeo, imagens, música e voz na sua própria GPU, com servidor MCP',
    ar: 'استوديو ذكاء اصطناعي مُستضاف ذاتيًا ومجاني بترخيص MIT يقدّم، بحسب المطوّر، الدردشة مع ملفاتك ووكلاء الشاشة والبرمجة وتوليد الفيديو والصور والموسيقى والصوت محليًا على وحدة GPU الخاصة بك، مع خادم MCP',
    ko: '개발자에 따르면 내 파일과의 채팅, 화면·코딩 에이전트, 영상·이미지·음악·음성 로컬 생성을 내 GPU에서 실행하는 MIT 라이선스의 무료 셀프 호스팅 AI 스튜디오로, MCP 서버를 포함합니다',
  },
  reviewSlug: 'guaardvark-review',
  verdict: 'Best for people with an NVIDIA graphics card (8 GB of video memory or more, 16 GB for the whole studio) who are comfortable with a Linux, WSL2 or Docker setup and want one free, MIT-licensed self-hosted app for chat with their files, agents and local video, image, music and voice generation, as the maker describes; limited by the hardware those features need, Linux as the primary target (Windows through WSL2 or Docker, Apple Silicon partial), a young project (repository created in March 2026) and privacy, speed and safety claims PromptQuorum could not verify.',
  lastVerifiedDate: '2026-12-24',
}
