// Local AI App Directory — AudioToText by Carleslc (Whisper transcription notebook and Python script).
// Added 2026-12-25 at the operator's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against github.com/carleslc/AudioToText (README, audiototext.py, notebook, commit history, file list),
// carleslc.me/AudioToText and the maintainer's GitHub profile. The repository holds no LICENSE file and no releases or tags.
// Not found: licence, version number, privacy policy, imprint.
// Last upstream update: 2026-10-07 (commit "Run Whisper on the Apple Silicon GPU with MLX") -> no stale warning
// (the 90-day line is crossed 2027-01-05 if nothing newer lands).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'audiototext',
  name: 'AudioToText',
  categories: ['speech-to-text'],
  interfaces: ['cli'],
  locality: 'hybrid', // local CLI / Jupyter run with open-source Whisper models; the headline route is Google Colab (cloud GPU); OpenAI API and DeepL are optional cloud calls (README)
  platforms: ['mac', 'win', 'linux'], // README gives ffmpeg install commands for macOS, Windows, Ubuntu/Debian and Arch
  worksWith: ['Whisper', 'MLX', 'OpenAI API', 'DeepL'],
  engine: 'builtin', // the script loads Whisper (or MLX-converted Whisper) models itself
  license: 'Not stated', // public GitHub source, but no LICENSE file and no licence statement in the README (checked 2026-12-25)
  price: 'free', // script and notebook are free; OpenAI API and DeepL usage are billed by those vendors
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // README: CPU execution works but is much slower
  stars: 397, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'carleslc.me/AudioToText',
  storeLinks: {
    web: 'https://carleslc.me/AudioToText/',
    github: 'https://github.com/carleslc/AudioToText',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README "Local installation": clone or download audiototext.py, install Python and ffmpeg, run from a terminal; the script then pip-installs its dependencies. No installer and no releases; checked 2026-12-25',
  hqCountry: 'ES',
  hqCountrySource: 'https://github.com/carleslc', // maintainer's own GitHub profile states Barcelona; no privacy policy or imprint exists
  tagline: {
    en: 'Whisper transcription and translation as a Python script or notebook, run on your own computer or on Google Colab',
    de: 'Transkription und Übersetzung mit Whisper als Python-Skript oder Notebook, auf dem eigenen Rechner oder in Google Colab',
    fr: 'Transcription et traduction avec Whisper en script Python ou notebook, sur votre ordinateur ou sur Google Colab',
    es: 'Transcripción y traducción con Whisper como script de Python o notebook, en tu equipo o en Google Colab',
    pt: 'Transcrição e tradução com Whisper em script Python ou notebook, no seu computador ou no Google Colab',
    ja: 'Whisperによる文字起こしと翻訳を行うPythonスクリプト兼ノートブック。自分のPCでもGoogle Colabでも実行可能',
    zh: '用 Whisper 转写和翻译音频的 Python 脚本与笔记本，可在自己的电脑或 Google Colab 上运行',
    ar: 'تفريغ الصوت وترجمته بنموذج Whisper عبر سكربت Python أو دفتر، على حاسوبك أو على Google Colab',
    ko: 'Whisper로 음성을 받아쓰고 번역하는 Python 스크립트 겸 노트북. 내 PC나 Google Colab에서 실행',
  },
  reviewSlug: 'audiototext-review',
  // No pqReview: the repository publishes no releases, tags or version number (checked 2026-12-25).
  // A missing compare key = not stated by the project, never false (no speaker labels, live mode or API server is described).
  compare: { cpuUsable: true }, // README "Local installation": CPU execution is available
  verdict: 'Best for people comfortable with a terminal or a notebook who want a small free Whisper wrapper with subtitle output; limited by having no app window, no licence file, no releases and a script that runs pip on every start unless told not to. PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-07', // last substantive commit on master (GitHub API, read 2026-12-25)
  lastUpstreamUpdateSource: 'https://github.com/carleslc/AudioToText/commits/master',
}
