// Local AI App Directory — WhisperX by Max Bain (layer: command-line and Python speech-to-text with word timestamps and speaker labels)
// Added 2026-12-25 (app intake; GitHub project without its own website, allowed by the owner). No maker outreach; no founder badge. No hands-on test.
// Sources (read 2026-12-25): github.com/m-bain/whisperX (README, pyproject.toml at v3.8.6 and main, commits), pypi.org/project/whisperx,
// pyannote-audio telemetry config.yaml + README (metrics_enabled: true by default; PYANNOTE_METRICS_ENABLED=0 disables),
// huggingface.co/pyannote/speaker-diarization-community-1 (gated, CC-BY-4.0).
// Version 3.8.6 = latest stable release (2026-05-25). Last upstream update: 2026-12-24 (commit on main) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'whisperx',
  name: 'WhisperX',
  categories: ['speech-to-text'],
  interfaces: ['cli', 'library'],
  locality: 'local', // models run on the computer; pyannote usage metrics (not audio) are sent during diarization unless disabled
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Whisper', 'faster-whisper', 'pyannote'],
  engine: 'builtin',
  license: 'BSD-2-Clause',
  price: 'free',
  hardware: { ramGb: null, vramGb: 8, cpuOnly: true }, // README: under 8 GB GPU memory for large-v2 (beam 5); CPU run with int8 documented
  stars: 27148,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'github.com/m-bain/whisperX',
  storeLinks: {
    github: 'https://github.com/m-bain/whisperX',
  },
  installEffort: 'one-command',
  installEvidence: 'README "Simple Installation": pip install whisperx (or uvx whisperx); GPU use additionally needs the CUDA 12.8 toolkit; checked 2026-12-25',
  installOn: ['mac', 'win', 'linux'],
  tagline: {
    en: 'Free BSD-licensed speech-to-text with word timestamps and speaker labels, run from the command line or Python',
    de: 'Kostenlose Spracherkennung (BSD) mit Wortzeiten und Sprecherlabels, per Kommandozeile oder Python',
    fr: 'Transcription gratuite sous licence BSD avec horodatage des mots et locuteurs, en terminal ou Python',
    es: 'Transcripción gratuita con licencia BSD, tiempos por palabra y hablantes, desde la terminal o Python',
    pt: 'Transcrição gratuita com licença BSD, tempo por palavra e falantes, pelo terminal ou Python',
    ja: '単語ごとの時刻と話者ラベルに対応する、コマンドライン・Python向けの無料BSDライセンス音声認識',
    zh: '免费 BSD 许可语音转文字，支持逐词时间戳和说话人标签，可用命令行或 Python',
    ar: 'تحويل مجاني للكلام إلى نص بترخيص BSD مع توقيت الكلمات وتمييز المتحدثين عبر الطرفية أو Python',
    ko: '단어별 시각과 화자 표시를 지원하는 무료 BSD 라이선스 음성 인식, 명령줄·Python용',
  },
  reviewSlug: 'whisperx-review',
  pqReview: { date: '2026-12-25', version: '3.8.6', versionSourceUrl: 'https://pypi.org/project/whisperx/3.8.6/' },
  compare: { speakerLabels: true, cpuUsable: true },
  verdict: 'Best for people who script transcription and need word timings or speaker labels on their own hardware; the diarization library has usage metrics on by default, needs a Hugging Face token, and its labels should be checked by hand.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/m-bain/whisperX/commits/main',
}
