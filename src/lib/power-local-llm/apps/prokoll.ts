// Local AI App Directory — Prokoll by Loheden AI Solutions AB (Sweden): meeting notes written on the Mac, no bot, no account.
// Added 2026-12-29 after a maker email (Sinecan, Loheden AI Solutions) asking to be added to the Mac meeting-notes list. No founder badge (no review approval).
// Facts read 2026-12-29 from prokoll.com/en (home, how-it-works, privacy, privacy-policy, pricing, help, languages, about, download, compare)
// and the download redirect prokoll.com/download/latest -> download.prokoll.com/releases/Prokoll-0.6.6.dmg (Last-Modified 2026-12-03).
// Not hands-on tested. No source code or open-source licence is published on the pages read; the terms bar reverse engineering.
// Last upstream update: 0.6.6, installer file dated 2026-12-03 (HTTP Last-Modified of the official download) -> NOT stale.
// Price is billed in EUR by the vendor: first meeting free, then 54 EUR per Mac per year (50 / 46 / 42 / 39 EUR per Mac from 2 / 3 / 4 / 5+ Macs); not a subscription.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'prokoll',
  name: 'Prokoll',
  categories: ['meeting-notes'],
  interfaces: ['desktop'],
  locality: 'local', // maker: sound, transcript and notes never leave the Mac; works offline after the one-time model download (huggingface.co)
  platforms: ['mac'],
  worksWith: ['Microsoft Teams', 'Zoom', 'Google Meet', 'Webex'], // any app that plays the call on the Mac; nothing is installed in the meeting app
  engine: 'both', // built-in speech models and a built-in notes model, both run on the Mac; names not published
  license: 'Proprietary (closed source)', // no source or open-source licence published on the pages read; terms bar reverse engineering (2026-12-29)
  price: 'paid', // first meeting free, then 54 EUR per Mac per year, less per Mac for more Macs (prokoll.com/en/pricing, 2026-12-29)
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null }, // download page: Apple silicon (M1 or later), 16 GB memory, macOS 15 or later, 10 GB free space
  stars: null,
  addedDate: '2026-12-29',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'prokoll.com',
  storeLinks: { web: 'https://prokoll.com/en/' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-29: prokoll.com/download/latest redirects to download.prokoll.com/releases/Prokoll-0.6.6.dmg (about 21 MB, Last-Modified 2026-12-03); the download page says to drag Prokoll onto Applications, then pick languages and download 8 to 11 GB of models once; file not downloaded',
  hqCountry: 'SE',
  hqCountrySource: 'https://prokoll.com/en/privacy-policy/',
  tagline: {
    en: 'Meeting notes written on your Mac in nine languages, Nordic ones included: no bot joins the call, no account, and the first meeting is free',
    de: 'Meeting-Notizen, die auf dem Mac entstehen, in neun Sprachen, auch nordischen: kein Bot im Call, kein Konto, das erste Meeting ist kostenlos',
    fr: 'Notes de réunion rédigées sur votre Mac en neuf langues, dont les langues nordiques : aucun robot dans l’appel, aucun compte, première réunion gratuite',
    es: 'Notas de reuniones escritas en tu Mac en nueve idiomas, también nórdicos: sin bot en la llamada, sin cuenta y la primera reunión es gratis',
    pt: 'Notas de reuniões escritas no seu Mac em nove idiomas, inclusive nórdicos: sem bot na chamada, sem conta e a primeira reunião é grátis',
    ja: 'Mac 上で作成される会議ノート。北欧の言語を含む 9 言語に対応し、通話にボットは参加せず、アカウントも不要で、最初の会議は無料',
    zh: '在 Mac 上生成的会议笔记，支持包括北欧语言在内的九种语言：无机器人加入通话，无需账户，首次会议免费',
    ar: 'ملاحظات اجتماعات تُكتب على جهاز Mac بتسع لغات منها اللغات الإسكندنافية: لا يدخل روبوت المكالمة، ولا حساب، والاجتماع الأول مجاني',
    ko: 'Mac에서 작성되는 회의 노트. 북유럽 언어를 포함한 9개 언어를 지원하며, 통화에 봇이 들어오지 않고 계정이 필요 없으며 첫 회의는 무료',
  },
  reviewSlug: 'prokoll-review',
  pqReview: { date: '2026-12-29', version: '0.6.6', versionSourceUrl: 'https://prokoll.com/download/latest?lang=en' },
  // Comparison attributes from prokoll.com on 2026-12-29; a missing key = not stated there, never false.
  // realtime: how-it-works says the transcript appears as people talk; the notes themselves are written after the meeting ends.
  compare: { languages: 9, realtime: true, speakerLabels: true },
  verdict: 'Best for Apple silicon Mac users on macOS 15 or later who want private meeting notes in English, Swedish, Norwegian, Danish, Finnish, German, French, Dutch or Spanish; limited by one language per meeting, notes written only after the meeting ends, a 16 GB memory minimum, a yearly licence after the first free meeting and closed source.',
  lastVerifiedDate: '2026-12-29',
  lastUpstreamUpdate: '2026-12-03',
  lastUpstreamUpdateSource: 'https://prokoll.com/download/latest?lang=en',
}
