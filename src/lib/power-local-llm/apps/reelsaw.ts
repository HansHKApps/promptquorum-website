// Local AI App Directory — Reelsaw by osbytes (open-source video clipper: long video to captioned 9:16 clips; self-hosted with Docker or hosted)
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: reelsaw.com (home, pricing, privacy updated 2026-10-25, terms, releases), github.com/osbytes/reelsaw (README, docs/MODELS.md, docs/INSTALL.md,
// docs/CONFIG.md, docs/TROUBLESHOOTING.md, LICENSING.md, GitHub API: releases, commits, license).
// HQ: no flag. The privacy policy and terms name only "osbytes"; the storage region and governing-law lines are unfilled placeholders and no address or country is given.
// Locality 'hybrid': local Ollama + Speaches (faster-whisper) with no API key, or cloud model vendors; the hosted service uses Deepgram and Anthropic (via Vercel AI Gateway) per its privacy policy.
// Last upstream update: 2026-12-24 (release v0.60.9 and commits on main) -> NOT stale.
// No compare block: the AI video editing segment in compare-schema.ts does not list reelsaw by name.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'reelsaw',
  name: 'Reelsaw',
  categories: ['video-editing'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'Speaches', 'Docker', 'OpenAI', 'Anthropic', 'Groq', 'Claude Code', 'Cursor', 'n8n'],
  engine: 'external',
  license: 'AGPL-3.0', // LICENSE + LICENSING.md; ee/ folders (hosted billing) under the Reelsaw Enterprise License, not loaded unless REELSAW_EE=true
  price: 'freemium', // self-hosted free; hosted: free plan with watermark, Starter $12/month (reelsaw.com/pricing, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 36, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'agent'],
  url: 'reelsaw.com',
  storeLinks: {
    web: 'https://reelsaw.com',
    github: 'https://github.com/osbytes/reelsaw',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: the README and docs/INSTALL.md give a one-line installer (bash for macOS, Linux and WSL2; PowerShell for Windows) that needs Docker; the release asset reelsaw-0.60.9.zip holds the deploy folder; no desktop installer is offered',
  tagline: {
    en: 'Open-source video clipper that turns long videos into captioned vertical clips; self-host with Docker and local Ollama and Whisper models, or use the hosted service',
    de: 'Open-Source-Videoclipper, der lange Videos in Hochformat-Clips mit Untertiteln verwandelt; selbst hosten mit Docker, lokalem Ollama und Whisper oder als gehosteter Dienst',
    fr: "Outil open source qui transforme de longues vidéos en clips verticaux sous-titrés ; auto-hébergement avec Docker, Ollama et Whisper locaux, ou service hébergé",
    es: 'Creador de clips de código abierto que convierte vídeos largos en clips verticales con subtítulos; autoalojado con Docker, Ollama y Whisper locales, o como servicio alojado',
    pt: 'Gerador de clipes de código aberto que transforma vídeos longos em clipes verticais com legendas; auto-hospedado com Docker, Ollama e Whisper locais, ou como serviço hospedado',
    ja: '長い動画を字幕付きの縦型クリップに変えるオープンソースツール。DockerでローカルのOllamaとWhisperを使って自前運用するか、ホスト版を利用',
    zh: '把长视频剪成带字幕竖屏片段的开源工具；可用 Docker 搭配本地 Ollama 与 Whisper 自托管，也可使用托管服务',
    ar: 'أداة مفتوحة المصدر تحوّل الفيديو الطويل إلى مقاطع عمودية مترجمة؛ استضافة ذاتية عبر Docker مع Ollama وWhisper محليين أو خدمة مستضافة',
    ko: '긴 영상을 자막이 들어간 세로형 클립으로 바꾸는 오픈소스 도구. Docker와 로컬 Ollama·Whisper로 직접 호스팅하거나 호스팅 서비스 이용',
  },
  mcpSupport: true, // README: every feature is an MCP tool at /api/mcp
  reviewSlug: 'reelsaw-review',
  pqReview: { date: '2026-12-25', version: '0.60.9', versionSourceUrl: 'https://github.com/osbytes/reelsaw/releases/tag/v0.60.9' },
  verdict: 'Best for Docker-comfortable creators who want to cut clips from long videos on their own machine; the docs say a fully local run takes about as long as the video and small local models pick weaker moments.',
  compare: { captions: true, autoClips: true, mcp: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/osbytes/reelsaw/releases/tag/v0.60.9',
}
