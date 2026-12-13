// Local AI App Directory — MacWhisper (layer: stt)
// Added alongside macwhisper-review.ts (2026-09-12).
// Facts verified via macwhisper.com, goodsnooze.gumroad.com/l/macwhisper, and the Mac App Store
// listing for "Whisper Transcription" (id1668083311) on 2026-09-12.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'macwhisper',
  name: 'MacWhisper',
  categories: ['speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local',
  platforms: ['mac', 'ios'], // direct download: Mac; App Store edition "Whisper Transcription" also iPhone/iPad (universal), read 2026-12-13
  worksWith: null,
  engine: 'builtin',
  license: 'Proprietary',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // per PromptQuorum's own macwhisper-review.ts research and macwhisper.com/the Mac App Store listing ("Whisper Transcription", id1668083311): MacWhisper explicitly supports both Apple Silicon and Intel Mac hardware, so it runs without requiring a dedicated GPU; macwhisper.com links to a separate System Requirements page that did not render its numeric RAM figure during this research (JS-rendered), so no ramGb value is asserted — checked 2026-09-13
  stars: null, // No GitHub repository — closed-source app; not applicable
  addedDate: '2026-09-12',
  status: 'listed',
  uses: ['audio'],
  url: 'macwhisper.com',
  tagline: {
    en: 'Mac, iPhone and iPad app for local Whisper and Parakeet transcription',
    de: 'App für Mac, iPhone und iPad: lokale Whisper- und Parakeet-Transkription',
    fr: 'App Mac, iPhone et iPad pour la transcription locale Whisper et Parakeet',
    ja: 'Mac・iPhone・iPad向けのローカルWhisper・Parakeet文字起こしアプリ',
    zh: '支持Mac、iPhone和iPad的本地Whisper与Parakeet转录应用',
    es: 'App para Mac, iPhone y iPad de transcripción local con Whisper y Parakeet',
    pt: 'App para Mac, iPhone e iPad de transcrição local com Whisper e Parakeet',
    ar: 'تطبيق لأجهزة Mac وiPhone وiPad لتحويل الكلام محليًا عبر Whisper وParakeet',
    ko: '로컬 Whisper·Parakeet 전사를 위한 Mac·iPhone·iPad 앱',
  },
  reviewSlug: 'macwhisper-review', // dedicated PromptQuorum review
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { languages: 100, speakerLabels: true },
  lastVerifiedDate: '2026-09-12',
}
