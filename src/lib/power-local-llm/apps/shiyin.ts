// Local AI App Directory: Shiyin (拾音) by an individual developer (layer: desktop meeting notetaker, on-device speech-to-text)
// Added 2026-12-25. Facts read 2026-12-25 from shiyin.weibuilds.com (English home, pricing, privacy policy last updated 2026-12-23, changelog),
// the raw README of github.com/juinwei7/Shiyin (AGPL-3.0, system requirements, data table, known limits) and GitHub Releases (v6.4.2 published 2026-12-25).
// Mac and Windows: recording, transcription and speaker identification run on the computer (whisper.cpp / Breeze ASR 25 default); notes are written by a
// summarizer the user picks (Claude Code, Codex, API keys, or an OpenAI-compatible address such as local Ollama / LM Studio). iPhone app: final transcription on a server.
// Optional Shiyin Cloud has a free tier and paid plans billed in NT$ or App Store prices; none is stated in the review. HQ not stated anywhere (policy: individual
// developer, cloud servers in Taiwan) so no flag. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'shiyin',
  name: 'Shiyin',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // Mac/Windows: recording, transcription, speaker identification on the computer; notes via the summarizer the user chooses (cloud or local Ollama / LM Studio); iPhone app transcribes on a server
  platforms: ['mac', 'win', 'ios'],
  worksWith: ['Ollama', 'LM Studio', 'Claude Code', 'Codex'],
  engine: 'both', // bundles whisper.cpp (Breeze ASR 25) transcription; notes use external providers or local servers
  license: 'AGPL-3.0', // README: AGPL-3.0; versions up to 5.5.0 were MIT
  price: 'freemium', // desktop app free; optional Shiyin Cloud has a free tier and paid plans (pricing page 2026-12-25)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // README / site: Apple Silicon (M1+), macOS 26+, 8 GB RAM or more
  stars: 250, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'shiyin.weibuilds.com',
  storeLinks: {
    github: 'https://github.com/juinwei7/Shiyin',
    web: 'https://shiyin.weibuilds.com',
    appStore: 'https://apps.apple.com/app/id6841512998',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the site download section serves Shiyin 6.4.2 as a Mac DMG (macOS 26+, Apple Silicon) and Windows 11 x64/ARM installers, GitHub Releases v6.4.2 and win-v6.4.2 carry Shiyin-6.4.2.dmg and Shiyin-6.4.2-win-x64-Setup.exe, and the iPhone app is on the App Store; the site says the Mac app is notarized by Apple',
  tagline: {
    en: 'Free open-source Mac meeting-notes app that records, transcribes and tells speakers apart on your computer; notes come from a summarizer you pick, including local Ollama or LM Studio',
    de: 'Kostenlose, quelloffene Mac-App für Meeting-Notizen, die auf Ihrem Rechner aufnimmt, transkribiert und Sprecher unterscheidet; die Notizen schreibt ein Werkzeug Ihrer Wahl, auch lokal mit Ollama oder LM Studio',
    fr: "Application Mac gratuite et open source de notes de réunion qui enregistre, transcrit et distingue les intervenants sur votre ordinateur ; les notes viennent d'un outil de résumé de votre choix, y compris Ollama ou LM Studio en local",
    ja: '会議の録音、文字起こし、話者識別をパソコン上で行う無料のオープンソースMac用議事録アプリ。議事録は選んだ要約ツールが作成し、ローカルのOllamaやLM Studioも使えます',
    zh: '免费开源的 Mac 会议纪要应用，在你的电脑上录音、转写并区分说话人；纪要由你选择的摘要工具生成，也可用本地的 Ollama 或 LM Studio',
    es: 'App de Mac gratuita y de código abierto para notas de reuniones que graba, transcribe y distingue a los hablantes en tu equipo; las notas las escribe el resumidor que elijas, incluidos Ollama o LM Studio en local',
    pt: 'App de Mac gratuito e de código aberto para notas de reunião que grava, transcreve e distingue os participantes no seu computador; as notas vêm do resumidor que você escolher, incluindo Ollama ou LM Studio local',
    ar: 'تطبيق Mac مجاني ومفتوح المصدر لملاحظات الاجتماعات يسجّل وينسخ ويميّز المتحدثين على حاسوبك؛ وتأتي الملاحظات من أداة تلخيص تختارها، بما فيها Ollama أو LM Studio محليًا',
    ko: '내 컴퓨터에서 녹음, 전사, 화자 구분을 처리하는 무료 오픈소스 Mac 회의록 앱으로, 회의록은 선택한 요약 도구가 쓰며 로컬 Ollama나 LM Studio도 쓸 수 있습니다',
  },
  reviewSlug: 'shiyin-review',
  pqReview: {
    date: '2026-12-25',
    version: '6.4.2',
    versionSourceUrl: 'https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2',
  },
  compare: { realtime: true, speakerLabels: true }, // README/site: live transcript while recording; speaker identification (FluidAudio), read 2026-12-25
  verdict: 'Best for Apple Silicon Mac owners on macOS 26 who want free open-source meeting notes with on-device transcription and can check transcripts on their own recordings; limited by the maker-reported error rates (about 36% word errors on a public English meeting excerpt), server-based transcription on iPhone, a summarizer step that sends text to the provider you choose unless you run a local model, and quality PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // GitHub Release v6.4.2 published 2026-12-25 (changelog 6.4.2 dated 2026-12-25)
  lastUpstreamUpdateSource: 'https://github.com/juinwei7/Shiyin/releases/tag/v6.4.2',
}
