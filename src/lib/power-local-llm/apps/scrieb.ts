// Local AI App Directory — Scrieb (local meeting recorder and transcriber for Mac and Windows)
// Added 2026-12-25 from the owner's list. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: scrieb.com, /download/ (changelog: 1.2.5 dated 2026-12-15; the download table says 7 December),
// /security/, /privacy/, /terms/, /impressum/, /opensource/, /de/ (EUR 22.99 / 89.99 / 154.99 incl. VAT; USD 24.99 / 99.99 / 169.99).
// HQ: legal notice, privacy policy and terms name Aleksandr Kozhevnikov, autónomo, Tarragona, Spain as provider/controller/seller (Spanish law).
// The publisher/signer Smart Technologies LLC d.o.o. is in Serbia and, per the policy, neither controller nor party to the EULA.
// 2027-01-01 re-read: 1.2.8; new list prices US$19.99 / 79.99 / 139.99 plus US$279.99 one-time (EUR 18.99 / 74.99 / 134.99 / 269.99, JPY 2,380 / 9,580 / 16,580 / 33,200).
// Last upstream update: 2026-12-24 (changelog, 1.2.8) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'scrieb',
  name: 'Scrieb',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local', // transcription, speakers, summaries and chat run on the device (security page); the free plan sends a file hash before each transcription
  platforms: ['mac', 'win'], // Apple Silicon macOS 13+; Windows 10 1903+/11 x64 and ARM64
  worksWith: null,
  engine: 'builtin', // Whisper models plus a bundled local summary model
  license: 'Proprietary (LGPL components published)',
  price: 'freemium', // free 1 hour of audio a day; Pro US$19.99/month, $79.99/6 months, $139.99/year, or $279.99 one-time (read 2027-01-01)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // 8 GB recommended; no discrete GPU required
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'scrieb.com',
  storeLinks: {
    web: 'https://scrieb.com',
  },
  installEffort: 'installer',
  installEvidence: 'scrieb.com/download offers signed installers for macOS, Windows x64 and Windows ARM64 (version 1.2.8), read 2027-01-01; files not downloaded',
  tagline: {
    en: 'Mac and Windows app that records meetings and transcribes and summarizes them on your own computer, with a free hour of audio a day',
    de: 'App für Mac und Windows, die Meetings aufnimmt und auf dem eigenen Rechner transkribiert und zusammenfasst, mit einer Gratisstunde pro Tag',
    fr: "Application Mac et Windows qui enregistre les réunions, les transcrit et les résume sur votre ordinateur, avec une heure gratuite par jour",
    es: 'App para Mac y Windows que graba reuniones y las transcribe y resume en tu propio ordenador, con una hora de audio gratis al día',
    pt: 'App para Mac e Windows que grava reuniões e as transcreve e resume no seu computador, com uma hora de áudio grátis por dia',
    ja: '会議を録音し、自分のパソコン上で文字起こしと要約を行うMac・Windowsアプリ。1日1時間まで無料',
    zh: '录制会议并在自己电脑上转写和摘要的 Mac、Windows 应用，每天免费处理 1 小时音频',
    ar: 'تطبيق لـ Mac وWindows يسجل الاجتماعات ويفرّغها ويلخصها على حاسوبك، مع ساعة صوت مجانية يومياً',
    ko: '회의를 녹음해 내 컴퓨터에서 받아쓰고 요약하는 Mac·Windows 앱, 하루 1시간 무료',
  },
  hqCountry: 'ES',
  hqCountrySource: 'https://scrieb.com/impressum/',
  reviewSlug: 'scrieb-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.2.8',
    versionSourceUrl: 'https://scrieb.com/download/',
  },
  // Comparison attributes from the maker's pages on 2026-12-25 ("90+ languages"); a missing key = not stated, never false.
  compare: { languages: 90, realtime: true, speakerLabels: true, cpuUsable: true },
  verdict: 'Best for people who want a paid Mac and Windows app that transcribes and summarizes meetings locally without a meeting bot; limited by a free plan that checks with the server before each transcription, fully offline use being a Pro feature, closed source and no Linux, mobile or Intel Mac version; accuracy and network claims were not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-24', // maker changelog: version 1.2.8 dated 2026-12-24, read 2027-01-01
  lastUpstreamUpdateSource: 'https://scrieb.com/download/',
}
