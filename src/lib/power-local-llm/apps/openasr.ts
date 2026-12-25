// Local AI App Directory — OpenASR: local speech-to-text (layer: desktop transcription and dictation app over an open engine)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge. Not hands-on tested by PromptQuorum.
// Sources read 2026-12-25: openasr.org (home, privacy, download, models, docs/desktop, docs/current-status; /terms 404),
// GitHub QuintinShaw/openasr (Apache-2.0, README, docs/FAQ.md, docs/KNOWN_LIMITATIONS.md, releases, commits, issues, model catalog).
// Desktop release desktop-v0.2.2 (2026-12-19), core v0.2.7 (2026-12-24), commits 2026-12-25 -> NOT stale.
// The desktop apps are closed source; only the engine, CLI and server are Apache-2.0.
// No impressum or terms; privacy page names no country -> no HQ flag (the Windows signer "Caelum Inc." states no country).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openasr',
  name: 'OpenASR',
  categories: ['speech-to-text', 'dictation'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true, // OpenAI-compatible /v1/audio/transcriptions
  locality: 'local', // optional online text refinement/translation sends recognized text; optional Remote Compute to a self-paired server
  platforms: ['mac', 'win', 'linux'], // linux: CLI and server only
  worksWith: ['Qwen3-ASR', 'Whisper', 'Parakeet', 'SenseVoice', 'OpenAI API', 'Docker'],
  engine: 'builtin',
  license: 'Apache-2.0 engine; desktop apps closed source (models carry their own licences)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 319, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'openasr.org',
  storeLinks: {
    github: 'https://github.com/QuintinShaw/openasr',
    web: 'https://openasr.org',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'GitHub Releases desktop-v0.2.2 (2026-12-19): OpenASR-Desktop-0.2.2-aarch64.dmg and x64-setup.exe; openasr.org/download says signed (macOS notarized); checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Speech-to-text for Mac and Windows that transcribes files, types dictation and captions live on your own computer, with an open-source engine',
    de: 'Spracherkennung für Mac und Windows: Dateien transkribieren, diktieren und Live-Untertitel auf dem eigenen Rechner, mit quelloffener Engine',
    fr: 'Reconnaissance vocale pour Mac et Windows : fichiers, dictée et sous-titres en direct sur votre ordinateur, avec un moteur libre',
    es: 'Voz a texto para Mac y Windows: archivos, dictado y subtítulos en directo en tu propio equipo, con motor de código abierto',
    pt: 'Voz para texto no Mac e Windows: arquivos, ditado e legendas ao vivo no seu computador, com motor de código aberto',
    ja: 'ファイル文字起こし、音声入力、リアルタイム字幕を手元で行うMac・Windows向け音声認識。エンジンはオープンソース',
    zh: '适用于 Mac 和 Windows 的语音转文字：在本机转写文件、听写和实时字幕，引擎开源',
    ar: 'تحويل الكلام إلى نص على Mac وWindows: ملفات وإملاء وترجمة حية على حاسوبك بمحرك مفتوح المصدر',
    ko: '파일 받아쓰기, 음성 입력, 실시간 자막을 본인 컴퓨터에서 처리하는 Mac·Windows용 음성 인식. 엔진은 오픈소스',
  },
  reviewSlug: 'openasr-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.2.2',
    versionSourceUrl: 'https://github.com/QuintinShaw/openasr/releases/tag/desktop-v0.2.2',
  },
  compare: { languages: 98, realtime: true, speakerLabels: true, cpuUsable: true, apiServer: true }, // languages: largest single model in the catalog (Whisper large-v3); README: live captions, speaker separation, CPU backend, local API
  verdict: 'Best for Mac and Windows users who want file transcription, dictation and captions in one local app; the desktop app is closed source, only the engine is open.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/QuintinShaw/openasr/commits/main',
}
