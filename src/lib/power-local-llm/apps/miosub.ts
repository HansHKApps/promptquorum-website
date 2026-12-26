// Local AI App Directory — MioSub (formerly Gemini-Subtitle-Pro; layer: AI subtitle editor, desktop; Gemini-based translation with optional local Whisper).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: miosub-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/corvo007/MioSub (README Chinese + English, LICENSE via GitHub API, package.json, Releases v3.1.9, commit history,
// electron/services/analyticsService.ts), miosub.app (home) and its docs (en/faq, en/guide/whisper, en/guide/alignment, en/guide/vocal-separation, en/technology).
// Notes:
// - Newness check: no tile for MioSub / Gemini-Subtitle-Pro / corvo007 existed.
// - Locality 'hybrid': translation, glossary extraction and speaker labelling use the user's Gemini API key (cloud); speech recognition can be local whisper.cpp
//   (CPU core in the installer, models downloaded by the user) or OpenAI cloud Whisper; the CTC aligner and vocal separation models run locally. No local-LLM option found.
// - Privacy: package.json lists Sentry, Amplitude and Mixpanel; electron/services/analyticsService.ts initialises Amplitude/Mixpanel when keys are present in the build and sends a
//   generated user ID with OS, device and language details. No privacy policy on miosub.app and no opt-out found in what was read (code search found none).
// - HQ: no privacy policy, terms, imprint or about page exists on the site or in the repo; the GitHub profile (corvo007) lists no location -> hqCountry UNSET, ask the owner.
// - Compare (speech-to-text segment): cpuUsable (docs: installer includes the CPU Whisper core) and speakerLabels (README: "Auto speaker labels", LLM-based per docs/technology).
// Last upstream update: 2026-07-18 (release v3.1.9; commits after that are README/docs only: 2026-08-17, 2026-10-20, 2026-12-09) -> 157 days -> STALE (quiet) warning ON.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'miosub',
  name: 'MioSub',
  categories: ['subtitles-dubbing', 'speech-to-text', 'translation'],
  interfaces: ['desktop'], // README: Electron desktop app (an online demo site also exists)
  locality: 'hybrid',
  platforms: ['win', 'mac', 'linux'],
  worksWith: ['Gemini', 'whisper.cpp', 'Whisper', 'yt-dlp', 'FFmpeg'], // named in the README and docs
  engine: 'both', // installer bundles the whisper.cpp CPU core; Gemini and OpenAI are external APIs
  license: 'AGPL-3.0',
  price: 'free', // open source; the user pays Google/OpenAI directly for API use
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // README: 4GB+ free memory and a network connection; CPU Whisper core included, GPU optional
  stars: 853, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio', 'build'],
  url: 'miosub.app',
  storeLinks: {
    web: 'https://miosub.app',
    github: 'https://github.com/corvo007/MioSub',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v3.1.9 (2026-07-18) lists MioSub-win-x64-setup.exe, MioSub-mac-arm64.dmg, MioSub-mac-x64.dmg and MioSub-linux-x86_64.AppImage / -arm64.AppImage; the README quick start sends users to Releases. Checked 2026-12-22.',
  compare: { cpuUsable: true, speakerLabels: true, subtitles: true },
  lastUpstreamUpdate: '2026-07-18',
  lastUpstreamUpdateSource: 'https://github.com/corvo007/MioSub/releases/tag/v3.1.9',
  pqReview: { date: '2026-12-22', version: '3.1.9', versionSourceUrl: 'https://github.com/corvo007/MioSub/releases/tag/v3.1.9' },
  tagline: {
    en: 'Open-source AI subtitle editor that downloads or imports video, transcribes it, translates with Gemini and burns in subtitles; Whisper can run locally',
    de: 'Quelloffener KI-Untertitel-Editor, der Videos lädt oder importiert, transkribiert, mit Gemini übersetzt und Untertitel einbrennt; Whisper kann lokal laufen',
    fr: 'Éditeur de sous-titres IA open source qui télécharge ou importe une vidéo, la transcrit, la traduit avec Gemini et incruste les sous-titres ; Whisper peut tourner en local',
    ja: '動画のダウンロードまたは取り込み、文字起こし、Geminiでの翻訳、字幕の焼き込みまでを行うオープンソースのAI字幕エディター。Whisperはローカルでも実行できます',
    zh: '开源 AI 字幕编辑器，可下载或导入视频、转写、用 Gemini 翻译并烧录字幕；Whisper 可在本地运行',
    es: 'Editor de subtítulos con IA de código abierto que descarga o importa vídeo, lo transcribe, lo traduce con Gemini e incrusta los subtítulos; Whisper puede ejecutarse en local',
    pt: 'Editor de legendas com IA de código aberto que baixa ou importa vídeo, transcreve, traduz com o Gemini e grava as legendas; o Whisper pode rodar localmente',
    ar: 'محرر ترجمات نصية مفتوح المصدر بالذكاء الاصطناعي ينزّل الفيديو أو يستورده وينسخه صوتيًا ويترجمه عبر Gemini ويدمج الترجمات؛ ويمكن تشغيل Whisper محليًا',
    ko: '영상을 내려받거나 불러와 음성 인식, Gemini 번역, 자막 입히기까지 처리하는 오픈소스 AI 자막 편집기로, Whisper는 로컬에서 실행할 수 있습니다',
  },
  reviewSlug: 'miosub-review',
  lastVerifiedDate: '2026-12-22',
}
