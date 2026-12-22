// Local AI App Directory — MacParakeet (layer: Mac dictation, file/URL transcription and meeting recording with local speech models; free, GPL-3.0).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: macparakeet-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/moona3k/macparakeet (README, LICENSE, GitHub API, Releases v0.8.10 on 2026-10-14, commits),
// macparakeet.com (home, privacy policy, llms.txt).
// Notes:
// - Pasted shortlist said 788 stars: stale; the repo has 853 (GitHub API 2026-12-22). Licence GPL-3.0 (LICENSE file; GitHub API reports NOASSERTION).
// - Apple Silicon only, macOS 14.2 or later. Default engine Parakeet v3 (not for Korean/Japanese/Chinese); WhisperKit and Cohere Transcribe optional local engines.
// - Maker is an individual (LICENSE copyright: Daniel Moon); privacy policy has no country or company address -> HQ flag left unset.
// - Review does not repeat the project's own benchmark numbers or the website's "~2.5% error rate" claim.
// Last upstream update: 2026-11-02 (last substantive commit; later commits are screenshot/log uploads; release 0.8.10 on 2026-10-14) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'macparakeet',
  name: 'MacParakeet',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop'],
  locality: 'local', // speech recognition on the Mac; AI summaries/chat optional with the user's own provider (text only)
  platforms: ['mac'],
  worksWith: ['Ollama', 'LM Studio', 'Claude Code', 'Codex'],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'free', // no paid tier (macparakeet.com/llms.txt, 2026-12-22)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 853, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'macparakeet.com',
  storeLinks: {
    web: 'https://macparakeet.com',
    github: 'https://github.com/moona3k/macparakeet',
  },
  installEffort: 'installer',
  installEvidence: 'Notarized DMG from downloads.macparakeet.com (GitHub release 0.8.10 carries MacParakeet.dmg) or `brew install --cask macparakeet`; macOS 14.2+ on Apple Silicon. Checked 2026-12-22.',
  compare: { languages: 98, realtime: true, speakerLabels: true }, // macparakeet.com: 98 languages (via WhisperKit for CJK), live meeting transcript and dictation preview, speaker diarization
  lastUpstreamUpdate: '2026-11-02',
  lastUpstreamUpdateSource: 'https://github.com/moona3k/macparakeet/commits/main',
  pqReview: { date: '2026-12-22', version: '0.8.10', versionSourceUrl: 'https://github.com/moona3k/macparakeet/releases' },
  tagline: {
    en: 'Free GPL-3.0 Mac app for dictation, file and URL transcription and meeting recording with local speech models; Apple Silicon only',
    de: 'Kostenlose GPL-3.0-Mac-App für Diktat, Datei- und URL-Transkription und Meeting-Aufnahme mit lokalen Sprachmodellen; nur Apple Silicon',
    fr: 'Appli Mac gratuite GPL-3.0 pour la dictée, la transcription de fichiers et d’URL et l’enregistrement de réunions avec modèles vocaux locaux ; Apple Silicon uniquement',
    ja: 'ローカル音声モデルで音声入力、ファイル・URLの文字起こし、会議録音ができる無料のGPL-3.0 Macアプリ。Apple Silicon専用',
    zh: '免费的 GPL-3.0 Mac 应用，用本地语音模型做听写、文件与 URL 转写和会议录音；仅限 Apple 芯片',
    es: 'App gratuita GPL-3.0 para Mac de dictado, transcripción de archivos y URL y grabación de reuniones con modelos de voz locales; solo Apple Silicon',
    pt: 'App gratuito GPL-3.0 para Mac de ditado, transcrição de arquivos e URLs e gravação de reuniões com modelos de voz locais; somente Apple Silicon',
    ar: 'تطبيق ماك مجاني بترخيص GPL-3.0 للإملاء وتفريغ الملفات والروابط وتسجيل الاجتماعات بنماذج صوتية محلية؛ Apple Silicon فقط',
    ko: '로컬 음성 모델로 받아쓰기, 파일·URL 변환, 회의 녹음을 하는 무료 GPL-3.0 Mac 앱. Apple Silicon 전용',
  },
  reviewSlug: 'macparakeet-review',
  lastVerifiedDate: '2026-12-22',
}
