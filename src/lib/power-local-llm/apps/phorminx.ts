// Local AI App Directory — Phorminx (layer: open-source Windows app for dictation, live meeting transcription and translation, searchable notes; speech models and Ollama models run on the user's PC per the maker).
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: phorminx-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: phorminx.net (home, /privacy, /download, /benchmarks; repo homepage field points here and the site links back to the repo), github.com/impossibleG/phorminx (README, LICENSE "Copyright (c) 2026 autoantohaki" MIT,
// GitHub API: created 2026-09-15, 116 stars, 7 releases v0.2.0 2026-10-17 to v0.2.10 2026-12-11, last push 2026-12-11), impossibleg.org (organisation page: no address or country).
// Notes:
// - Official website = https://phorminx.net. Repo = storeLinks.github. Org "Impossible G" (GitHub organisation, created 2026-09-14; public members include the licence holder autoantohaki).
// - Local/cloud (maker statements, attributed in the review): README "Speech recognition runs locally", "keeps audio in memory rather than saving recordings to disk"; website "Speech recognition, translation, the assistant, and your history work with local models.
//   Your audio and text stay on your PC unless you send them yourself"; privacy page "Audio is held in memory while it is transcribed and is not uploaded". Optional remote assistants (Claude Code / Codex AI link, "Your AI", HTTP Actions)
//   are opt-in and the README says they are "not a local-only privacy guarantee". Update checks daily by default, model downloads, optional feedback. Label local (opt-in remote extras), same pattern as Handy and Vibe.
// - Engines: Vosk (Instant, English only per the benchmarks page), Whisper (Accurate, optional Vulkan GPU), Ollama for formatting, translation and assistant (starter bundle installs Ollama and a small local model), local OCR (12.6 MB download).
// - Price/licence: "Free and open source" (website), MIT for the original source; third-party libraries, runtimes and models keep their own licences (README). Alpha software; installer not Authenticode-signed (SmartScreen may warn).
// - Platform: Windows 10 version 1809+ and Windows 11, x64 only; Windows-only installer so installOn is ['win'] = all platforms listed.
// - HQ: NOT clear. phorminx.net/privacy, /download, impossibleg.org name no company, address, country or governing law -> flag left unset. Report it.
// Last upstream update: 2026-12-11 (release v0.2.10 published 2026-12-11 16:56 UTC; last push to main 2026-12-11 16:56 UTC) -> NOT stale (3-month rule). Checked 2026-12-24.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'phorminx',
  name: 'Phorminx',
  categories: ['dictation', 'meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // maker: speech recognition, translation, assistant and history run with models on the PC; remote assistants, HTTP Actions, feedback, update checks and model downloads use the network and are described as opt-in or by purpose
  platforms: ['win'], // Windows 10 (1809 or later) and Windows 11, x64
  worksWith: ['Whisper', 'Vosk', 'Ollama', 'Claude Code', 'Codex'],
  engine: 'both', // own Vosk and Whisper recognition plus a separately installed Ollama (the setup installs it) for formatting, translation and assistant
  license: 'MIT (models carry their own licences)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; download page: several GB of disk for models; optional Vulkan GPU for accurate recognition
  stars: 116, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio'],
  url: 'phorminx.net',
  storeLinks: {
    web: 'https://phorminx.net',
    github: 'https://github.com/impossibleG/phorminx',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'GitHub release v0.2.10 (2026-12-11) checked 2026-12-24: Phorminx-0.2.10-x64-setup.exe asset (about 21 MB); phorminx.net/download offers a per-user installer (no administrator password), the alpha installer is not code-signed so SmartScreen may warn; the setup window then downloads speech models and Ollama with a small local model.',
  tagline: {
    en: 'Open-source Windows app for dictation, live meeting transcription and translation that, according to the maker, runs speech recognition and Ollama models on your PC; alpha',
    de: 'Quelloffene Windows-App für Diktat, Live-Meeting-Transkription und Übersetzung, die laut Hersteller Spracherkennung und Ollama-Modelle auf Ihrem PC ausführt; Alpha',
    fr: 'Application Windows open source de dictée, de transcription et de traduction de réunions en direct qui, selon l’éditeur, exécute la reconnaissance vocale et des modèles Ollama sur votre PC ; alpha',
    ja: '開発元によると音声認識とOllamaモデルをPC上で実行する、音声入力・会議のライブ文字起こし・翻訳向けのオープンソースWindowsアプリ（アルファ版）',
    zh: '开源 Windows 应用，用于听写、会议实时转录和翻译；据开发者称语音识别和 Ollama 模型都在你的电脑上运行；Alpha 版',
    es: 'App de código abierto para Windows de dictado, transcripción y traducción de reuniones en directo que, según el creador, ejecuta el reconocimiento de voz y modelos de Ollama en tu PC; alfa',
    pt: 'App de código aberto para Windows de ditado, transcrição e tradução de reuniões ao vivo que, segundo o criador, executa o reconhecimento de voz e modelos do Ollama no seu PC; alfa',
    ar: 'تطبيق ويندوز مفتوح المصدر للإملاء والتفريغ الفوري للاجتماعات وترجمتها، يشغّل بحسب المطوّر التعرّف على الكلام ونماذج Ollama على حاسوبك؛ نسخة ألفا',
    ko: '개발사에 따르면 음성 인식과 Ollama 모델을 내 PC에서 실행하는, 받아쓰기·회의 실시간 전사·번역용 오픈소스 Windows 앱(알파 버전)',
  },
  // realtime = true: README/website describe live text while you speak and a meeting transcript written as it happens. Languages (Instant is English-only; Accurate covers more, no count stated), speaker labels, CPU use and API server are not stated: left unset (never "false").
  compare: { realtime: true },
  reviewSlug: 'phorminx-review',
  pqReview: {
    date: '2026-12-24',
    version: '0.2.10',
    versionSourceUrl: 'https://github.com/impossibleG/phorminx/releases',
  },
  verdict: 'Best for Windows users who want an open-source tool for dictation, live meeting transcription and translation that, according to the maker, keeps speech recognition and its Ollama models on the PC; limited by Windows 10 and 11 on x64 only, alpha status with an unsigned installer, optional remote assistants that send text to third parties, no named company or country, and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-11', // release v0.2.10 and last push to main (GitHub API, read 2026-12-24)
  lastUpstreamUpdateSource: 'https://github.com/impossibleG/phorminx/releases',
}
