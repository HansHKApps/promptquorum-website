// Local AI App Directory — Memo AI (layer: desktop transcription, subtitle and translation app with local speech models)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against memo.ac (home, /pricing, /download, /releases, /guide/start-here, /privacy, /terms) and
// github.com/Makememo/MemoAI (README, GitHub Releases; the repo holds releases, no source code and no licence file). Closed source.
// Operator: Pemo LLC. Neither memo.ac nor pemo.ai names a company country, so no HQ flag.
// Latest stable release: v1.9.2, 2026-12-24 (GitHub API, read 2027-01-01; no longer a prerelease). Stale warning: off.
// The website download page and release notes still listed 1.8.10 (2026-11-03) on 2026-12-25; the Intel Mac download there is 1.6.8.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'memo-ai',
  name: 'Memo AI',
  categories: ['speech-to-text', 'meeting-notes'],
  interfaces: ['desktop'],
  locality: 'hybrid', // transcription models run locally; built-in Google/Microsoft translation, optional cloud AI keys and link downloads use the network
  platforms: ['mac', 'win'],
  worksWith: ['Whisper', 'Parakeet', 'FunASR', 'Sherpa ONNX', 'CrispASR', 'Ollama', 'OpenAI API', 'DeepL'], // named in the release notes, guide and README
  engine: 'builtin',
  license: 'Closed source',
  price: 'freemium', // Memo Basic free; Pro yearly and Believer lifetime plans
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // download page: Windows 10+ with at least 8 GB memory
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'memo.ac',
  storeLinks: {
    web: 'https://memo.ac',
    github: 'https://github.com/Makememo/MemoAI',
  },
  installEffort: 'installer',
  installEvidence: 'memo.ac/download offers Windows x64, Apple Silicon and Intel Mac installers; GitHub release v1.9.1 (2026-12-15) ships Memo_1.9.1_win32_x64.exe and Memo_1.9.1_darwin_arm64.dmg; checked 2026-12-25 (the guide says a beta invitation code is needed)',
  tagline: {
    en: 'Windows and Mac app that transcribes audio, video and links with local speech models and makes translated subtitles and notes; free basic plan',
    de: 'App für Windows und Mac, die Audio, Video und Links mit lokalen Sprachmodellen transkribiert und übersetzte Untertitel und Notizen erstellt',
    fr: 'Application Windows et Mac qui transcrit audio, vidéo et liens avec des modèles vocaux locaux et crée des sous-titres traduits et des notes',
    ja: '音声・動画・リンクをローカルの音声モデルで文字起こしし、翻訳字幕やノートを作るWindows・Mac用アプリ。基本プランは無料',
    zh: '使用本地语音模型转写音频、视频和链接，并生成翻译字幕与笔记的 Windows 和 Mac 应用；基础版免费',
    es: 'App para Windows y Mac que transcribe audio, vídeo y enlaces con modelos de voz locales y crea subtítulos traducidos y notas',
    pt: 'App para Windows e Mac que transcreve áudio, vídeo e links com modelos de voz locais e cria legendas traduzidas e notas',
    ar: 'تطبيق لنظامي Windows وMac يفرّغ الصوت والفيديو والروابط بنماذج صوتية محلية وينشئ ترجمات نصية وملاحظات؛ خطة أساسية مجانية',
    ko: '로컬 음성 모델로 오디오, 영상, 링크를 받아쓰고 번역 자막과 노트를 만드는 Windows·Mac 앱. 기본 요금제 무료',
  },
  reviewSlug: 'memo-ai-review',
  // Comparison attributes from the home page and release notes, 2026-12-25; a missing key = not stated there, never false.
  compare: { languages: 90, realtime: true, speakerLabels: true },
  pqReview: {
    date: '2026-12-25',
    version: '1.9.1',
    versionSourceUrl: 'https://github.com/Makememo/MemoAI/releases/tag/v1.9.1',
  },
  verdict: 'Best for people who want to turn videos, podcasts and recordings into transcripts and translated subtitles with local speech models on Windows or Mac; limited by closed source, built-in free translation through online services, a beta label with an invitation code in the guide, and a website that trails the GitHub releases.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // GitHub release v1.9.2 (stable), read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/Makememo/MemoAI/releases/tag/v1.9.2',
}
