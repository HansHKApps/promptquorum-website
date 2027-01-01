// Local AI App Directory — PhotoLife by Lunarship Software, Windows photo manager with on-device face recognition.
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Verified 2026-12-25 against lunarship.com (home, pricing, download, features, news, support, user guide, privacy policy, EULA).
// Version 2026.1222.8.6160, news entry dated 2026-12-24. Successor to Phototheca (wind-down entry 2026-08-15).
// Licences: Pro $60 / Premium $75 / Ultimate $99.95 one-time (New Year sale $51/$63.75/$84.96 shown on 2027-01-01), 100k/200k/300k photos,
// 12 months of free updates, 7-day trial up to 5,000 photos. The user-guide FAQ still mentions an unlimited licence (not on the pricing page).
// HQ: privacy policy and EULA state no address or governing law and there is no imprint; the maker's own footer/support page says
// "Proudly made in Ukraine".

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'photolife',
  name: 'PhotoLife',
  categories: ['photo-libraries'],
  interfaces: ['desktop'],
  locality: 'local', // maker: face recognition runs on the PC's CPU and GPU, no cloud required
  platforms: ['win'],
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid', // one-time licences; 7-day trial only
  hardware: null, // no RAM/GPU requirement published
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'lunarship.com',
  storeLinks: { web: 'https://lunarship.com/download/' },
  installEffort: 'installer',
  installEvidence: 'lunarship.com/download serves "PhotoLife Installer" for Windows 10/11 (online and offline installer links); checked 2026-12-25 (file not downloaded)',
  hqCountry: 'UA',
  hqCountrySource: 'https://lunarship.com/support/',
  tagline: {
    en: 'Windows photo and video manager with face recognition that runs on the PC; successor to Phototheca, one-time licences',
    de: 'Foto- und Videoverwaltung für Windows mit Gesichtserkennung direkt auf dem PC; Phototheca-Nachfolger mit Einmallizenz',
    fr: 'Gestionnaire de photos et vidéos Windows avec reconnaissance faciale sur le PC ; successeur de Phototheca, licence à vie',
    ja: '顔認識をPC内で行うWindows用の写真・動画管理ソフト。Photothecaの後継で買い切り型',
    zh: '在电脑本机识别人脸的 Windows 照片与视频管理软件，Phototheca 继任产品，一次性授权',
    es: 'Gestor de fotos y vídeos para Windows con reconocimiento facial en el PC; sucesor de Phototheca, pago único',
    pt: 'Gerenciador de fotos e vídeos para Windows com reconhecimento facial no PC; sucessor do Phototheca, pagamento único',
    ar: 'مدير صور وفيديو لنظام Windows يتعرف على الوجوه على الحاسوب نفسه؛ خليفة Phototheca برخصة بدفعة واحدة',
    ko: '얼굴 인식을 PC에서 처리하는 Windows 사진·동영상 관리 프로그램. Phototheca 후속, 일회성 라이선스',
  },
  reviewSlug: 'photolife-review',
  pqReview: { date: '2027-01-01', version: '2026.1222.8.6160', versionSourceUrl: 'https://lunarship.com/news/' },
  // No compare values: the photo-library attributes (OCR, multi-image prompts, local API) are not stated by the maker.
  verdict: 'Best for Windows users who want a desktop photo library with on-device face recognition and a one-time payment; limited by per-plan photo caps, 12 months of included updates, Windows-only support and recognition quality PromptQuorum did not test.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://lunarship.com/news/',
}
