// Local AI App Directory — Viska (layer: offline meeting-notes app for iPhone/iPad and Android; closed source).
// Added 2026-12-26 (round 25, App Store group). Review: viska-review. No maker outreach; no founder-review badge. Not hands-on tested.
// Sources read 2026-12-26: viskalocal.com (home incl. FAQ and privacy section), /privacy.html, /terms.html, App Store listing id6757442705 + iTunes lookup, Google Play com.robkickstartcrew.ViskaNotes.
// Notes:
// - Local (maker statements, attributed in the review): home page says transcription and summaries run on the device after a one-time model download.
// - HQ: privacy policy and terms name Kickstart Crew LLC with Texas governing law and no address or country statement -> no flag.
// - Version: iTunes lookup 1.9.0, current version released 2026-11-21. Google Play shows "Updated on Nov 23, 2026".
// - Last upstream update: 2026-11-23 (Google Play) -> about 33 days, NOT stale.
// - Price: App Store $6.99 (paid, no trial per FAQ); local prices from Apple storefront lookups.
// - No compare block: the app is not named in a compare segment of compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'viska',
  name: 'Viska',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['mobile'],
  locality: 'local', // maker: transcription and summaries run on the device after a one-time model download
  platforms: ['ios', 'ipados', 'android'], // App Store (iPhone/iPad, iOS 18.0+) and Google Play; no Mac version found
  worksWith: ['Whisper', 'whisper.cpp', 'Llama', 'Qwen'], // site FAQ names Whisper for speech; summary models per the maker's pages
  engine: 'builtin', // models run inside the app
  license: 'Proprietary (closed source)', // no public source repository found
  price: 'paid', // App Store $6.99, no trial per FAQ
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // maker advises iPhone 14 or newer; Android 8 GB RAM or more, processor only
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio', 'chat', 'docs'],
  url: 'viskalocal.com',
  storeLinks: {
    web: 'https://viskalocal.com',
    appStore: 'https://apps.apple.com/us/app/viska-local-ai-meeting-notes/id6757442705',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: App Store listing id6757442705 (paid, iPhone/iPad iOS 18.0+, about 83 MB, models downloaded once after install per the FAQ); Google Play com.robkickstartcrew.ViskaNotes (updated 2026-11-23).',
  tagline: {
    en: 'Offline meeting-notes app for iPhone and Android that, per the maker, runs speech-to-text and summaries on the device; iPhone 14 or newer advised, Android slower',
    de: 'Offline-Meeting-Notizen-App für iPhone und Android, die laut Hersteller Spracherkennung und Zusammenfassungen auf dem Gerät ausführt; ab iPhone 14 empfohlen, Android langsamer',
    fr: 'Application de notes de réunion hors ligne pour iPhone et Android qui, selon l’éditeur, exécute transcription et résumés sur l’appareil ; iPhone 14 ou plus conseillé, Android plus lent',
    ja: 'iPhoneとAndroid向けのオフライン会議メモアプリ。開発元によると文字起こしと要約は端末上で動作し、iPhone 14以降を推奨、Androidは低速',
    zh: '面向 iPhone 和 Android 的离线会议笔记应用，据开发者称语音转写与摘要在设备上运行；建议 iPhone 14 或更新机型，Android 较慢',
    es: 'App de notas de reuniones sin conexión para iPhone y Android que, según su creador, ejecuta la transcripción y los resúmenes en el dispositivo; se aconseja iPhone 14 o posterior, Android más lento',
    pt: 'App de notas de reunião offline para iPhone e Android que, segundo o criador, executa transcrição e resumos no dispositivo; recomenda-se iPhone 14 ou superior, Android mais lento',
    ar: 'تطبيق ملاحظات اجتماعات دون اتصال لأجهزة iPhone وAndroid ينفّذ التفريغ الصوتي والملخصات على الجهاز بحسب المطوّر؛ يُنصح بـ iPhone 14 أو أحدث وAndroid أبطأ',
    ko: 'iPhone·Android용 오프라인 회의 메모 앱으로, 개발사에 따르면 음성 인식과 요약이 기기에서 실행되며 iPhone 14 이상을 권장하고 Android는 더 느림',
  },
  compare: { speakerLabels: true, },
  reviewSlug: 'viska-review',
  pqReview: { date: '2026-12-26', version: '1.9.0', versionSourceUrl: 'https://itunes.apple.com/lookup?id=6757442705' },
  mcpSupport: false,
  verdict: 'Best for people who want a paid, offline meeting-notes app on a recent iPhone and who accept the maker\u2019s on-device statements; limited by closed source, slower Android processing, no Mac version found, no Japanese or Korean in the language lists, an encryption wording that differs between site and policy and speed and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-11-23',
  lastUpstreamUpdateSource: 'https://play.google.com/store/apps/details?id=com.robkickstartcrew.ViskaNotes',
}
