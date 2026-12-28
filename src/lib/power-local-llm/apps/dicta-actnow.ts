// Local AI App Directory — Dicta by ActNow (layer: Mac meeting notes, recording and file transcription with on-device models; paid one-time licence, 15-day trial).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: dicta-actnow-review. 2026-12-28: maker corrections (York, ActNow, relayed by the owner) applied: Dicta Recorder for iPhone is no longer a TestFlight beta, it is free on the App Store (iOS 17+); founder-reviewed on the owner's instruction.
// Slug note: several unrelated products are called Dicta (e.g. a Hebrew NLP lab, other apps); this tile is only the ActNow app at actnow.dev/dicta.
// Sources read 2026-12-22: actnow.dev/dicta (product page), actnow.dev/changelog, actnow.dev/download/dicta, actnow.dev/legal/privacy, actnow.dev/legal/dicta-recorder, actnow.dev/legal/terms.
// Notes:
// - Product page: "Every model runs on the Mac with MLX"; internet only for model downloads, pasted links, update checks and licence/trial checks. Agents (MCP) are optional: what an agent reads goes to that agent's AI provider.
// - Version 0.1.1 (stable, 2026-12-21) per product page and changelog; beta 0.1.2-beta.1 (2026-12-24) is on the changelog and the download page (read 2026-12-28); the review describes stable 0.1.1 and names the beta.
// - Closed source (terms: "licensed, not sold"; no Dicta repository). Price: one-time licence code, early-bird $5.99 (2 Macs) / $7.99 (3 Macs) through 2027-12-31, regular $8.99 shown beside it; 15-day free trial per Mac; billed in USD via Stripe.
// - HQ flag left unset: privacy policy, Dicta Recorder policy and terms name no country or address (terms mention "ActionNow, LLC", no jurisdiction); footer says only "© 2026 ActNow".
// - Meeting recording: the product page describes what Dicta tells the user; it does not say whether other participants are notified. Review adds a consent note.
// Last upstream update: 2026-12-24 (changelog 0.1.2-beta.1; stable 0.1.1 on 2026-12-21) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dicta-actnow',
  name: 'Dicta (ActNow)',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // product page + privacy policy: transcription, speakers, summaries, chat and translation run on the Mac with MLX; optional Agents (MCP) hand text to the user's own agent program
  platforms: ['mac'], // macOS 15+ on Apple silicon; companion Dicta Recorder iPhone app (iOS 17+, free on the App Store, apps.apple.com/app/id6833270634 as of 2026-12-28) records and syncs to the Mac; not added to storeLinks (the Mac app is not in the App Store)
  worksWith: ['Whisper', 'MLX', 'Claude', 'Codex', 'Cursor'], // Whisper named on the product page; agents named for the optional MCP feature
  engine: 'builtin',
  license: 'Proprietary (closed source)', // terms: "licensed, not sold"; no public Dicta repository
  price: 'paid', // one-time licence code, 15-day free trial per Mac; actnow.dev/dicta, re-read 2026-12-28 ($5.99 / $7.99 early-bird, $8.99 regular, 15-day trial)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // product page: 16 GB recommended, 8 GB works with lighter models; about 8 GB disk (5.6 GB lighter models)
  stars: null, // no public repository
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio'],
  url: 'actnow.dev/dicta',
  storeLinks: {
    web: 'https://actnow.dev/dicta',
  },
  installEffort: 'installer',
  installEvidence: 'actnow.dev/download/dicta checked 2026-12-22: Mac app (macOS 15+, Apple silicon) behind a free ActNow account sign-in; file type not visible without signing in; privacy policy says the apps check actnow.dev daily for updates, so updates arrive in-app; models download after install.',
  compare: { languages: 99, realtime: true, speakerLabels: true }, // product page: multilingual transcription covers 99 languages; live captions; speaker identification (2026-12-22)
  lastUpstreamUpdate: '2026-12-24', // changelog 2026-12-28: 0.1.2-beta.1 on 2026-12-24; stable 0.1.1 on 2026-12-21
  lastUpstreamUpdateSource: 'https://actnow.dev/changelog',
  pqReview: { date: '2026-12-28', version: '0.1.1', versionSourceUrl: 'https://actnow.dev/changelog' },
  tagline: {
    en: 'Paid one-time Mac app that records meetings, transcribes files and links and writes summaries with on-device models; Apple silicon only',
    de: 'Einmalig bezahlte Mac-App, die Meetings aufnimmt, Dateien und Links transkribiert und Zusammenfassungen mit Modellen auf dem Gerät schreibt; nur Apple Silicon',
    fr: 'Appli Mac payante, achat unique, qui enregistre les réunions, transcrit fichiers et liens et rédige des résumés avec des modèles sur l’appareil ; Apple Silicon uniquement',
    ja: '会議の録音、ファイルやリンクの文字起こし、要約を端末上のモデルで行う買い切りのMacアプリ。Apple Silicon専用',
    zh: '一次性付费的 Mac 应用，用设备端模型录制会议、转写文件和链接并生成摘要；仅限 Apple 芯片',
    es: 'App de pago único para Mac que graba reuniones, transcribe archivos y enlaces y escribe resúmenes con modelos en el dispositivo; solo Apple Silicon',
    pt: 'App pago uma única vez para Mac que grava reuniões, transcreve arquivos e links e escreve resumos com modelos no dispositivo; somente Apple Silicon',
    ar: 'تطبيق ماك بدفعة واحدة يسجّل الاجتماعات وينسخ الملفات والروابط ويكتب الملخصات بنماذج على الجهاز؛ Apple Silicon فقط',
    ko: '회의 녹음, 파일·링크 변환, 요약을 기기 내 모델로 처리하는 일회성 결제 Mac 앱. Apple Silicon 전용',
  },
  reviewSlug: 'dicta-actnow-review',
  founderReviewedDate: '2026-12-28', // maker (York, ActNow) sent corrections 2026-12-28, applied; badge set on the owner's instruction
  lastVerifiedDate: '2026-12-28',
}
