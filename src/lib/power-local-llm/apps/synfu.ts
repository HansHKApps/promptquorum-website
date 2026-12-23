// Local AI App Directory — Synfu (layer: desktop, roleplay & companions)
// Added 2026-12-23 from a maker email (not hands-on tested; the offered free key was not used). Facts read 2026-12-23 from
// synfu.app (home, download, buy, privacy, terms, credits). Maker email figures (RTX 4060 Ti 8 GB: first words ~3.5 s, a picture a
// little over 3 minutes) are attributed in the review; the download page itself says "3 to 4 minutes in all on our own 8 GB PC".
// local: chat and pictures run on the user's own graphics card; offline after setup (model downloads, a daily licence check and an
// optional update check use the network). Closed source, paid once, adults only (18+). Windows only.
// HQ: Taleloft LLC, Raleigh, North Carolina (terms and privacy policy name the company, address and governing law).
// Last upstream update: no dated release or changelog published (policy pages say "Last updated December 22, 2026") -> field unset on purpose.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'synfu',
  name: 'Synfu',
  categories: ['roleplay-companions', 'image-generation'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['win'],
  worksWith: [],
  engine: 'builtin', // llama.cpp (chat) and stable-diffusion.cpp (pictures), both MIT, per synfu.app/credits
  license: 'Proprietary',
  price: 'paid', // one-time: $30 by card until January 10, then $50; checked 2026-12-23; no free trial, 24-hour refund
  hardware: { ramGb: 16, vramGb: 8, cpuOnly: true, variesByModel: true }, // synfu.app/download: 16 GB RAM recommended, 8 GB+ video memory best, CPU-only possible but slow
  stars: null, // closed source
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['chat', 'image'],
  url: 'synfu.app',
  storeLinks: { web: 'https://synfu.app' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-23: synfu.app/download offers Synfu-Setup-0.4.3.exe (about 213 MB), installs per user without admin rights; unsigned, Windows SmartScreen shows "Unknown publisher".',
  hqCountry: 'US',
  hqCountrySource: 'https://synfu.app/terms/', // Taleloft LLC, North Carolina limited liability company, Raleigh; governing law North Carolina
  tagline: {
    en: 'Windows app for character chat, roleplay and pictures on your own graphics card, offline after setup, adults only',
    de: 'Windows-App für Charakter-Chat, Rollenspiel und Bilder auf der eigenen Grafikkarte, nach der Einrichtung offline, nur für Erwachsene',
    fr: 'Application Windows de chat avec personnages, jeu de rôle et images sur votre propre carte graphique, hors ligne après l’installation, réservée aux adultes',
    ja: '自分のグラフィックカードでキャラクターチャット、ロールプレイ、画像生成を行うWindowsアプリ。設定後はオフラインで動作、成人向け',
    zh: '在自己显卡上运行角色聊天、角色扮演和图像生成的 Windows 应用，设置完成后可离线使用，仅限成年人',
    es: 'Aplicación para Windows de chat con personajes, juego de rol e imágenes en tu propia tarjeta gráfica, sin conexión tras la instalación, solo para adultos',
    pt: 'Aplicativo para Windows de chat com personagens, roleplay e imagens na sua própria placa de vídeo, offline após a configuração, só para adultos',
    ar: 'تطبيق Windows للدردشة مع الشخصيات ولعب الأدوار وإنشاء الصور على بطاقة الرسوميات الخاصة بك، يعمل دون اتصال بعد الإعداد، للبالغين فقط',
    ko: '내 그래픽카드에서 캐릭터 채팅, 롤플레이, 이미지 생성을 하는 Windows 앱. 설정 후 오프라인 사용 가능, 성인 전용',
  },
  // Comparison attributes: verified against synfu.app 2026-12-23. groupChats: the site lists group chats. lorebooks not stated -> unset, never false.
  compare: { groupChats: true },
  reviewSlug: 'synfu-review',
  pqReview: {
    date: '2026-12-23',
    version: '0.4.3',
    versionSourceUrl: 'https://synfu.app/download/',
  },
  verdict: 'Best for Windows users who want one installer that sets up chat and picture models for characters and companions on their own graphics card; limited by closed source, an unsigned installer, a paid licence with no trial, adults-only rules, a licence check that can lock the app, and by PromptQuorum not having tested it.',
  lastVerifiedDate: '2026-12-23',
}
