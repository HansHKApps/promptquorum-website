// Local AI App Directory — SayIt / 说吧! (layer: open-source voice input, subtitles and meeting transcription)
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: sayit-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: henjicc.com/t/sayit/ (robots.txt allows all), github.com/henjicc/say-it (README, CHANGELOG, LICENSE, UI strings, release v2.2.12, issue 72).
// HQ unset: no privacy policy or impressum found on the product page or repository.
// Last upstream update: 2026-12-21 (release v2.2.12) -> stale warning OFF.
// Re-read 2027-01-01: README.en (requirements, install notes), release 2.2.12 unchanged, main branch commit 2026-12-29, product page privacy FAQ.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sayit',
  name: 'SayIt',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop'],
  locality: 'hybrid', // downloaded local models, or online providers the user configures
  platforms: ['mac', 'win'],
  worksWith: ['Qwen3-ASR', 'SenseVoice', 'Fun-ASR', 'OpenAI', 'Anthropic', 'Gemini', 'DeepSeek', 'Groq'],
  engine: 'both',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 687,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'henjicc.com/t/sayit',
  storeLinks: {
    web: 'https://henjicc.com/t/sayit/',
    github: 'https://github.com/henjicc/say-it',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v2.2.12 (2026-12-21) lists a Windows x64 setup .exe, a macOS arm64 .dmg and SHA256SUMS; local models are downloaded inside the app',
  reviewSlug: 'sayit-review',
  pqReview: {
    date: '2027-01-01',
    version: '2.2.12',
    versionSourceUrl: 'https://github.com/henjicc/say-it/releases/tag/v2.2.12',
  },
  compare: { realtime: true, cpuUsable: true },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-29',
  lastUpstreamUpdateSource: 'https://github.com/henjicc/say-it/commits/main',
  tagline: {
    en: 'Free open-source voice input, subtitles and meeting transcription with local speech models on Windows and Mac',
    de: 'Kostenlose quelloffene Spracheingabe, Untertitel und Protokolle mit lokalen Sprachmodellen für Windows und Mac',
    fr: 'Saisie vocale, sous-titres et transcription de réunions, gratuits et open source, avec modèles locaux sur Windows et Mac',
    es: 'Dictado, subtítulos y transcripción de reuniones gratis y de código abierto con modelos locales en Windows y Mac',
    pt: 'Ditado, legendas e transcrição de reuniões grátis e de código aberto com modelos locais no Windows e Mac',
    ja: 'ローカル音声モデルで音声入力、字幕、会議の文字起こしができるWindows・Mac向けの無料オープンソースアプリ',
    zh: '免费开源的语音输入、字幕和会议转录工具，支持本地语音模型，适用于 Windows 和 Mac',
    ar: 'إدخال صوتي وترجمات وتفريغ اجتماعات مجاني ومفتوح المصدر بنماذج صوت محلية على Windows وMac',
    ko: '로컬 음성 모델로 받아쓰기, 자막, 회의 전사를 지원하는 Windows·Mac용 무료 오픈소스 앱',
  },
  verdict: 'Best for people who want free offline dictation and subtitles on Windows or an Apple Silicon Mac; limited by a Mac build that is not notarized, hardware needs for local polishing, no privacy policy found and by PromptQuorum not having tested it.',
}
