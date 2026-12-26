// Local AI App Directory — HiWaifu: AI Character Chat (layer: mobile / iOS, roleplay & companions)
// Added 2026-10-17 on the owner's request. Facts verified on 2026-10-17 against the App Store listing (DE/US/FR/ES/JP/BR/KR/SA
// storefronts), the iTunes lookup record (id6447806780) and the privacy notice at api.hiwaifu.com/privacy.html. The product
// site hiwaifu.com answered our fetch with a Cloudflare challenge, so it was NOT read; its domain is taken from the listing's
// developer-website field (sellerUrl). No public source repository was found, so the licence is recorded as closed source.
// 2026-12-12: App Store lookup empty and listing page 404 in 11 storefronts; the Android app (com.hiwaifu.app, publisher
// TOKENIX, privacy notice naming Language Power Media) is live on Google Play, so the tile now points there.
// This is a CLOUD app: the listing does not say where the AI model runs, but community characters, synced long-term memory and
// ads all need a server, and the privacy notice names Google Cloud / Firebase. It is listed because the directory covers
// roleplay/companion apps and readers compare it with local alternatives — locality 'cloud' is the honest label.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hiwaifu',
  name: 'HiWaifu',
  categories: ['roleplay-companions'],
  interfaces: ['mobile'],
  locality: 'cloud',
  platforms: ['android'], // Android 7.0+ on Google Play (read 2026-12-12). The former iPhone/iPad listing is gone from the App Store.
  worksWith: null,
  engine: 'builtin', // self-contained app; the listing and privacy notice do not name the model or where it runs
  license: 'Closed source',
  price: 'freemium', // free download; ads and in-app purchases US $1.99–129.99 per item on Google Play, read 2026-12-12
  hardware: null,
  stars: null,
  addedDate: '2026-10-17',
  status: 'listed',
  uses: ['chat'],
  url: 'hiwaifu.com',
  storeLinks: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.hiwaifu.app',
  },
  installEffort: 'installer',
  installOn: ['android'],
  installEvidence: 'Google Play listing com.hiwaifu.app (free download, Android 7.0+), read 2026-12-12',
  tagline: {
    en: 'Cloud roleplay and character chat for Android with long-term memory, lorebooks and group chats (18+)',
    de: 'Cloud-Rollenspiel und Charakter-Chat für Android mit Langzeitgedächtnis, Lorebooks und Gruppenchats (ab 18)',
    fr: 'Jeu de rôle et chat de personnages dans le cloud pour Android, avec mémoire longue, lorebooks et discussions de groupe (18+)',
    ja: 'Android向けのクラウド型ロールプレイ／キャラクターチャット。長期記憶、ロアブック、グループチャット対応（18歳以上）',
    zh: 'Android云端角色扮演与角色聊天应用，支持长期记忆、Lorebook和群聊（18+）',
    es: 'Rol y chat de personajes en la nube para Android, con memoria a largo plazo, lorebooks y chats grupales (18+)',
    pt: 'Roleplay e chat de personagens na nuvem para Android, com memória de longo prazo, lorebooks e chats em grupo (18+)',
    ar: 'لعب أدوار ودردشة شخصيات سحابية لنظام Android مع ذاكرة طويلة المدى وLorebook ودردشات جماعية (+18)',
    ko: 'Android용 클라우드 롤플레이·캐릭터 채팅 앱, 장기 기억·로어북·그룹 채팅 지원 (18세 이상)',
  },
  reviewSlug: 'hiwaifu-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: {
    date: '2026-12-12', // 3.11.0 = version on the Google Play listing that day (updated 2026-11-16)
    version: '3.11.0',
    versionSourceUrl: 'https://play.google.com/store/apps/details?id=com.hiwaifu.app',
  },
  compare: { lorebooks: true, groupChats: true },
  lastVerifiedDate: '2026-12-12',
  lastUpstreamUpdate: '2026-11-16', // Google Play "Updated on" 2026-11-16, read 2026-12-12
  lastUpstreamUpdateSource: 'https://play.google.com/store/apps/details?id=com.hiwaifu.app',
  verdict:
    'Best for: Android users who want a large community library of roleplay characters with long-term memory and are fine with a cloud app. Limits: not local or offline as far as the listing shows, 18+ content, no iPhone listing since at least 2026-11-03, and no stated model, training or storage policy for chats.',
}
