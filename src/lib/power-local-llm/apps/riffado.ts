// Local AI App Directory — Riffado (layer: self-hosted transcription companion for Plaud voice recorders; formerly OpenPlaud).
// Added 2026-12-25 from the owner's request (not hands-on tested). Review: riffado-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: github.com/riffado/riffado (README, LICENSE, CHANGELOG, releases, issues #373 and #377, content/docs, scripts/install.sh,
// src/lib/legal/constants.ts, src/app/(legal)) and riffado.com (home, for-professionals, changelog).
// Notes:
// - Local/cloud (maker statements): self-host with browser Whisper (Transformers.js), Ollama or LM Studio keeps transcription on the user's hardware;
//   recordings are pulled from Plaud's cloud; cloud providers (OpenAI, Groq, ElevenLabs etc.) and Hosted Pro (Mynah) are optional. Label hybrid.
// - compare: the README/site state none of the speech-to-text attributes without qualification (speaker labels only via ElevenLabs/OpenAI cloud models) -> omitted.
// - Hardware: no RAM/VRAM figure stated.
// - HQ: the hosted service is operated by PERIER sp. z o.o., Szczecin, Poland; terms governed by the laws of Poland (legal constants in the repo).
// - riffado.com/privacy answered 404 on 2026-12-25; the policy text was read from the repository.
// Last upstream update: 2026-11-24 (substantive commit on main; latest release v0.7.1 2026-11-21) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'riffado',
  name: 'Riffado',
  categories: ['speech-to-text', 'meeting-notes'],
  interfaces: ['web'],
  locality: 'hybrid', // recordings come from Plaud's cloud; transcription can run in the browser or on Ollama / LM Studio, or at a cloud provider
  platforms: ['selfhosted', 'web'], // Docker Compose self-host, plus the maker's hosted service
  worksWith: ['Whisper', 'Ollama', 'LM Studio', 'OpenAI API', 'ElevenLabs'],
  engine: 'both', // Whisper in the browser (Transformers.js) or any OpenAI-compatible / ElevenLabs provider
  license: 'AGPL-3.0',
  price: 'freemium', // self-host free; Hosted Pro is a paid subscription
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 482, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'riffado.com',
  storeLinks: {
    web: 'https://riffado.com',
    github: 'https://github.com/riffado/riffado',
  },
  installEffort: 'one-command',
  installEvidence: 'README Quick start: `curl -fsSL https://riffado.com/install.sh | sh` for Linux/macOS with Docker (or manual docker compose); a Plaud account is also needed. Checked 2026-12-25.',
  hqCountry: 'PL',
  hqCountrySource: 'https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts', // operator PERIER sp. z o.o., Szczecin; governing law Poland
  lastUpstreamUpdate: '2026-11-24',
  lastUpstreamUpdateSource: 'https://github.com/riffado/riffado/commits/main',
  pqReview: { date: '2026-12-25', version: '0.7.1', versionSourceUrl: 'https://github.com/riffado/riffado/releases/tag/v0.7.1' },
  tagline: {
    en: 'Open-source, self-hostable transcription companion for Plaud voice recorders, with browser Whisper, Ollama or cloud providers',
    de: 'Quelloffene, selbst hostbare Transkriptions-App für Plaud-Rekorder mit Whisper im Browser, Ollama oder Cloud-Anbietern',
    fr: 'Outil de transcription open source et auto-hébergeable pour enregistreurs Plaud : Whisper dans le navigateur, Ollama ou le cloud',
    es: 'Herramienta de transcripción de código abierto y autoalojable para grabadoras Plaud, con Whisper en el navegador, Ollama o la nube',
    pt: 'Ferramenta de transcrição open source e auto-hospedável para gravadores Plaud, com Whisper no navegador, Ollama ou nuvem',
    ja: 'Plaudレコーダー向けのオープンソース文字起こしツール。自己ホスト可能で、ブラウザのWhisper、Ollama、クラウドに対応',
    zh: '面向 Plaud 录音笔的开源转录工具，可自行托管，支持浏览器内 Whisper、Ollama 或云端服务',
    ar: 'أداة تفريغ صوتي مفتوحة المصدر وقابلة للاستضافة الذاتية لأجهزة تسجيل Plaud، مع Whisper في المتصفح أو Ollama أو مزودين سحابيين',
    ko: 'Plaud 녹음기용 오픈소스 전사 도구. 직접 호스팅할 수 있으며 브라우저 Whisper, Ollama, 클라우드를 지원',
  },
  reviewSlug: 'riffado-review',
  verdict: 'Best for owners of a Plaud Note, Note Pro or NotePin who want their transcripts on a server they control and can run Docker; limited to Plaud devices, dependent on Plaud’s cloud and unofficial for Plaud, with an open user report that Ollama rejects the Ogg audio and speaker labels only through cloud models.',
  lastVerifiedDate: '2026-12-25',
}
