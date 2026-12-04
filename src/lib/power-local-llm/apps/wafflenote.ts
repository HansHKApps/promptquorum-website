// Local AI App Directory — Wafflenote: AI meeting notetaker for Windows and Mac that records on your own computer, no meeting bot (layer: meeting-notes, Voice, Speech & Multimodal)
// Added 2026-12-04. Facts verified 2026-12-04 against wafflenote.com (home, /pricing, /download, /security, /privacy, /terms) and docs.wafflenote.com
// (how-recording-works, languages, offline, faq, privacy/plans, ai-apps, ask, install, updates, whats-new).
// Default (Free) = speech-to-text, notes and Ask run on the computer, per the privacy policy; Pro adds opt-in cloud transcription and cloud notes, so locality is 'hybrid'.
// Download page: Version 1.1.15 (no release date on any page). Docs changelog tops out at 1.1.5, dated 2026-11-26 (stale changelog), so lastUpstreamUpdate uses that date as a lower bound. Stale warning OFF.
// Speech models named in docs: Whisper Large v3 Turbo (~100 languages), Parakeet (English + 24 European languages). The built-in notes model is not named; "a local model you run yourself" is mentioned without a how-to.
// Free $0; Pro $12 per person per month, 7 days free. Operator StormDevelop Inc.; no street address stated; governing law Manitoba / Canada (terms section 18).
// Not stated: CPU-only support, RAM minimum, local API, exact language count, release date of 1.1.15. Not checked: app binary, network traffic, accuracy, speed. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'wafflenote',
  name: 'Wafflenote',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // privacy policy: unless you choose cloud transcription or cloud notes (Pro), speech-to-text, notes and answers run on your computer; Offline mode stops cloud use
  platforms: ['mac', 'win'], // macOS 12+ (Apple chip or Intel), Windows 10/11
  worksWith: ['Whisper', 'Parakeet'], // speech models named in the docs (Settings → AI & storage)
  engine: 'builtin', // speech and notes models are bundled/downloaded by the app; a user-run local model is mentioned without details
  license: 'Proprietary (closed source)', // no repository or licence text found
  price: 'freemium', // Free $0 with on-computer transcription and notes; Pro $12 per person per month adds cloud
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // download page: graphics card "not needed", used when present; about 3 GB for models; no RAM minimum stated
  stars: null, // no public repository
  addedDate: '2026-12-04',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'wafflenote.com',
  storeLinks: {
    web: 'https://www.wafflenote.com/',
  },
  installEffort: 'installer',
  installEvidence: 'wafflenote.com/download checked 2026-12-04: v1.1.15, signed Mac .dmg ("drag Wafflenote into Applications") and Windows .exe installer, about 170 MB, no terminal step; speech and AI models (about 3 GB) download once after install',
  hqCountry: 'CA',
  hqCountrySource: 'https://www.wafflenote.com/terms', // terms section 18: governed by the laws of Manitoba and the federal laws of Canada; operator StormDevelop Inc.; no street address stated
  tagline: {
    en: 'Meeting notetaker for Windows and Mac that records without a bot and, by default, transcribes and writes notes on your own computer',
    de: 'Meeting-Notizen-App für Windows und Mac, die ohne Bot aufzeichnet und standardmäßig auf dem eigenen Computer transkribiert und Notizen schreibt',
    fr: 'Application de notes de réunion pour Windows et Mac qui enregistre sans robot et, par défaut, transcrit et rédige les notes sur votre propre ordinateur',
    ja: 'ボットなしで録音し、標準では自分のパソコン上で文字起こしとノート作成を行う、Windows・Mac向けの会議ノートアプリ',
    zh: '无需会议机器人即可录音，默认在你自己的电脑上转录并生成笔记的 Windows 和 Mac 会议笔记应用',
    es: 'App de notas de reuniones para Windows y Mac que graba sin bot y, de forma predeterminada, transcribe y redacta las notas en tu propio ordenador',
    pt: 'App de notas de reuniões para Windows e Mac que grava sem bot e, por padrão, transcreve e escreve as notas no seu próprio computador',
    ar: 'تطبيق ملاحظات اجتماعات لنظامي Windows وMac يسجّل دون روبوت، وينسخ ويكتب الملاحظات افتراضيًا على حاسوبك',
    ko: '봇 없이 녹음하고, 기본적으로 내 컴퓨터에서 전사와 노트 작성을 처리하는 Windows·Mac용 회의 노트 앱',
  },
  // Comparison attributes from the docs on 2026-12-04: live captions; speaker labels need the optional model; languages ("about a hundred" for Whisper) and CPU-only not stated exactly, so left out. A missing key = not stated, never false.
  compare: { realtime: true, speakerLabels: true },
  reviewSlug: 'wafflenote-review',
  pqReview: {
    date: '2026-12-04',
    version: '1.1.15',
    versionSourceUrl: 'https://www.wafflenote.com/download',
  },
  verdict: 'Best for Windows and Mac users who want meeting notes without a bot joining the call and who can keep everything on their own computer for free; limited by being closed source, by a notes model that is not named, and by cloud transcription, cloud notes and teams sitting behind the paid Pro plan.',
  lastVerifiedDate: '2026-12-04',
  lastUpstreamUpdate: '2026-11-26', // docs changelog top entry 1.1.5; the download page shows the newer, undated 1.1.15
  lastUpstreamUpdateSource: 'https://docs.wafflenote.com/help/whats-new',
}
