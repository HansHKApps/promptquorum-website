// Local AI App Directory — webAI (layer: on-device personal AI workspace for Apple Silicon Macs; personas, groups, connectors).
// Added 2026-12-04 at the owner's request (not hands-on tested). No review yet. No maker outreach; no founder-review badge.
// Sources read 2026-12-04: webai.com (home, /platform/webai-app, /download, /privacy, /terms, /legal, /webai-app-privacy-policy, /webai-app-terms-and-eula).
// Locality 'hybrid': page says models run locally ("files and prompts are processed on the device in front of you"); optional features
// (cloud models with own API key, web search, weather, peer-to-peer routing) use servers. Non-essential analytics ON by default outside EEA/UK/CH (app privacy policy).
// Price: free per the launch post (webai.com/blog/webai-launches-webai-app-for-on-device-ai-with-no-per-token-charges); EULA 4.1 allows paid tiers later. Open source: not stated -> proprietary.
// HQ: webAI, Inc., 515 Congress Avenue, Austin, TX, USA (privacy policy); EULA governed by Texas law.
// Last upstream update: public release 2026-11-05 (launch post; no later dated release found) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'webai',
  name: 'webAI',
  categories: ['personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: null,
  engine: 'builtin',
  license: 'proprietary',
  price: 'free', // webai.com launch post (public release 2026-11-05): free to download, no per-token charges; EULA 4.1 reserves paid options later
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // download page: Apple Silicon Mac, macOS Tahoe (26)+; no RAM minimum stated
  stars: null,
  addedDate: '2026-12-04',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'webai.com',
  storeLinks: {
    web: 'https://www.webai.com/platform/webai-app',
  },
  installEffort: 'installer',
  installEvidence: 'webai.com/download read 2026-12-04: "Download for Mac"; "Requires an Apple Silicon Mac running macOS Tahoe (26) or later." No Windows/Linux/mobile build mentioned.',
  tagline: {
    en: 'A Mac co-working space where you build personalized AI personas that run on your device, with groups, email and calendar connectors, and optional peer sharing.',
    de: 'Ein Mac-Arbeitsbereich, in dem Sie personalisierte KI-Personas aufbauen, die auf Ihrem Gerät laufen, mit Gruppen, E-Mail- und Kalender-Anbindung und optionalem Peer-Sharing.',
    fr: 'Un espace de travail pour Mac où vous créez des personas IA personnalisés qui tournent sur votre appareil, avec groupes, connecteurs e-mail et agenda, et partage entre pairs en option.',
    ja: 'デバイス上で動くパーソナライズされたAIペルソナを作れるMac向けの共同作業スペース。グループ、メール・カレンダー連携、任意のピア共有に対応。',
    zh: '面向 Mac 的协作空间，可构建在本机运行的个性化 AI 角色，支持群组、邮件与日历连接器及可选的点对点分享。',
    es: 'Un espacio de trabajo para Mac donde creas personas de IA personalizadas que se ejecutan en tu dispositivo, con grupos, conectores de correo y calendario e intercambio entre pares opcional.',
    pt: 'Um espaço de trabalho para Mac onde você cria personas de IA personalizadas que rodam no seu dispositivo, com grupos, conectores de e-mail e agenda e compartilhamento entre pares opcional.',
    ar: 'مساحة عمل لنظام Mac تبني فيها شخصيات ذكاء اصطناعي مخصصة تعمل على جهازك، مع مجموعات وموصلات للبريد والتقويم ومشاركة اختيارية بين الأقران.',
    ko: '내 기기에서 실행되는 맞춤형 AI 페르소나를 만들 수 있는 Mac용 공동 작업 공간. 그룹, 이메일·캘린더 커넥터, 선택형 피어 공유를 지원합니다.',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://www.webai.com/privacy', // "headquartered in the US" + Austin, TX address
  lastVerifiedDate: '2026-12-04',
  lastUpstreamUpdate: '2026-11-05',
  lastUpstreamUpdateSource: 'https://www.webai.com/blog/webai-launches-webai-app-for-on-device-ai-with-no-per-token-charges',
}
