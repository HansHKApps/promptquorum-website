// Local AI App Directory — claude-real-video (crv) by LeoAIdo (layer: video-to-frames/transcript tool for AI agents, CLI + MCP server)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from: github.com/HUANGCHIHHUNGLeo/claude-real-video (README, CHANGELOG, LICENSE, releases), leoaido.com/crv-pro,
// its terms page, leoaido.com/privacy and leoaido.com/operator.
// Last upstream update: release v2.1.0 (2026-12-13); later commits on 12-15 are documentation only -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'claude-real-video',
  name: 'claude-real-video',
  categories: ['mcp-servers-skills'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid', // extraction and transcription run locally; an MCP client or agent sends what it reads to its own model provider
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'MCP', 'Whisper'],
  engine: 'external',
  license: 'MIT', // the free core; the paid crv Pro add-on is proprietary
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 2472,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'leoaido.com/crv-pro',
  storeLinks: {
    web: 'https://leoaido.com/crv-pro',
    github: 'https://github.com/HUANGCHIHHUNGLeo/claude-real-video',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: install with pip (Python 3.10 or newer) and install ffmpeg separately; command-line tool and MCP server, no desktop installer; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Turns a video into scene-based frames and a timestamped transcript on your computer, for AI agents to read',
    de: 'Zerlegt ein Video auf Ihrem Rechner in szenenbasierte Einzelbilder und ein Transkript mit Zeitmarken für KI-Agenten',
    fr: 'Transforme une vidéo en images par scène et en transcription horodatée sur votre ordinateur, pour les agents IA',
    es: 'Convierte un vídeo en fotogramas por escena y una transcripción con tiempos en tu equipo, para agentes de IA',
    pt: 'Transforma um vídeo em quadros por cena e transcrição com marcação de tempo no seu computador, para agentes de IA',
    ja: '動画をシーン単位のフレームとタイムスタンプ付き文字起こしに手元で変換し、AIエージェントに読ませる',
    zh: '在本机把视频转成按场景抽取的画面和带时间戳的文字稿，供 AI 智能体读取',
    ar: 'يحوّل الفيديو على جهازك إلى لقطات حسب المشاهد ونص مؤقّت زمنياً ليقرأه وكلاء الذكاء الاصطناعي',
    ko: '영상을 내 컴퓨터에서 장면별 프레임과 타임스탬프 자막으로 바꿔 AI 에이전트가 읽게 하는 도구',
  },
  reviewSlug: 'claude-real-video-review',
  pqReview: { date: '2026-12-25', version: '2.1.0', versionSourceUrl: 'https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases' },
  hqCountry: 'TW',
  hqCountrySource: 'https://leoaido.com/operator',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { cliTool: true, mcpServer: true },
  lastUpstreamUpdate: '2026-12-13',
  lastUpstreamUpdateSource: 'https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases',
  verdict: 'Best for people who want an AI agent to work with what is in a video and are comfortable installing Python and ffmpeg; the free MIT core runs locally, but whatever the agent reads can reach its model provider.',
  lastVerifiedDate: '2026-12-25',
}
