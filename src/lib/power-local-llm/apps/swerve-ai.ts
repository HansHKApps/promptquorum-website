// Local AI App Directory — Swerve: AI Chat & Stories (layer: mobile / iOS + Android, roleplay)
// Added 2026-10-17 on the owner's request from the App Store listing id6754301136. Facts verified 2026-10-17
// against the App Store listing (de/us/fr/es/jp/br storefronts + iTunes lookup), getswerve.com, its privacy
// notice (last updated 2026-06-19) and its terms. The developer is MSPW Labs, Inc. (US). Neither the listing, the
// site nor the privacy notice says where the models run; the notice lists "AI platforms" and cloud computing as
// recipients and the app serves 500,000+ community characters, so locality is 'cloud'. Closed source, no repository.
// Android app is on Google Play (read 2026-12-24); web is waitlist-only and not a platform yet.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'swerve-ai',
  name: 'Swerve: AI Chat & Stories',
  categories: ['roleplay-companions'],
  interfaces: ['mobile'],
  locality: 'cloud',
  platforms: ['ios', 'android'], // iOS 18.0+ and Google Play (com.mspwl.swerve), per getswerve.com/support, read 2026-12-24; web is waitlist-only
  worksWith: null,
  engine: 'builtin',
  license: 'Proprietary',
  price: 'freemium', // free download; in-app purchases (Pro, Swerve Lite, gem packs) — verified 2026-10-17 on the US, DE, FR, ES, JP and BR storefronts
  hardware: null, // cloud service; no local hardware floor published
  stars: null, // closed source; no repository
  addedDate: '2026-10-17',
  status: 'listed',
  uses: ['chat'],
  url: 'getswerve.com',
  storeLinks: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.mspwl.swerve',
    appStore: 'https://apps.apple.com/us/app/swerve-ai-chat/id6754301136',
    web: 'https://www.getswerve.com/',
  },
  installEffort: 'installer',
  installOn: ['ios', 'android'],
  installEvidence: 'App Store listing id6754301136: free iPhone app, 127.5 MB, iOS 18.0+, version 1.36.0; getswerve.com links the App Store and Google Play (com.mspwl.swerve) builds, web is waitlist-only. checked 2026-12-24',
  tagline: {
    en: 'Cloud AI story and character chat for iPhone and Android with community characters, branching and pinned memory',
    de: 'Cloud-KI-Story- und Charakter-Chat für iPhone und Android mit Community-Charakteren, Verzweigungen und fixiertem Gedächtnis',
    fr: 'Chat d’histoires et de personnages IA dans le cloud pour iPhone et Android, avec personnages communautaires, embranchements et mémoire épinglée',
    ja: 'iPhone・Android向けのクラウド型AIストーリー＆キャラクターチャット。コミュニティキャラクター、分岐、固定メモリに対応',
    zh: '面向iPhone和Android的云端AI故事与角色聊天应用，支持社区角色、剧情分支和固定记忆',
    es: 'Chat de historias y personajes con IA en la nube para iPhone y Android, con personajes de la comunidad, ramificaciones y memoria fijada',
    pt: 'Chat de histórias e personagens com IA na nuvem para iPhone e Android, com personagens da comunidade, ramificações e memória fixada',
    ar: 'دردشة قصص وشخصيات بالذكاء الاصطناعي عبر السحابة لأجهزة iPhone وAndroid مع شخصيات المجتمع والتفرّع والذاكرة المثبّتة',
    ko: 'iPhone·Android용 클라우드 AI 스토리·캐릭터 채팅 앱, 커뮤니티 캐릭터·분기·고정 메모리 지원',
  },
  reviewSlug: 'swerve-ai-review', // dedicated PromptQuorum review — pinned to #1 in the article index
  pqReview: {
    date: '2026-12-24', // 1.36.0 = version shown on the iTunes lookup on that date (released 2026-12-24)
    version: '1.36.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/swerve-ai-chat/id6754301136',
  },
  // Comparison attributes from the App Store description ("bring several characters into the same story"); lorebooks are not
  // stated (pinned memory is a different feature), so that key is left unset rather than false.
  compare: { groupChats: true },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-24', // iTunes lookup currentVersionReleaseDate 2026-12-24T04:04:12Z (1.36.0), read 2026-12-24
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/swerve-ai-chat/id6754301136',
}
