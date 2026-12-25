// Local AI App Directory — Pandrator by Lukasz Liniewicz (layer: audiobook, subtitle and voiceover workspace)
// Added 2026-12-25. Not hands-on tested; no maker outreach; no founder badge. Review: pandrator-review.
// Sources read 2026-12-25: github.com/lukaszliniewicz/Pandrator (README, privacy and installation docs, releases, commits),
// pandrator.liniewicz.eu.
// HQ: unset (no privacy policy or imprint on the website). Release v.0.20.7 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pandrator',
  name: 'Pandrator',
  categories: ['text-to-speech', 'voice-cloning', 'subtitles-dubbing', 'speech-to-text'],
  interfaces: ['web', 'desktop'],
  locality: 'local',
  platforms: ['win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'Claude Code'],
  engine: 'both',
  license: 'MIT', // app code; several speech models are non-commercial
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 667,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'pandrator.liniewicz.eu',
  storeLinks: {
    web: 'https://pandrator.liniewicz.eu/en',
    github: 'https://github.com/lukaszliniewicz/Pandrator',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v.0.20.7 (2026-12-25): PandratorManager-0.9.36 Windows .exe and Linux .AppImage; read 2026-12-25',
  exposesApi: true,
  mcpSupport: true,
  tagline: {
    en: 'MIT-licensed app for Windows and Linux that makes audiobooks, subtitles and voiceovers with local or connected speech models',
    de: 'MIT-App für Windows und Linux, die mit lokalen oder angebundenen Sprachmodellen Hörbücher, Untertitel und Voiceover erstellt',
    fr: 'Application sous MIT pour Windows et Linux qui crée livres audio, sous-titres et voix off avec des modèles vocaux locaux ou connectés',
    ja: 'ローカルまたは接続先の音声モデルでオーディオブック、字幕、吹き替えを作る、Windows・Linux向けのMITアプリ',
    zh: '用本地或外接语音模型制作有声书、字幕和配音的 Windows 与 Linux 应用，采用 MIT 许可',
    es: 'Aplicación MIT para Windows y Linux que crea audiolibros, subtítulos y locuciones con modelos de voz locales o conectados',
    pt: 'Aplicativo MIT para Windows e Linux que cria audiolivros, legendas e narrações com modelos de voz locais ou conectados',
    ar: 'تطبيق برخصة MIT لنظامي Windows وLinux ينتج الكتب الصوتية والترجمات والتعليق الصوتي بنماذج محلية أو متصلة',
    ko: '로컬 또는 연결한 음성 모델로 오디오북, 자막, 더빙을 만드는 Windows·Linux용 MIT 앱',
  },
  reviewSlug: 'pandrator-review',
  pqReview: { date: '2026-12-25', version: '0.20.7', versionSourceUrl: 'https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7' },
  compare: { voiceCloning: true, cpuUsable: true, apiServer: true },
  verdict: 'Best for Windows and Linux users who want to review each step of an audiobook or dubbing job and pick their own engines; limited by no macOS build, setup effort and non-commercial licences on some voice models.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/lukaszliniewicz/Pandrator/releases/tag/v.0.20.7',
}
