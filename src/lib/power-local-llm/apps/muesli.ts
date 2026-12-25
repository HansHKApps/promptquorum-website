// Local AI App Directory — Muesli: local dictation and meeting transcription for macOS (layer: desktop dictation + meeting notes)
// Added 2026-12-25. Facts verified 2026-12-25 against muesli.works (home, /privacy, /terms; /impressum and /about are 404), the GitHub repo
// Muesli-HQ/muesli (README, MIT LICENSE, Releases, commits, TelemetryPrivacy.swift + AboutView.swift for the analytics opt-out).
// Release v0.8.8 published 2026-12-18; newest code merge 2026-12-24. No country stated in privacy policy or terms. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'muesli',
  name: 'Muesli',
  categories: ['dictation', 'meeting-notes', 'speech-to-text'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // README/privacy policy: speech recognition on device by default; hosted AI is optional
  platforms: ['mac'],
  worksWith: ['Parakeet', 'Whisper', 'Ollama', 'LM Studio'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Apple Silicon, macOS 14.2+
  stars: 1793, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'muesli.works',
  storeLinks: {
    github: 'https://github.com/Muesli-HQ/muesli',
    web: 'https://muesli.works',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.8.8 (2026-12-18): Muesli-0.8.8.dmg; muesli.works "Download for macOS" and `brew install --cask muesli`; checked 2026-12-25',
  tagline: {
    en: 'Free MIT Mac app for dictation and meeting transcription that runs speech recognition on Apple Silicon and can summarize with Ollama',
    de: 'Kostenlose MIT-Mac-App für Diktat und Meeting-Transkription mit Spracherkennung auf Apple Silicon und optionalen Zusammenfassungen über Ollama',
    fr: 'Application Mac MIT gratuite de dictée et de transcription de réunions, avec reconnaissance vocale sur Apple Silicon et résumés possibles via Ollama',
    ja: 'Apple Silicon上で音声認識を行い、Ollamaで要約もできる、音声入力と会議文字起こしの無料MITライセンスMacアプリ',
    zh: '免费的 MIT 许可 Mac 听写与会议转写应用，在 Apple Silicon 上识别语音，可用 Ollama 生成摘要',
    es: 'App gratuita MIT para Mac de dictado y transcripción de reuniones, con reconocimiento en Apple Silicon y resúmenes opcionales con Ollama',
    pt: 'App MIT gratuito para Mac de ditado e transcrição de reuniões, com reconhecimento no Apple Silicon e resumos opcionais com Ollama',
    ar: 'تطبيق Mac مجاني بترخيص MIT للإملاء وتفريغ الاجتماعات، يتعرف على الكلام على Apple Silicon ويلخص عبر Ollama اختياريًا',
    ko: 'Apple Silicon에서 음성을 인식하고 Ollama로 요약할 수 있는 받아쓰기·회의 전사용 무료 MIT Mac 앱',
  },
  compare: { realtime: true, speakerLabels: true }, // README: live captions, speaker labels; read 2026-12-25
  reviewSlug: 'muesli-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.8.8',
    versionSourceUrl: 'https://github.com/Muesli-HQ/muesli/releases/latest',
  },
  verdict: 'Best for Apple Silicon Mac users who want free dictation and meeting notes that are local by default; anonymous analytics run until disabled, Intel Macs are not supported and accuracy claims are untested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // newest substantive commits on main (release v0.8.8 2026-12-18)
  lastUpstreamUpdateSource: 'https://github.com/Muesli-HQ/muesli/commits/main',
}
