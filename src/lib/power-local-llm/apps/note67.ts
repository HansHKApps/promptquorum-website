// Local AI App Directory — Note67 (layer: meeting notetaker, free open-source desktop app for Mac and Windows, AGPL-3.0)
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: note67-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: note67.com (home, /download, /ollama-setup), github.com/ZapYap-com/note67 (README, LICENSE AGPL-3.0, CHANGELOG, releases, GitHub API: 229 stars, last push and release v0.1.31 on 2026-12-01).
// Notes:
// - Official website = https://note67.com (repo homepage field and README link point to it); repo = github.com/ZapYap-com/note67 (organization ZapYap-com, org blog zapyap.com; note67.com itself names no company).
// - Local/cloud (maker statements, attributed in the review): website "All processing happens on your device. Audio never leaves your machine ... No data collection"; transcription via Whisper (whisper-rs);
//   summaries via Ollama (local LLMs). Whisper models are fetched from Hugging Face and updates from GitHub releases (project source / tauri.conf.json). Label local, as the maker states.
// - Price/licence: download page "Free and open source"; LICENSE file and README = AGPL-3.0.
// - Release assets v0.1.31: macOS .dmg (aarch64, x64), Windows x64 setup .exe and .msi; no Linux build; README lists Linux system audio as not done.
// - HQ: note67.com has no privacy policy, terms or imprint and names no company. zapyap.com (org blog) terms/privacy name Singapore governing law but never mention Note67 -> flag left unset (not clear). Report it.
// Last upstream update: 2026-12-01 (release v0.1.31 and last push on main, GitHub API) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'note67',
  name: 'Note67',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // maker: all processing on the device (website); Whisper transcription + Ollama summaries on the same computer
  platforms: ['mac', 'win'],
  worksWith: ['Whisper', 'Ollama'],
  engine: 'both', // bundles its own Whisper engine (whisper-rs) and calls a separately installed Ollama for summaries
  license: 'AGPL-3.0', // LICENSE file, README and Cargo.toml
  price: 'free', // download page: "Free and open source"
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM figure stated; depends on the Whisper and Ollama models chosen
  stars: 229, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'note67.com',
  storeLinks: {
    web: 'https://note67.com',
    github: 'https://github.com/ZapYap-com/note67',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.1.31 (2026-12-01) ships macOS .dmg for Apple Silicon and Intel plus a Windows x64 setup .exe and .msi; the website download page links to the release. Summaries additionally need a separate Ollama install. Checked 2026-12-24.',
  compare: { realtime: true, cpuUsable: true }, // README/release notes 2026-12-24: live transcription; "a PC without a usable GPU transcribes on the processor" (0.1.31). Languages and API not stated -> unset.
  lastUpstreamUpdate: '2026-12-01',
  lastUpstreamUpdateSource: 'https://github.com/ZapYap-com/note67/releases/tag/v0.1.31',
  pqReview: { date: '2026-12-24', version: '0.1.31', versionSourceUrl: 'https://github.com/ZapYap-com/note67/releases/tag/v0.1.31' },
  tagline: {
    en: 'Free open-source meeting notes app for Mac and Windows that transcribes with Whisper and writes summaries with a local Ollama model, per the maker',
    de: 'Kostenlose Open-Source-App für Meeting-Notizen auf Mac und Windows, die laut Hersteller mit Whisper transkribiert und mit einem lokalen Ollama-Modell zusammenfasst',
    fr: 'Appli gratuite et open source de notes de réunion pour Mac et Windows qui, selon l’éditeur, transcrit avec Whisper et résume avec un modèle Ollama local',
    ja: '開発元によると、Whisperで文字起こしし、ローカルのOllamaモデルで要約する、Mac・Windows向けの無料オープンソース会議ノートアプリ',
    zh: '适用于 Mac 和 Windows 的免费开源会议笔记应用，据开发者称用 Whisper 转写，并用本地 Ollama 模型生成总结',
    es: 'App gratuita y de código abierto de notas de reuniones para Mac y Windows que, según su creador, transcribe con Whisper y resume con un modelo local de Ollama',
    pt: 'App gratuito e de código aberto de notas de reunião para Mac e Windows que, segundo o criador, transcreve com Whisper e resume com um modelo local do Ollama',
    ar: 'تطبيق مجاني ومفتوح المصدر لملاحظات الاجتماعات على Mac وWindows، ينسخ الصوت بـ Whisper ويلخّص بنموذج Ollama محلي وفق المطوّر',
    ko: '개발자에 따르면 Whisper로 전사하고 로컬 Ollama 모델로 요약하는 Mac·Windows용 무료 오픈소스 회의 노트 앱',
  },
  reviewSlug: 'note67-review',
  verdict: 'Best for Mac or Windows users who want a free, open-source (AGPL-3.0) meeting recorder that transcribes with Whisper and summarizes with a local Ollama model, as the maker describes; limited by a separate Ollama install, no Linux build, no named company, country or privacy policy on the website, feature removals announced for version 0.2, and speed and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
}
