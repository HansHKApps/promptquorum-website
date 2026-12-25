// Local AI App Directory — Commonplace (layer: offline research assistant for Android)
// Added 2026-12-25 (owner batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: askcommonplace.app (requirements, pack sizes, maker figures, community token),
// github.com/0xPD33/commonplace (README, docs/INSTALL.md, CHANGELOG, releases, Apache-2.0 LICENSE).
// Last upstream update: release v0.4.1 on 2026-11-14 -> NOT stale (3-month rule).
// No privacy policy / imprint page (404) and no location on the GitHub profile -> no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'commonplace',
  name: 'Commonplace',
  categories: ['local-search'],
  interfaces: ['mobile'],
  locality: 'local', // no INTERNET permission; packs are downloaded once with the browser and imported
  platforms: ['android'],
  worksWith: null,
  engine: 'builtin', // llama.cpp and LiteRT-LM inside the app; model packs imported as files
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // maker: 8 GB RAM, 64-bit ARM; non-Pixel-10 phones answer on the CPU
  stars: 46,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'phone'],
  url: 'askcommonplace.app',
  storeLinks: {
    web: 'https://askcommonplace.app',
    github: 'https://github.com/0xPD33/commonplace',
  },
  installEffort: 'installer',
  installEvidence: 'askcommonplace.app "Download the APK"; GitHub release v0.4.1 asset commonplace-0.4.1.apk (~238 MB); library packs are downloaded and imported in the app; checked 2026-12-25',
  tagline: {
    en: 'Free Android app that answers from Wikipedia stored on your phone, cites its sources and asks for no internet permission',
    de: 'Kostenlose Android-App, die aus auf dem Handy gespeicherter Wikipedia antwortet, Quellen nennt und keine Internet-Berechtigung verlangt',
    fr: "Application Android gratuite qui répond à partir de Wikipédia stockée sur le téléphone, cite ses sources et ne demande pas l'accès à Internet",
    ja: 'スマホに保存したWikipediaから出典付きで答え、インターネット権限を要求しない無料のAndroidアプリ',
    zh: '免费的 Android 应用：用手机里存的维基百科作答并注明出处，不申请联网权限',
    es: 'App Android gratuita que responde con la Wikipedia guardada en el teléfono, cita sus fuentes y no pide permiso de internet',
    pt: 'App Android gratuito que responde com a Wikipédia salva no celular, cita as fontes e não pede permissão de internet',
    ar: 'تطبيق Android مجاني يجيب من ويكيبيديا المخزّنة على هاتفك ويذكر مصادره ولا يطلب إذن الإنترنت',
    ko: '휴대폰에 저장한 Wikipedia로 출처와 함께 답하며 인터넷 권한을 요청하지 않는 무료 Android 앱',
  },
  reviewSlug: 'commonplace-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.4.1',
    versionSourceUrl: 'https://github.com/0xPD33/commonplace/releases',
  },
  compare: { localLlm: true, webSearch: false, privateDocs: true, citations: true },
  verdict: 'Best for people with an 8 GB or larger Android phone who want cited reference answers with no network access and can spare the storage; limited by an English library snapshot, speed figures measured only on a Pixel 10, wrong answers the maker itself lists, no privacy policy page, and no hands-on testing by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-14',
  lastUpstreamUpdateSource: 'https://github.com/0xPD33/commonplace/releases/tag/v0.4.1',
}
