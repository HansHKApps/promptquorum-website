// Local AI App Directory — BaoCut (layer: agent-driven video editor with local speech and voice models; source-available)
// Added 2026-12-25 (batch intake, owner list). Not hands-on tested. Review: baocut-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: baocut.com (home, FAQ), github.com/jimliu/baocut (README, LICENSE, release v3.24.3 build 116, commits).
// Locality 'hybrid': speech, voice and image models can run locally; agent features need an external agent engine that sends what it reads to its provider.
// HQ: no privacy policy or impressum found -> hqCountry unset.
// Last upstream update: 2026-12-21 (commits); latest release 2026-12-20 -> not stale. Stars: GitHub API 2026-12-25.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'baocut',
  name: 'BaoCut',
  categories: ['video-editing', 'subtitles-dubbing', 'speech-to-text', 'text-to-speech'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['Claude Code', 'Codex CLI', 'Whisper', 'OpenAI-compatible endpoints'],
  engine: 'both',
  license: 'BaoCut Community License (source-available)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // README: Windows CPU, CUDA and Vulkan builds
  stars: 2018,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'baocut.com',
  storeLinks: {
    web: 'https://baocut.com',
    github: 'https://github.com/jimliu/baocut',
  },
  installEffort: 'installer',
  installEvidence: 'baocut.com and GitHub release v3.24.3 build 116: macOS Apple silicon DMG/ZIP (signed, notarised); Windows x64 setup.exe/ZIP in CPU, CUDA and Vulkan builds (unsigned). Checked 2026-12-25 (not downloaded).',
  compare: { speakerLabels: true, cpuUsable: true, voiceCloning: true, timeline: true, captions: true, voiceover: true, mcp: true },
  lastUpstreamUpdate: '2026-12-26', // GitHub API read 2026-12-26: release baocut-v3.24.4-build.117 published 2026-12-26T08:01Z; last commit on main 2026-12-26T08:22Z; baocut.com shows v3.24.4 build 117
  lastUpstreamUpdateSource: 'https://github.com/jimliu/baocut/releases/tag/baocut-v3.24.4-build.117',
  pqReview: { date: '2026-12-25', version: '3.24.3', versionSourceUrl: 'https://github.com/jimliu/baocut/releases/tag/baocut-v3.24.3-build.116' },
  tagline: {
    en: 'Video editor that AI agents operate, with local transcription and voices; the agent itself is external',
    de: 'Videoeditor für KI-Agenten mit lokaler Transkription und Stimmen; der Agent selbst kommt von außen',
    fr: 'Éditeur vidéo piloté par des agents IA, avec transcription et voix locales ; l’agent est externe',
    ja: 'AIエージェントが操作する動画エディター。文字起こしと音声はローカル対応、エージェントは外部',
    zh: '由 AI 智能体操作的视频编辑器，支持本地转写和语音；智能体本身为外部服务',
    es: 'Editor de vídeo que manejan agentes de IA, con transcripción y voces locales; el agente es externo',
    pt: 'Editor de vídeo operado por agentes de IA, com transcrição e vozes locais; o agente é externo',
    ar: 'محرر فيديو يشغّله وكلاء الذكاء الاصطناعي مع تفريغ وأصوات محلية، والوكيل نفسه خارجي',
    ko: 'AI 에이전트가 조작하는 영상 편집기. 받아쓰기와 음성은 로컬, 에이전트는 외부',
  },
  reviewSlug: 'baocut-review',
  lastVerifiedDate: '2026-12-25',
}
