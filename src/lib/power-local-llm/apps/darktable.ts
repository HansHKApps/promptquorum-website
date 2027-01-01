// Local AI App Directory — darktable (layer: RAW photo workflow with opt-in local AI tools)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against darktable.org (home, about, install, FAQ, contact), the GitHub repository
// darktable-org/darktable (GPL-3.0; homepage field = darktable.org), the 5.8.0 release notes, docs.darktable.org (AI pages),
// src/mcp/README.md + dt_bridge.c at release-5.8.0 and issue 23433 (open).
// HQ: community project, no privacy policy or impressum page on darktable.org -> no flag (not clear).
// Last upstream update: commit on master 2026-12-31 (release 5.8.0: 2026-12-21), read 2027-01-01 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'darktable',
  name: 'darktable',
  categories: ['editing-upscaling', 'photo-libraries'],
  interfaces: ['desktop'],
  locality: 'local', // manual: AI runs on the user's CPU/GPU, no cloud component, no telemetry; only model downloads/update checks
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin', // ONNX Runtime with downloadable task models
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // AI falls back to / can run on the CPU (manual); no RAM floor stated on the pages read
  stars: 13826,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'darktable.org',
  storeLinks: {
    web: 'https://www.darktable.org',
    github: 'https://github.com/darktable-org/darktable',
  },
  mcpSupport: true, // darktable-mcp server, new in 5.8.0
  installEffort: 'installer',
  installEvidence: 'darktable.org/install lists win64.exe and woa64.exe installers, arm64.dmg and x86_64/aarch64 AppImages for 5.8.0; checked 2026-12-25 (files not downloaded)',
  tagline: {
    en: 'Free RAW developer and photo organiser with opt-in local AI masks, denoise and upscaling, plus an MCP server in 5.8.0',
    de: 'Kostenloser RAW-Entwickler und Fotoverwalter mit zuschaltbarer lokaler KI für Masken, Entrauschen und Hochskalieren, plus MCP-Server ab 5.8.0',
    fr: 'Développeur RAW et gestionnaire de photos gratuit avec IA locale optionnelle (masques, débruitage, agrandissement) et serveur MCP depuis la 5.8.0',
    es: 'Revelador RAW y organizador de fotos gratuito con IA local opcional para máscaras, ruido y ampliación, y servidor MCP desde la 5.8.0',
    pt: 'Revelador RAW e organizador de fotos gratuito com IA local opcional para máscaras, ruído e ampliação, e servidor MCP desde a 5.8.0',
    ja: '無料のRAW現像・写真管理ソフト。任意のローカルAI（マスク、ノイズ除去、拡大）と5.8.0からのMCPサーバーを搭載',
    zh: '免费的 RAW 冲印与照片管理软件，可选本地 AI 蒙版、降噪和放大，5.8.0 起提供 MCP 服务器',
    ar: 'برنامج مجاني لمعالجة RAW وتنظيم الصور بذكاء محلي اختياري للأقنعة وإزالة التشويش والتكبير، مع خادم MCP منذ 5.8.0',
    ko: '선택형 로컬 AI 마스크·노이즈 제거·확대와 5.8.0부터 MCP 서버를 갖춘 무료 RAW 현상 및 사진 관리 프로그램',
  },
  reviewSlug: 'darktable-review',
  pqReview: { date: '2027-01-01', version: '5.8.0', versionSourceUrl: 'https://github.com/darktable-org/darktable/releases/tag/release-5.8.0' },
  // Photo-editing segment from the 5.6.0 and 5.8.0 release notes and the manual, read 2026-12-25 (missing key = not stated, never false).
  compare: { upscaling: true, denoise: true, batch: true },
  verdict: 'Best for photographers who want a free local RAW workflow with optional AI masks and denoise; keep a connected AI agent on copies while the export overwrite report (issue 23433) is open.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/darktable-org/darktable/commits/master',
}
