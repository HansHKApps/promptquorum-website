// Local AI App Directory — Mirli (formerly Soundbox), local speech, music and sound-effect studio
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// 2027-01-01 review refresh: latest release v0.11.1 (2026-12-29).
// Facts read 2026-12-25: mirli.app (/, /download, /press), GitHub README ("Mirli was formerly Soundbox, and the repository keeps that name"),
// docs/PRIVACY.md, docs/DESKTOP.md, releases API (v0.10.0, 2026-12-16). No privacy-policy or impressum page on mirli.app (404): no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mirli',
  name: 'Mirli',
  categories: ['text-to-speech', 'voice-cloning', 'music-audio'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'local', // desktop generation stays on the machine (docs/PRIVACY.md); hosted providers only if the user adds them
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['audio.cpp', 'Claude Code', 'Cursor'],
  engine: 'builtin',
  exposesApi: true,
  license: 'MIT (model weights carry their own licences)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // README: works without a dedicated GPU, slowly
  stars: 587, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'mirli.app',
  storeLinks: {
    web: 'https://mirli.app',
    github: 'https://github.com/mirli-ai/soundbox',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.10.0 assets Mirli_0.10.0_x64-setup.exe, _aarch64.dmg, _x64.dmg, _amd64.AppImage and .deb (GitHub releases, 2026-12-25)',
  tagline: {
    en: 'Local studio for speech, voice cloning, music and sound effects with open-weight models, plus an MCP server',
    de: 'Lokales Studio für Sprache, Stimmenklonen, Musik und Soundeffekte mit offenen Modellen und MCP-Server',
    fr: 'Studio local pour la parole, le clonage de voix, la musique et les bruitages avec des modèles ouverts et un serveur MCP',
    ja: 'オープンモデルで音声、声のクローン、音楽、効果音を作るローカルスタジオ。MCPサーバー付き',
    zh: '用开放模型制作语音、声音克隆、音乐和音效的本地工作室，附带 MCP 服务器',
    es: 'Estudio local de voz, clonación, música y efectos de sonido con modelos abiertos y servidor MCP',
    pt: 'Estúdio local de fala, clonagem de voz, música e efeitos sonoros com modelos abertos e servidor MCP',
    ar: 'استوديو محلي للكلام واستنساخ الصوت والموسيقى والمؤثرات بنماذج مفتوحة مع خادم MCP',
    ko: '오픈 모델로 음성, 음성 복제, 음악, 효과음을 만드는 로컬 스튜디오와 MCP 서버',
  },
  reviewSlug: 'mirli-review',
  pqReview: { version: '0.11.1', date: '2027-01-01', versionSourceUrl: 'https://github.com/mirli-ai/soundbox/releases' },
  // Comparison attributes from the README on 2026-12-25; a missing key = not stated there, never false.
  compare: { voiceCloning: true, streaming: true, cpuUsable: true, apiServer: true, desktopApp: true, musicGeneration: true },
  mcpSupport: true,
  verdict: 'Best for people who want one local app for voices, music and effects and will read each model licence before selling output; audio quality was not tested by PromptQuorum and CPU-only generation is slow.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/mirli-ai/soundbox/commits/main',
}
