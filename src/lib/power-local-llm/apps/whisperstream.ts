// Local AI App Directory — Whisperstream (layer: dictation and meeting-notes app for Windows and macOS with on-device speech recognition; GPL-3.0).
// Added 2026-12-25 from the owner's request (not hands-on tested). Review: whisperstream-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: whisperstream.io (home, /about, /changelog, /meeting-notes, /stream-1-benchmark, /terms, /privacy, /privacy-website,
// docs: languages-models, enhancement providers, transcript history), github.com/lanreal-io/whisperstream (README, commits, issues, via API).
// Notes:
// - Licence GPL-3.0-only (README, LICENSE). Free, no account or activation. 1.6.x and earlier were a paid edition; 2.0 (25 October 2026) went open source.
// - Official installer comes after a request form (name or company, email); source builds skip it.
// - HQ: Lanreal Technologies Inc., Ontario corporation, Toronto (privacy policy section 2; /about) -> CA.
// - Version: repository commit "Release v2.2.1" (2026-12-15); public changelog tops out at v2.2 (2026-12-10). No GitHub Releases.
// - Locality 'hybrid': speech recognition on the device; cloud cleanup and cloud meeting notes are opt-in.
// Last upstream update: 2026-12-20 (commits #108/#109, Mac microphone fixes) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'whisperstream',
  name: 'Whisperstream',
  categories: ['dictation', 'speech-to-text', 'meeting-notes'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'], // Windows 10/11 x64; Apple silicon Macs with macOS 14+
  worksWith: ['Ollama', 'Claude Code', 'Codex', 'Parakeet', 'Qwen3 ASR', 'Cohere Transcribe'],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // no GPU required (Windows, home page); 4 GB / 8 GB recommended only for the optional local cleanup models
  stars: 65, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'whisperstream.io',
  storeLinks: {
    web: 'https://whisperstream.io',
    github: 'https://github.com/lanreal-io/whisperstream',
  },
  installEffort: 'installer',
  installEvidence: 'whisperstream.io "Download free" (Windows) and "Download for Mac" (disk image per docs) serve official signed installers after a short request form (terms 4.2, privacy-website 3.6); no terminal step; source build is the alternative; checked 2026-12-25 (form not submitted)',
  hqCountry: 'CA',
  hqCountrySource: 'https://whisperstream.io/privacy', // Lanreal Technologies Inc., Toronto, Ontario; also whisperstream.io/about
  tagline: {
    en: 'Free GPL-3.0 dictation and meeting-notes app for Windows and Apple silicon Macs with speech recognition on the device and optional cloud cleanup',
    de: 'Kostenlose Diktier- und Meetingnotiz-App unter GPL-3.0 für Windows und Apple-Silicon-Macs mit Spracherkennung auf dem Gerät und optionaler Cloud-Nachbearbeitung',
    fr: 'Appli gratuite de dictée et de notes de réunion sous GPL-3.0 pour Windows et Mac Apple silicon, avec reconnaissance vocale sur l’appareil et nettoyage cloud en option',
    ja: 'WindowsとApple silicon Mac向けの無料の音声入力・会議メモアプリ（GPL-3.0）。音声認識は端末上で行い、クラウドでの整形は任意です',
    zh: '适用于 Windows 和 Apple silicon Mac 的免费语音输入与会议记录应用（GPL-3.0），语音识别在设备上完成，云端润色为可选项',
    es: 'App gratuita de dictado y notas de reunión con licencia GPL-3.0 para Windows y Mac con Apple silicon, con reconocimiento de voz en el dispositivo y limpieza en la nube opcional',
    pt: 'App gratuito de ditado e notas de reunião sob GPL-3.0 para Windows e Macs com Apple silicon, com reconhecimento de voz no dispositivo e limpeza na nuvem opcional',
    ar: 'تطبيق مجاني بترخيص GPL-3.0 للإملاء وملاحظات الاجتماعات على Windows وأجهزة Mac بمعالج Apple silicon، مع تعرّف على الكلام على الجهاز وتنقيح سحابي اختياري',
    ko: 'Windows와 Apple silicon Mac용 무료 받아쓰기·회의록 앱(GPL-3.0). 음성 인식은 기기에서 처리하며 클라우드 다듬기는 선택 사항입니다',
  },
  reviewSlug: 'whisperstream-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.2.1',
    versionSourceUrl: 'https://github.com/lanreal-io/whisperstream/commits/main',
  },
  // languages 39 (home); realtime = Live Preview and live meeting transcript; speakerLabels = Meetings; cpuUsable = "Works on CPU, no GPU required" (Windows). Missing key = not stated, never false.
  compare: { languages: 39, realtime: true, speakerLabels: true, cpuUsable: true },
  verdict: 'Best for Windows and Apple silicon Mac users who want free, open-source dictation and meeting notes with speech recognition on the computer; limited by an email form before the official installer, speech recognition the README describes as CPU-based, no Linux, phone or Intel Mac version, a maker who describes it as a spare-time project, and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20', // commits #108/#109 (Mac microphone recovery), GitHub API, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/lanreal-io/whisperstream/commits/main',
}
